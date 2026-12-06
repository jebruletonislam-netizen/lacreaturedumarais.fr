"""Verrou du Mode Putride ; parcours navigateur si EGOUTS_BASE_URL est défini."""
import os
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
VERROU = re.compile(
    r'localStorage\.getItem\("lcdm-egouts"\)!=="1"\)\{'
    r'sessionStorage\.setItem\("lcdm-vers",[^}]*location\.replace\("/egouts/"\)'
)
REDIRECTION = re.compile(r'http-equiv="refresh" content="0;url=(/mode-putride/[^"]*)"')


class Verrou(unittest.TestCase):
    def test_chaque_page_putride_renvoie_aux_egouts(self):
        pages = sorted((ROOT / 'mode-putride').rglob('*.html'))
        self.assertTrue(pages)
        for page in pages:
            texte = page.read_text(encoding='utf-8')
            with self.subTest(page=page.relative_to(ROOT).as_posix()):
                if '<main' not in texte and REDIRECTION.search(texte):
                    continue
                self.assertRegex(texte.split('</head>', 1)[0], VERROU)


@unittest.skipUnless(os.environ.get("EGOUTS_BASE_URL"), "Serveur de prévisualisation requis")
class Parcours(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from playwright.sync_api import sync_playwright
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(channel="msedge")
        cls.base = os.environ["EGOUTS_BASE_URL"].rstrip("/")

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()

    def etat(self, page, lieu, niveau, cave=""):
        page.wait_for_function(
            """([lieu, niveau, cave]) =>
              document.body.dataset.lieu === lieu &&
              document.body.dataset.niveau === niveau &&
              (document.body.dataset.cave || '') === cave &&
              !document.body.classList.contains('dd-occupe')""",
            arg=[lieu, str(niveau), cave],
        )

    def pas(self, page, direction, clavier=False):
        if clavier:
            page.keyboard.press("ArrowLeft" if direction == "g" else "ArrowRight")
        else:
            page.locator("#dd-" + direction).click()

    def test_reseau_et_retour_sans_perdre_le_chemin(self):
        for width, height in ((1440, 900), (390, 844), (320, 740), (844, 390)):
            with self.subTest(width=width, height=height):
                context = self.browser.new_context(
                    viewport={"width": width, "height": height}, reduced_motion="reduce"
                )
                try:
                    page = context.new_page()
                    erreurs = []
                    page.on("pageerror", lambda error: erreurs.append(str(error)))
                    cible = "/mode-putride/merch/"
                    page.goto(self.base + cible)
                    page.wait_for_url(self.base + "/egouts/")
                    self.etat(page, "carrefour", 0)
                    for niveau, direction in enumerate(("g", "d"), 1):
                        self.pas(page, direction)
                        self.etat(page, "carrefour", niveau)
                    self.pas(page, "g")
                    self.etat(page, "caves", 2, "galerie")
                    for direction, salles in (
                        ("g", ("rigoles", "citerne", "escalier", "galerie")),
                        ("d", ("escalier", "citerne", "rigoles", "galerie")),
                    ):
                        for salle in salles:
                            self.pas(page, direction, clavier=True)
                            self.etat(page, "caves", 2, salle)
                            self.assertIsNone(page.evaluate("localStorage.getItem('lcdm-egouts')"))
                            self.assertEqual(page.evaluate("sessionStorage.getItem('lcdm-vers')"), cible)
                    for prefixe, salle in (
                        ("", "galerie"), ("g", "rigoles"), ("gg", "citerne"), ("ggg", "escalier")
                    ):
                        for direction in prefixe:
                            self.pas(page, direction)
                        self.etat(page, "caves", 2, salle)
                        self.assertEqual(page.locator("#dd-k").count(), 0)
                        self.assertLessEqual(page.locator("h1").bounding_box()["width"], 1)
                        self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
                        bas = page.locator(".dd-bas").bounding_box()
                        for label in page.locator(".dd-pas span").all():
                            box = label.bounding_box()
                            self.assertLessEqual(box["y"] + box["height"], bas["y"])
                        page.locator("#dd-retour").click()
                        self.etat(page, "carrefour", 2)
                        if salle != "escalier":
                            self.pas(page, "g")
                            self.etat(page, "caves", 2, "galerie")
                    self.pas(page, "d")
                    self.etat(page, "carrefour", 3)
                    self.pas(page, "g")
                    self.etat(page, "bouche", 4)
                    self.assertEqual(page.evaluate("localStorage.getItem('lcdm-egouts')"), "1")
                    self.assertEqual(page.locator("#dd-bouche").get_attribute("href"), cible)
                    self.assertEqual(erreurs, [])
                finally:
                    context.close()

    def test_autres_embranchements_et_rechargement(self):
        context = self.browser.new_context(reduced_motion="reduce")
        try:
            page = context.new_page()
            page.goto(self.base + "/egouts/")
            self.etat(page, "carrefour", 0)
            self.pas(page, "d")
            self.etat(page, "porte", 0)
            self.assertTrue(page.locator("#dd-mdp").is_visible())
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 0)
            self.pas(page, "g")
            self.etat(page, "carrefour", 1)
            self.pas(page, "g")
            self.etat(page, "impasse", 1)
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 0)
            for niveau, direction in enumerate(("g", "d", "d"), 1):
                self.pas(page, direction)
                self.etat(page, "carrefour", niveau)
            self.pas(page, "d")
            self.etat(page, "impasse", 3)
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 0)
            for direction in ("g", "d", "g"):
                self.pas(page, direction)
            self.etat(page, "caves", 2, "galerie")
            page.reload()
            self.etat(page, "carrefour", 0)
            self.assertIsNone(page.evaluate("localStorage.getItem('lcdm-egouts')"))
        finally:
            context.close()


if __name__ == '__main__':
    unittest.main()
