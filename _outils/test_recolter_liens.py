"""Contrats de collecte des liens, sans appel réseau."""

import contextlib
import io
import json
import os
import shutil
import subprocess
import tempfile
import textwrap
import unittest
from datetime import datetime
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError

import recolter_liens as collecte


APPLE_URL = "https://music.apple.com/fr/album/scatholique-single/6851692035"
DEEZER_URL = "https://www.deezer.com/album/123"
SPOTIFY_URL = "https://open.spotify.com/album/3iHReiTHGLt2HQY53wAOrO"


def page_spotify(type_objet, url, nom, cartes=""):
    return ('<script type="application/ld+json">'
            + json.dumps({"@type": type_objet, "@id": url, "name": nom})
            + "</script>" + cartes)


class CollecteLiens(unittest.TestCase):
    def test_apple_titre_exact_artiste_et_preannonce(self):
        album = {
            "wrapperType": "collection", "artistId": collecte.APPLE, "artistName": collecte.ARTISTE,
            "collectionName": "Scatholique - Single", "collectionId": 6851692035,
            "collectionViewUrl": APPLE_URL + "?uo=4", "releaseDate": "2027-01-06T08:00:00Z",
        }
        with patch.object(collecte, "donnees", return_value={"results": [
            {**album, "artistId": 42},
            {**album, "artistName": "Autre artiste"},
            {**album, "collectionName": "Scatholique (Version vampirique) - Single"},
            album,
        ]}):
            self.assertEqual(collecte.apple("Scatholique"), APPLE_URL)

    def test_apple_editions_homonymes_rejetees(self):
        albums = [{"wrapperType": "collection", "artistId": collecte.APPLE,
                   "artistName": collecte.ARTISTE, "collectionName": "Scatholique - Single",
                   "collectionId": i, "collectionViewUrl": f"https://music.apple.com/fr/album/scatholique/{i}"}
                  for i in (123, 456)]
        with patch.object(collecte, "donnees", return_value={"results": albums}):
            with self.assertRaisesRegex(ValueError, "ambigu"):
                collecte.apple("Scatholique")

    def test_deezer_verifie_artiste_du_detail(self):
        liste = {"data": [{"title": "Scatholique (Version vampirique)", "id": 456},
                          {"title": "Scatholique", "id": 123}]}
        detail = {"artist": {"id": collecte.DEEZER}, "title": "Scatholique", "link": DEEZER_URL}
        with patch.object(collecte, "donnees", side_effect=[liste, detail]):
            self.assertEqual(collecte.deezer("Scatholique"), DEEZER_URL)
        with patch.object(collecte, "donnees", side_effect=[liste, {**detail, "artist": {"id": 42}}]):
            with self.assertRaisesRegex(ValueError, "artiste attendus"):
                collecte.deezer("Scatholique")

    def test_catalogue_tronque_ou_invalide_signale(self):
        for resultat in ({"data": [], "next": "https://api.deezer.com/artist/123/albums?index=100"},
                         {"error": {"code": 4}}, {"data": None}):
            with self.subTest(resultat=resultat), patch.object(collecte, "donnees", return_value=resultat):
                with self.assertRaises(ValueError):
                    collecte.deezer("Scatholique")

    def test_spotify_titre_exact_doublon_et_entites_html(self):
        carte = (f'<a href="/album/{SPOTIFY_URL.rsplit("/", 1)[1]}">'
                 "<span>Monsieur Clerg&#233;</span><span>Single • 2026</span></a>")
        autre = '<a href="/album/1234567890123456789012"><span>Monsieur Clergé (Live)</span></a>'
        profil = page_spotify("MusicGroup", collecte.PROFIL_SPOTIFY, collecte.ARTISTE, autre + carte * 2)
        album = page_spotify("MusicAlbum", SPOTIFY_URL, "Monsieur Clergé")
        with patch.object(collecte, "texte", side_effect=[profil, album]) as lire:
            self.assertEqual(collecte.spotify("Monsieur Clergé"), SPOTIFY_URL)
            self.assertEqual(lire.call_count, 2)

    def test_spotify_refuse_profil_ou_album_non_confirmes(self):
        carte = f'<a href="/album/{SPOTIFY_URL.rsplit("/", 1)[1]}"><span>Scatholique</span></a>'
        profil = page_spotify("MusicGroup", collecte.PROFIL_SPOTIFY, collecte.ARTISTE, carte)
        album = page_spotify("MusicAlbum", SPOTIFY_URL, "Scatholique (Live)")
        with patch.object(collecte, "texte", side_effect=[profil, album]):
            with self.assertRaisesRegex(ValueError, "titre attendu"):
                collecte.spotify("Scatholique")
        mauvais = page_spotify("MusicGroup", "https://open.spotify.com/artist/autre", collecte.ARTISTE, carte)
        with patch.object(collecte, "texte", return_value=mauvais):
            with self.assertRaisesRegex(ValueError, "profil Spotify"):
                collecte.spotify("Scatholique")

    def test_absence_et_refus_http_ne_sont_pas_un_resultat_complet(self):
        with patch.object(collecte, "apple", return_value=APPLE_URL), \
                patch.object(collecte, "deezer", return_value=None), \
                patch.object(collecte, "spotify", return_value=None):
            resultat = collecte.recolter("Scatholique")
        self.assertEqual(resultat["statut"], "en_attente")
        self.assertEqual(resultat["manquants"], ["deezer", "spotify"])
        self.assertEqual(resultat["liens"], {"appleMusic": APPLE_URL})
        refus = HTTPError("https://open.spotify.com", 403, "Forbidden", {}, None)
        with refus, patch.object(collecte, "apple", return_value=APPLE_URL), \
                patch.object(collecte, "deezer", return_value=DEEZER_URL), \
                patch.object(collecte, "spotify", side_effect=refus), \
                contextlib.redirect_stderr(io.StringIO()) as journal:
            resultat = collecte.recolter("Scatholique")
        self.assertEqual(resultat["statut"], "erreur")
        self.assertIn("403", resultat["erreurs"]["spotify"])
        self.assertIn("403", journal.getvalue())

    def test_liens_externes_ou_de_recherche_rejetes(self):
        for url in ("https://www.deezer.com.evil.test/album/123",
                    "https://www.deezer.com/search/Scatholique",
                    "http://www.deezer.com/album/123"):
            with self.subTest(url=url), self.assertRaises(ValueError):
                collecte.lien_valide(url, "www.deezer.com", r"/album/123")


