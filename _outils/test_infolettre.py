"""Contrats du mail HTML autonome : liens, images et desinscription."""
import io
import os
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


MODELES = Path(__file__).resolve().parent / 'infolettre'
RACINE = MODELES.parents[1]
SITE = 'https://lacreaturedumarais.fr'


class Lettre(HTMLParser):
    def __init__(self, texte):
        super().__init__()
        self.balises = {}
        self.liens = []
        self.images = []
        self.lien = None
        self.feed(texte)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.balises.setdefault(tag, []).append(attrs)
        if tag == 'a':
            self.lien = {'href': attrs.get('href', ''), 'texte': ''}
            self.liens.append(self.lien)
        elif tag == 'img':
            self.images.append((attrs, self.lien))

    def handle_endtag(self, tag):
        if tag == 'a':
            self.lien = None

    def handle_data(self, data):
        if self.lien is not None:
            self.lien['texte'] += data


class Infolettre(unittest.TestCase):
    modele = 'monsieur-clerge'
    actions = (
        SITE + '/discographie/monsieur-clerge/',
        SITE + '/nouvelles/monsieur-clerge-troisieme-single-d-in-odium-fidei/',
        SITE + '/video/clip-monsieur-clerge/',
        'https://www.youtube.com/watch?v=riifgy4VB2A',
    )

    @classmethod
    def setUpClass(cls):
        cls.texte = (MODELES / f'{cls.modele}.html').read_text(encoding='utf-8')
        cls.lettre = Lettre(cls.texte)

    def test_document_autonome_avec_desinscription(self):
        self.assertTrue(self.texte.lower().startswith('<!doctype html>'))
        self.assertEqual(len(self.lettre.balises.get('body', [])), 1)
        self.assertTrue(any(
            meta.get('name') == 'viewport'
            and 'width=device-width' in meta.get('content', '')
            for meta in self.lettre.balises.get('meta', [])
        ))
        liens = {lien['href']: lien['texte'].strip() for lien in self.lettre.liens}
        for url in ('{{ unsubscribe_url }}', '{{ manage_subscription_url }}'):
            self.assertTrue(liens.get(url), f'Lien visible obligatoire : {url}')

    def test_actions_publiques_accessibles_sans_images(self):
        liens_texte = {
            lien['href'] for lien in self.lettre.liens if lien['texte'].strip()
        }
        for url in (
            SITE + '/',
            *self.actions,
            'https://www.instagram.com/lacreaturedumarais/',
        ):
            self.assertIn(url, liens_texte, f'Action manquante : {url}')
        for lien in self.lettre.liens:
            url = lien['href']
            if url.startswith('{{'):
                continue
            parsed = urlsplit(url)
            self.assertEqual(parsed.scheme, 'https', url)
            if parsed.netloc == 'lacreaturedumarais.fr':
                self.assertNotIn('/mode-putride/', parsed.path)
                self.assertNotIn('/cachot/', parsed.path)

    def test_tous_les_visuels_sont_cliquables(self):
        self.assertGreater(len(self.lettre.images), 0)
        for image, lien in self.lettre.images:
            with self.subTest(image=image.get('src')):
                self.assertIsNotNone(lien)
                self.assertIn('alt', image)
                self.assertNotIn(urlsplit(image['src']).path[-4:], ('.svg', 'webp'))
                self.assertTrue(image.get('width'))


class InfolettreScatholique(Infolettre):
    modele = 'scatholique'
    actions = (
        SITE + '/discographie/scatholique/',
        SITE + '/nouvelles/scatholique-quatrieme-single-d-in-odium-fidei/',
        SITE + '/nouvelles/scatholique-le-clip-est-sorti/',
        'https://www.youtube.com/watch?v=G2_LxYg9ugc',
    )


