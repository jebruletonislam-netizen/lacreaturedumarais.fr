"""Le dossier de presse ne dit que ce que le site dit.

    python -m unittest discover -s _outils -p test_presse.py

Les extraits de la page Presse existent mot pour mot sur leur page source, et les
cartes de partage n'annoncent pas « DISPONIBLE » une sortie à venir.
"""
import html
import re
import unittest
from datetime import date
from pathlib import Path

from apercus import bandeau, source
from dossier_presse import LANGUES, clips, descriptions_clips, extraits, presentations, reperes
from kit_presse import visuels

RACINE = Path(__file__).resolve().parent.parent


def texte_page(chemin):
    s = (RACINE / chemin.strip('/') / 'index.html').read_text(encoding='utf-8')
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s)))


class Extraits(unittest.TestCase):
    def test_extraits_mot_pour_mot(self):
        s = (RACINE / 'contact' / 'index.html').read_text(encoding='utf-8')
        citations = re.findall(r'<blockquote class="quote"><p>(.*?)</p><cite>(.*?)</cite>', s, re.S)
        self.assertTrue(citations)
        for q, cite in citations:
            url = re.search(r'href="([^"]+)"', cite)
            if not url:
                continue
            source = texte_page(url.group(1))
            q = re.sub(r'[«»]', '', html.unescape(re.sub(r'<[^>]+>', '', q)))
            for morceau in (m.strip(' .\u00a0\u202f') for m in q.split('[…]')):
                if morceau:
                    with self.subTest(source=url.group(1), extrait=morceau[:40]):
                        self.assertIn(morceau, source)


class Anglais(unittest.TestCase):
    """La page anglaise traduit la page française sans rien ajouter ni perdre."""

    def setUp(self):
        self.fr = LANGUES['fr']['source'].read_text(encoding='utf-8')
        self.en = LANGUES['en']['source'].read_text(encoding='utf-8')

    def test_chaque_citation_garde_son_original(self):
        originaux = [q for q, _, _ in extraits(self.fr)]
        self.assertEqual([vo for _, vo, _ in extraits(self.en)], originaux)

    def test_memes_visuels_et_reperes(self):
        self.assertEqual(visuels(self.en), visuels(self.fr))
        self.assertTrue(reperes(self.en))
        self.assertTrue(all(presentations(self.en, 'en')))

    def test_chaque_clip_a_sa_description_anglaise(self):
        textes = descriptions_clips(self.en)
        self.assertEqual(sorted(textes), sorted(c['permalink'] for c in clips()))
        for permalink, paragraphes in textes.items():
            with self.subTest(clip=permalink):
                self.assertTrue(paragraphes)
        self.assertNotIn('nazi', self.en.lower())


class Bandeau(unittest.TestCase):
    JOUR = date(2026, 12, 8)

    def test_statut_de_la_fiche(self):
        src = {'ah': '<div class="ah"><span class="status">À VENIR</span></div>', 'ld': []}
        self.assertEqual(bandeau(src, self.JOUR), 'À VENIR')

    def test_sortie_passee_ou_future(self):
        passee = {'ah': '<div class="ah"></div>', 'ld': ['{"datePublished":"2026-11-30"}']}
        future = {'ah': '<div class="ah"></div>', 'ld': ['{"datePublished":"2027-01-15"}']}
        self.assertEqual(bandeau(passee, self.JOUR), 'DISPONIBLE')
        self.assertIsNone(bandeau(future, self.JOUR))

    def test_fiches_sans_date_de_sortie(self):
        for p in sorted((RACINE / 'discographie').glob('*/index.html')):
            src = source(p.parent.name)
            if src and not src['ld']:
                with self.subTest(fiche=p.parent.name):
                    self.assertNotEqual(bandeau(src, self.JOUR), 'DISPONIBLE')


if __name__ == '__main__':
    unittest.main()