class FenetreCollecte(unittest.TestCase):
    def test_vrai_script_du_workflow_aux_limites_et_sur_la_bonne_branche(self):
        bash = shutil.which("bash")
        if os.name == "nt":
            git = shutil.which("git")
            bash = str(Path(git).parent.parent / "bin" / "bash.exe") if git else None
        if not bash or not Path(bash).is_file():
            self.skipTest("Bash indisponible pour tester le workflow.")
        workflow = (Path(__file__).resolve().parents[1] / ".github" / "workflows"
                    / "liens-scatholique.yml").read_text(encoding="utf-8")
        script = textwrap.dedent(workflow.split("run: |", 1)[1].split("- uses:", 1)[0])
        cas = [
            ("2027-01-05T22:59:59+00:00", "schedule", "main", "false"),
            ("2027-01-05T23:00:00+00:00", "schedule", "main", "true"),
            ("2027-01-07T23:59:59+00:00", "schedule", "main", "true"),
            ("2027-01-08T00:00:00+00:00", "schedule", "main", "false"),
            ("2028-01-06T12:00:00+00:00", "schedule", "main", "false"),
            ("2026-12-30T12:00:00+00:00", "workflow_dispatch", "main", "true"),
            ("2027-01-06T12:00:00+00:00", "workflow_dispatch", "clip-scatholique", None),
        ]
        for instant, evenement, branche, attendu in cas:
            with self.subTest(instant=instant, evenement=evenement, branche=branche), \
                    tempfile.TemporaryDirectory() as dossier:
                sortie = Path(dossier) / "sortie"
                sortie.touch()
                env = {**os.environ, "EVENT": evenement, "GITHUB_REF": f"refs/heads/{branche}",
                       "GITHUB_OUTPUT": sortie.as_posix()}
                epoch = int(datetime.fromisoformat(instant).timestamp())
                date_fictive = (f'date() {{ if [ "$#" -eq 2 ]; then echo {epoch}; '
                                'else command date "$@"; fi; }\n')
                resultat = subprocess.run([bash, "--noprofile", "--norc", "-c", date_fictive + script],
                                          env=env, capture_output=True, text=True)
                self.assertEqual(resultat.returncode, 1 if attendu is None else 0, resultat.stderr)
                if attendu is not None:
                    self.assertEqual(sortie.read_text().strip(), f"active={attendu}")


if __name__ == "__main__":
    unittest.main()