@unittest.skipUnless(os.environ.get('INFOLETTRE_RENDU'), 'INFOLETTRE_RENDU non defini')
class RenduInfolettre(unittest.TestCase):
    modele = 'monsieur-clerge'
    images = {
        '{{POCHETTE}}': '/images/pochette-monsieur-clerge.jpg',
        '{{CLIP}}': '/images/infolettre/monsieur-clerge-clip.jpg',
    }

    @classmethod
    def setUpClass(cls):
        absentes = [i for i in cls.images.values() if not (RACINE / i.lstrip('/')).is_file()]
        if absentes:
            raise unittest.SkipTest('Images publiees avec la sortie : ' + ', '.join(absentes))
        from playwright.sync_api import sync_playwright
        cls.playwright = sync_playwright().start()
        moteur = os.environ.get('INFOLETTRE_MOTEUR', 'chromium')
        cls.browser = (
            cls.playwright.chromium.launch(channel='msedge')
            if moteur == 'chromium' else cls.playwright.webkit.launch()
        )
        cls.html = (MODELES / f'{cls.modele}.html').read_text(encoding='utf-8')
        for variable, chemin in cls.images.items():
            cls.html = cls.html.replace(variable, SITE + chemin)

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()

    def page(self, largeur, sans_styles=False):
        page = self.browser.new_page(viewport={'width': largeur, 'height': 900})
        page.route('https://fonts.googleapis.com/**', lambda route: route.abort())

        def fichier(route):
            chemin = RACINE / urlsplit(route.request.url).path.lstrip('/')
            if chemin.is_file():
                route.fulfill(path=str(chemin))
            else:
                route.abort()

        page.route(SITE + '/**', fichier)
        html = self.html
        if sans_styles:
            html = re.sub(r'<style\b[^>]*>.*?</style>', '', html, flags=re.S)
        page.set_content(html, wait_until='networkidle')
        page.evaluate('document.fonts.ready')
        return page

    def gmail(self, page):
        page.evaluate("""() => {
            const body = document.body;
            const message = document.createElement('div');
            message.className = body.className;
            message.style.cssText = body.style.cssText;
            while (body.firstChild) message.appendChild(body.firstChild);
            body.removeAttribute('class');
            body.removeAttribute('style');
            body.append(document.createElement('u'), message);
        }""")

    def inverser(self, page):
        # Modele de l'inversion observee, pas une emulation de l'application Gmail.
        page.evaluate("""() => {
            const elements = Array.from(document.querySelectorAll('body,body *'));
            const styles = elements.map(e => {
                const s = getComputedStyle(e);
                return {e, color:s.color, background:s.backgroundColor};
            });
            function inverse(value, background) {
                const n = value.match(/[\\d.]+/g).map(Number);
                if (n.length > 3 && n[3] === 0) return null;
                const [r,g,b] = n;
                if (Math.max(r,g,b)-Math.min(r,g,b) < 25)
                    return `rgb(${255-r},${255-g},${255-b})`;
                if (background) return `rgb(${255-r},${255-g},${255-b})`;
                return `rgb(${Math.round(r*.25)},${Math.round(g*.25)},${Math.round(b*.25)})`;
            }
            for (const {e,color,background} of styles) {
                const c=inverse(color, false), bg=inverse(background, true);
                if (c) e.style.setProperty('color', c, 'important');
                if (bg) e.style.setProperty('background-color', bg, 'important');
            }
        }""")

    def contraste(self, element):
        from PIL import Image, ImageChops
        image = Image.open(io.BytesIO(element.screenshot())).convert('RGB')
        # Recadre sur le texte : une marge large autour d'un libelle court noierait ses lettres sous le 98e centile.
        fond = Image.new('RGB', image.size, image.getpixel((0, 0)))
        image = image.crop(ImageChops.difference(image, fond).getbbox() or (0, 0) + image.size)
        lumieres = []
        pixels = image.tobytes()
        for debut in range(0, len(pixels), 3):
            rgb = [v / 255 for v in pixels[debut:debut + 3]]
            rgb = [v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in rgb]
            lumieres.append(sum(v * poids for v, poids in zip(rgb, (.2126, .7152, .0722))))
        lumieres.sort()
        return (lumieres[int(len(lumieres) * .98)] + .05) / (lumieres[0] + .05)

    def verifier_degrade(self, element):
        from PIL import Image
        image = Image.open(io.BytesIO(element.screenshot())).convert('RGB')
        couleurs = [
            image.getpixel((5, round(10 + (image.height - 21) * position / 10)))
            for position in range(11)
        ]
        self.assertTrue(all(b > max(r, g) for r, g, b in couleurs), 'Fond non bleu')
        bleus = [b for r, g, b in couleurs]
        self.assertGreaterEqual(max(bleus) - min(bleus), 32, 'Fond uniforme au lieu du degrade')

    def test_gmail_sombre_conserve_fond_et_contraste(self):
        from PIL import Image
        for largeur in (320, 390, 700, 1440):
            with self.subTest(largeur=largeur):
                page = self.page(largeur)
                self.gmail(page)
                for sombre in (False, True):
                    if sombre:
                        self.inverser(page)
                    cadre = page.locator('.lettre-cadre')
                    image = Image.open(io.BytesIO(cadre.screenshot())).convert('RGB')
                    self.assertLess(max(image.getpixel((5, 10))), 20, 'Le fond noir a blanchi')
                    self.verifier_degrade(page.locator('.lettre-prose'))
                    self.assertGreaterEqual(self.contraste(page.locator('.lettre-prose p').first), 4.5)
                    for texte in page.locator('.gmail-difference').all():
                        self.assertGreaterEqual(self.contraste(texte), 4.5, texte.inner_text()[:60])
                    for lien in page.locator('a').all():
                        if lien.inner_text().strip() and not lien.locator('img').count():
                            # Libelle seul : la marge d'un bouton arrondie au pixel fausse le fond mesure.
                            libelle = lien.locator('.gmail-yellow')
                            cible = libelle.first if libelle.count() else lien
                            self.assertGreaterEqual(self.contraste(cible), 4.5, lien.inner_text())
                    self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), largeur)
                page.close()

    def test_hors_gmail_images_et_actions_preservees(self):
        for largeur in (320, 390, 700, 1440):
            with self.subTest(largeur=largeur):
                page = self.page(largeur)
                self.assertEqual(page.locator('.gmail-screen').first.evaluate(
                    'e => getComputedStyle(e).mixBlendMode'
                ), 'screen' if self.modele == 'scatholique' else 'normal')
                self.assertEqual(page.locator('img').evaluate_all(
                    'images => images.filter(i => !i.complete || !i.naturalWidth).length'
                ), 0)
                self.assertGreaterEqual(self.contraste(page.locator('.lettre-prose p').first), 4.5)
                self.verifier_degrade(page.locator('.lettre-prose'))
                for bouton in page.locator('.lettre-bouton').all():
                    taille = bouton.bounding_box()
                    self.assertGreaterEqual(taille['height'], 44)
                    self.assertGreaterEqual(taille['width'], 44)
                self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), largeur)
                page.close()

    def test_sans_css_aucun_fond_verrouille_seul(self):
        for largeur in (320, 390, 700):
            with self.subTest(largeur=largeur):
                page = self.page(largeur, sans_styles=True)
                self.gmail(page)
                self.inverser(page)
                self.assertGreaterEqual(self.contraste(page.locator('.lettre-prose p').first), 4.5)
                self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), largeur)
                page.close()

    def test_liens_jaunes(self):
        from PIL import Image
        modes = ('normal', 'gmail-clair', 'gmail-sombre', 'sans-css')
        if self.modele == 'scatholique':
            modes += ('sans-degrade-jaune',)
        for largeur in (390, 700):
            for mode in modes:
                with self.subTest(largeur=largeur, mode=mode):
                    page = self.page(largeur, sans_styles=mode in ('sans-css', 'sans-degrade-jaune'))
                    if mode == 'sans-degrade-jaune':
                        page.locator('.gmail-yellow').evaluate_all(
                            "es => es.forEach(e => e.style.backgroundImage = 'none')"
                        )
                    if mode.startswith('gmail'):
                        self.gmail(page)
                    if mode == 'gmail-sombre':
                        self.inverser(page)
                    for lien in page.locator('a').all():
                        if not lien.inner_text().strip() and not lien.locator('.lettre-libelle').count():
                            continue
                        texte = lien.locator('.lettre-libelle, .gmail-yellow').first
                        self.assertEqual(texte.count(), 1, lien.inner_text())
                        image = Image.open(io.BytesIO(texte.screenshot())).convert('RGB')
                        pixels = image.tobytes()
                        jaunes = sum(
                            1 for i in range(0, len(pixels), 3)
                            if pixels[i] > 180 and 120 < pixels[i + 1] < 230 and pixels[i + 2] < 110
                        )
                        proportion = jaunes / (image.width * image.height)
                        self.assertGreater(proportion, .005, lien.inner_text())
                        self.assertLess(proportion, .5, 'Fond jaune au lieu de lettres jaunes')
                        self.assertGreaterEqual(self.contraste(texte), 4.5, lien.inner_text())
                        if mode.startswith('gmail') and lien.evaluate(
                            "e => e.style.textDecoration === 'underline'"
                        ):
                            ligne = max(
                                sum(
                                    1 for r, g, b in (
                                        image.getpixel((x, y)) for x in range(image.width)
                                    ) if r > 180 and 120 < g < 230 and b < 110
                                )
                                for y in range(image.height // 2, image.height)
                            )
                            self.assertGreater(
                                ligne / image.width, .8, 'Soulignement absent : ' + lien.inner_text()
                            )
                    page.close()


class RenduInfolettreScatholique(RenduInfolettre):
    modele = 'scatholique'
    images = {
        '{{POCHETTE}}': '/images/pochette-scatholique.jpg',
        '{{CLIP}}': '/images/infolettre/scatholique-clip.jpg',
    }

    def gmail(self, page):
        super().gmail(page)
        # Buttondown ne conserve pas la classe de notre body dans le body Gmail.
        page.locator('body > div').evaluate("e => e.removeAttribute('class')")

    def test_fond_gmail_hors_cadre(self):
        from PIL import Image
        page = self.page(390)
        self.gmail(page)
        message = page.locator('body > div')
        message.evaluate("""e => {
            const marge = document.createElement('p');
            marge.style.cssText = 'height:16px;margin:0';
            e.prepend(marge);
        }""")
        self.inverser(page)
        image = Image.open(io.BytesIO(message.screenshot())).convert('RGB')
        self.assertLess(max(image.getpixel((5, 5))), 20, 'Marge Buttondown blanche')
        page.close()

    def test_libelles_sans_polices_distantes(self):
        for largeur in (320, 390, 700):
            with self.subTest(largeur=largeur):
                page = self.page(largeur)
                for image in page.locator('.lettre-libelle').all():
                    self.assertEqual(image.evaluate(
                        'e => !!e.naturalWidth && !e.closest(".gmail-difference")'
                    ), True, image.get_attribute('alt'))
                    self.assertGreaterEqual(self.contraste(image), 4.5)
                for bouton in page.locator('.lettre-bouton').all():
                    self.assertGreaterEqual(bouton.bounding_box()['height'], 44)
                page.close()

    def test_gmail_sans_css_de_tete(self):
        from PIL import Image
        for largeur in (320, 390, 700):
            with self.subTest(largeur=largeur):
                page = self.page(largeur, sans_styles=True)
                self.gmail(page)
                self.inverser(page)
                image = Image.open(io.BytesIO(page.locator('.lettre-cadre').screenshot())).convert('RGB')
                self.assertLess(max(image.getpixel((5, 10))), 20, 'Fond blanc sans CSS de tete')
                self.verifier_degrade(page.locator('.lettre-prose'))
                for paragraphe in page.locator('.lettre-prose p').all():
                    self.assertGreaterEqual(self.contraste(paragraphe), 4.5)
                self.assertLessEqual(page.evaluate('document.documentElement.scrollWidth'), largeur)
                page.close()

    def test_paragraphes_blancs_meme_dans_une_citation(self):
        page = self.page(390, sans_styles=True)
        page.locator('.lettre-prose p').nth(1).evaluate("""p => {
            const citation = document.createElement('div');
            citation.style.color = '#808080';
            p.replaceWith(citation);
            citation.appendChild(p);
        }""")
        self.assertEqual(page.locator('.lettre-prose p').evaluate_all(
            'ps => ps.map(p => getComputedStyle(p).color)'
        ), ['rgb(255, 255, 255)', 'rgb(255, 255, 255)'])
        page.close()

    def test_boutons_complets_sans_bande_css(self):
        page = self.page(390, sans_styles=True)
        for image in page.locator('.lettre-libelle').all():
            self.assertEqual(image.locator('..').evaluate("""a => {
                const s = getComputedStyle(a);
                return [s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft,
                        s.borderTopWidth,s.borderRightWidth,s.borderBottomWidth,s.borderLeftWidth];
            }"""), ['0px'] * 8, image.get_attribute('alt'))
        self.assertEqual(page.locator(
            'a[href="https://www.instagram.com/lacreaturedumarais/"] img'
        ).count(), 1, 'Icone Instagram isolee susceptible de changer de couleur')
        page.close()


if __name__ == '__main__':
    unittest.main()
