"""Rendu des rubriques et recherche mobile par couche."""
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
            '\n'.join((ROOT / nom).read_text(encoding='utf-8') for nom in ('style.css', 'seo-pages.css', 'recherche.css'))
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
        if not accueil:
            page.add_script_tag(path=str(ROOT / 'recherche.js'))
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
                        self.assertFalse(page.locator('nav .sbtn').is_visible())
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
                        self.assertGreaterEqual(page.locator('nav .sbtn').bounding_box()['width'], 44)
                    finally:
                        page.close()

    def test_recherche_tactile(self):
        def servir(route):
            url = urlsplit(route.request.url)
            if url.netloc != 'lacreaturedumarais.fr':
                return route.abort()
            if url.path == '/nouvelles/':
                modele = (ROOT / '_layouts' / 'seo-page.html').read_text(encoding='utf-8')
                return route.fulfill(content_type='text/html', body=modele.replace('{{ content }}', ''))
            chemin = ROOT / url.path.lstrip('/')
            if chemin.is_dir():
                chemin /= 'index.html'
            if chemin.is_file() and route.request.resource_type in ('document', 'stylesheet', 'script', 'fetch'):
                return route.fulfill(path=str(chemin))
            route.abort()

        for chemin, mots, cible in (
            ('/', 'scatholique', '/nouvelles/scatholique-quatrieme-single-d-in-odium-fidei/'),
            ('/nouvelles/', 'sot valet coeur', '/discographie/confiteor/#titre-31'),
            ('/cachot/', 'chapelle', '/cachot/chapelle/'),
        ):
            with self.subTest(chemin=chemin):
                page = self.browser.new_page(viewport={'width': 320, 'height': 640},
                                             is_mobile=True, has_touch=True, reduced_motion='reduce')
                page.route('**/*', servir)
                page.add_init_script("sessionStorage.setItem('lcm-plusbas','o'+Date.now())")
                page.set_default_timeout(5000)
                try:
                    page.goto(SITE + chemin, wait_until='domcontentloaded')
                    bouton = page.locator('nav .sbtn')
                    bouton.tap()
                    champ = page.locator('#msearch input')
                    self.assertTrue(champ.evaluate('e => e === document.activeElement'))
                    self.assertGreaterEqual(champ.bounding_box()['y'], page.locator('nav').evaluate(
                        'e => e.getBoundingClientRect().bottom'))
                    champ.fill(mots)
                    liens = page.locator('#msearch a')
                    liens.first.wait_for()
                    self.assertEqual(liens.first.get_attribute('href'), cible)
                    for url in liens.evaluate_all('liens => liens.map(a => a.pathname)'):
                        self.assertEqual(url.startswith('/cachot/'), chemin == '/cachot/')
                        self.assertFalse(url.startswith(('/mode-putride/', '/egouts/')))
                    self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), 320)
                    champ.press('Escape')
                    self.assertEqual(bouton.get_attribute('aria-expanded'), 'false')
                    bouton.tap()
                    champ.fill(mots)
                    liens.first.tap()
                    page.wait_for_url(SITE + cible, wait_until='commit')
                finally:
                    page.close()


if __name__ == '__main__':
    unittest.main()