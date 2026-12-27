import io
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

from controle_liens import controle, main


class ControleLiens(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.site = Path(self.temp.name)

    def tearDown(self):
        self.temp.cleanup()

    def ecrire(self, chemin, contenu):
        page = self.site / chemin
        page.parent.mkdir(parents=True, exist_ok=True)
        page.write_text(contenu, encoding="utf-8")

    def test_liens_locaux_propres_et_fragments_valides(self):
        self.ecrire(
            "index.html",
            '<a href="/album/">Album</a><a href="https://example.org/">Externe</a>',
        )
        self.ecrire("album/index.html", '<h1 id="titre">Album</h1><a href="#titre">Haut</a>')

        pages, checked, issues = controle(self.site)

        self.assertEqual((pages, checked, issues), (2, 2, []))

    def test_signale_cible_absente_et_ancre_absente(self):
        self.ecrire(
            "index.html",
            '<a href="/absente/">Absente</a><a href="/album/#manquante">Ancre</a>',
        )
        self.ecrire("album/index.html", "<h1>Album</h1>")

        pages, checked, issues = controle(self.site)

        self.assertEqual((pages, checked), (2, 2))
        self.assertEqual(len(issues), 2)
        self.assertIn("cible introuvable", issues[0])
        self.assertIn("ancre #manquante introuvable", issues[1])

    def test_ignorer_schemes_non_navigables_et_liens_externes(self):
        self.ecrire(
            "index.html",
            '<a href="mailto:contact@example.org">Mail</a>'
            '<img src="data:image/gif;base64,AA==" alt="">'
            '<a href="https://example.org/absente">Externe</a>',
        )

        pages, checked, issues = controle(self.site)

        self.assertEqual((pages, checked, issues), (1, 0, []))

    def test_resume_ci_bloque_sans_imprimer_les_chemins(self):
        self.ecrire("index.html", '<a href="/exemple-absent/">Exemple</a>')
        sortie = io.StringIO()
        with redirect_stdout(sortie):
            self.assertEqual(main([str(self.site), "--resume"]), 1)
        self.assertIn("1 problème", sortie.getvalue())
        self.assertNotIn("exemple-absent", sortie.getvalue())
        self.assertNotIn("index.html", sortie.getvalue())


if __name__ == "__main__":
    unittest.main()
