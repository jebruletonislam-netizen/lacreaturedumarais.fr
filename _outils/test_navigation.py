"""Rendu des rubriques de navigation communes au mode normal."""
import re
import unittest
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright


ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://lacreaturedumarais.fr'


class Navigation(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.playwright = sync_playwright().start()
        cls.browser = cls.playwright.chromium.launch(channel='msedge')

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()

    def page(self, accueil, largeur, hauteur):
        source = ROOT / 'index.html' if accueil else ROOT / '_layouts' / 'seo-page.html'
        texte = source.read_text(encoding='utf-8')
        nav = re.search(r'<nav\b[^>]*aria-label="Navigation principale".*?</nav>', texte, re.S).group()
        styles = (
            '\n'.join(re.findall(r'<style\b[^>]*>(.*?)</style>', texte, re.S))
            if accueil else
            '\n'.join((ROOT / nom).read_text(encoding='utf-8') for nom in ('style.css', 'seo-pages.css'))
        )
        styles += (ROOT / 'charte.css').read_text(encoding='utf-8')
        page = self.browser.new_page(viewport={'width': largeur, 'height': hauteur})

        def fichier(route):
            url = urlsplit(route.request.url)
            chemin = ROOT / url.path.lstrip('/')
            if url.netloc == 'lacreaturedumarais.fr' and chemin.is_file():
                route.fulfill(path=str(chemin))
            else:
                route.abort()

        page.route('**/*', fichier)
        prefixe = '' if accueil else 'route-'
        page.set_content(
            f'<!doctype html><html><head><base href="{SITE}/"><style>{styles}</style></head>'
            f'<body><header class="{prefixe}header"></header><div class="{prefixe}wrap">'
            f'{nav}<main class="{prefixe}main"></main></div></body></html>',
            wait_until='networkidle',
        )
        page.evaluate('document.fonts.ready')
        return page

    def verifier_rubriques(self, page):
        rubriques = page.locator('nav > a').evaluate_all("""liens => liens.map(a => {
            const r = a.getBoundingClientRect(), s = getComputedStyle(a);
            const visible = [...a.querySelectorAll('span')].find(e => e.getClientRects().length);
            const texte = visible.getBoundingClientRect();
            const haut = r.top + parseFloat(s.borderTopWidth);
            const bas = r.bottom - parseFloat(s.borderBottomWidth);
            return {
                nom: a.textContent.trim(), largeur:r.width, hauteur:r.height,
                decalage:Math.abs((texte.top+texte.bottom)/2-(haut+bas)/2),
                contenu:texte.height
            };
        })""")
        self.assertEqual(len(rubriques), 6)
        for cle in ('largeur', 'hauteur'):
            tailles = [r[cle] for r in rubriques]
            self.assertLess(max(tailles) - min(tailles), .1, rubriques)
            if cle == 'hauteur':
                self.assertGreaterEqual(min(tailles), 44)
        for rubrique in rubriques:
            self.assertLess(rubrique['decalage'], 1, rubrique)
            self.assertGreaterEqual(rubrique['hauteur'], rubrique['contenu'])
        self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), page.viewport_size['width'])

    def test_ordinateur_rubriques_egales_et_centrees(self):
        for accueil in (True, False):
            for largeur, hauteur in ((1440, 900), (1366, 768), (900, 400), (1920, 1080)):
                with self.subTest(accueil=accueil, largeur=largeur, hauteur=hauteur):
                    page = self.page(accueil, largeur, hauteur)
                    try:
                        self.verifier_rubriques(page)
                        contact = page.locator('nav > a[href="/contact/"]')
                        contact.scroll_into_view_if_needed()
                        self.assertTrue(contact.is_visible())
                        self.assertLessEqual(contact.bounding_box()['y'] + contact.bounding_box()['height'], hauteur + 1)
                    finally:
                        page.close()

    def test_mobile_icones_egales_et_centrees(self):
        for accueil in (True, False):
            for largeur, hauteur in ((320, 640), (390, 844), (899, 500)):
                with self.subTest(accueil=accueil, largeur=largeur):
                    page = self.page(accueil, largeur, hauteur)
                    try:
                        self.verifier_rubriques(page)
                    finally:
                        page.close()


if __name__ == '__main__':
    unittest.main()