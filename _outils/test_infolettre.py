"""Contrats du mail HTML autonome : liens, images et desinscription."""
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit


MODELE = Path(__file__).resolve().parent / 'infolettre' / 'monsieur-clerge.html'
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
    @classmethod
    def setUpClass(cls):
        cls.texte = MODELE.read_text(encoding='utf-8')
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
            SITE + '/discographie/monsieur-clerge/',
            SITE + '/nouvelles/monsieur-clerge-troisieme-single-d-in-odium-fidei/',
            SITE + '/video/clip-monsieur-clerge/',
            'https://www.youtube.com/watch?v=riifgy4VB2A',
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


if __name__ == '__main__':
    unittest.main()
