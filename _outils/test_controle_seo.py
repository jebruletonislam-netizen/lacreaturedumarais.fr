from collections import Counter
import contextlib
from datetime import date, timedelta
import io
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest
import xml.etree.ElementTree as ET

from controle_seo import NS, ORIGIN, controle

SOURCE_SITEMAP = Path(__file__).resolve().parent.parent / "sitemap.xml"


class SourceSitemapTests(unittest.TestCase):
    # Runs on the source file, without Jekyll, so a merge that duplicates a URL fails before the build.
    def test_source_sitemap_lists_each_url_once(self):
        root = ET.parse(SOURCE_SITEMAP).getroot()
        urls = [(loc.text or "").strip() for loc in root.findall("s:url/s:loc", NS)]
        self.assertTrue(urls, "Le sitemap source ne contient aucune URL.")
        repeated = sorted(url for url, count in Counter(urls).items() if count > 1)
        self.assertEqual(repeated, [], "URL répétées dans sitemap.xml")


class ScheduledSeoTests(unittest.TestCase):
    def setUp(self):
        self.directory = tempfile.TemporaryDirectory()
        self.addCleanup(self.directory.cleanup)
        self.site = Path(self.directory.name)
        self.release = date.today() + timedelta(days=1)
        (self.site / "robots.txt").write_text(
            f"User-agent: *\nAllow: /\nSitemap: {ORIGIN}/sitemap.xml\n",
            encoding="utf-8",
        )
        (self.site / "index.html").write_text(
            f'<title>Single</title><link rel="canonical" href="{ORIGIN}/">'
            '<meta name="description" content="Scheduled single">',
            encoding="utf-8",
        )
        (self.site / "sitemap.xml").write_text(
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
            f'<url><loc>{ORIGIN}/</loc><lastmod>{self.release}</lastmod></url>'
            '</urlset>',
            encoding="utf-8",
        )

    def test_future_release_stays_invalid_before_its_date(self):
        for as_of in (None, self.release - timedelta(days=1)):
            with self.subTest(as_of=as_of):
                with self.assertRaisesRegex(ValueError, "lastmod dans le futur"):
                    controle(self.site, as_of=as_of)
        with contextlib.redirect_stdout(io.StringIO()):
            controle(self.site, as_of=self.release)

    def test_cli_passes_the_explicit_release_date(self):
        result = subprocess.run(
            [sys.executable, "-X", "utf8", str(Path(__file__).with_name("controle_seo.py")),
             str(self.site), "--as-of", self.release.isoformat()],
            capture_output=True, text=True, encoding="utf-8",
        )
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("1 pages", result.stdout)

    def test_hidden_pages_need_noindex_even_when_absent_from_sitemap(self):
        for path in ("mode-putride/bestiaire/index.html", "cachot/index.html", "mode-putride-personnage.html",
                     "egouts/index.html"):
            with self.subTest(path=path):
                file = self.site / path
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_text("<title>Hors index</title>", encoding="utf-8")
                with self.assertRaisesRegex(ValueError, "noindex"):
                    controle(self.site, as_of=self.release)
                file.write_text('<meta name="robots" content="noindex,nofollow">', encoding="utf-8")
        with contextlib.redirect_stdout(io.StringIO()):
            controle(self.site, as_of=self.release)

    def test_public_images_remain_accessible_to_search_and_ai_bots(self):
        image = self.site / "images" / "portrait.webp"
        image.parent.mkdir()
        image.write_bytes(b"fixture")
        (self.site / "sitemap.xml").write_text(
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">'
            f'<url><loc>{ORIGIN}/</loc><image:image><image:loc>{ORIGIN}/images/portrait.webp'
            '</image:loc></image:image></url></urlset>', encoding="utf-8",
        )
        with contextlib.redirect_stdout(io.StringIO()):
            controle(self.site)
        with (self.site / "robots.txt").open("a", encoding="utf-8") as file:
            file.write("\nUser-agent: OAI-SearchBot\nDisallow: /images/\n")
        with self.assertRaisesRegex(ValueError, "Image bloquée pour OAI-SearchBot"):
            controle(self.site)

    def test_noimageindex_cannot_silently_hide_public_images(self):
        with (self.site / "index.html").open("a", encoding="utf-8") as file:
            file.write('<meta name="robots" content="index,follow,noimageindex">')
        with self.assertRaisesRegex(ValueError, "Images interdites"):
            controle(self.site, as_of=self.release)


if __name__ == "__main__":
    unittest.main()
