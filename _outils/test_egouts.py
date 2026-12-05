"""Le mode putride reste derrière le dédale des égouts."""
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


if __name__ == '__main__':
    unittest.main()
