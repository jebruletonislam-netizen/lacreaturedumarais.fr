"""Construire et contrôler le rendu local, ou vérifier les seules versions indexées par Git."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile


ROOT = Path(__file__).resolve().parents[1]


def rendu(racine):
    env = os.environ.copy()
    if os.name == 'nt':
        ruby = Path(env['LOCALAPPDATA']) / 'LCDM' / 'Ruby33' / 'bin'
        env['PATH'] = str(ruby) + os.pathsep + env['PATH']
    jekyll = shutil.which('jekyll.bat' if os.name == 'nt' else 'jekyll', path=env['PATH'])
    if not jekyll:
        raise SystemExit('Jekyll introuvable. Voir docs/ARCHITECTURE.md.')
    subprocess.run([jekyll, 'build', '--future', '--disable-disk-cache'], cwd=racine, env=env, check=True)
    site = racine / '_site'
    for interne in ('docs', 'README.md', 'AGENTS.md', 'build.py', 'skills-lock.json'):
        if (site / interne).exists():
            raise SystemExit('Les références internes ne doivent pas être publiées : ' + interne)
    for script in ('controle_seo.py', 'controle_liens.py'):
        options = []
        # Une branche de sortie date déjà ses pages du jour de sortie, comme la CI avec --as-of.
        if script == 'controle_seo.py' and os.environ.get('LCDM_AS_OF'):
            options = ['--as-of', os.environ['LCDM_AS_OF']]
        subprocess.run([sys.executable, '-X', 'utf8', racine / '_outils' / script, site, *options], check=True)


def avant_commit():
    noms = subprocess.check_output(
        ['git', 'diff', '--cached', '--name-only', '-z', '--no-renames'], cwd=ROOT
    ).decode('utf-8').split('\0')
    fichiers = [nom for nom in noms if nom and not nom.startswith(('docs/', '.github/skills/', '.github/agents/'))]
    if not fichiers:
        return
    with tempfile.TemporaryDirectory(prefix='lcdm-index-') as dossier:
        racine = Path(dossier)
        # Un changement non indexé ne doit ni masquer une erreur ni bloquer un autre commit.
        subprocess.run(['git', 'checkout-index', '--all', '--prefix=' + dossier + os.sep], cwd=ROOT, check=True)
        suites = ['test_oracle.py', 'test_*seo.py', 'test_liens.py', 'test_egouts.py']
        env = os.environ.copy()
        env.pop('EGOUTS_BASE_URL', None)
        if any(nom.endswith(('.html', '.css', '.js', 'test_navigation.py')) for nom in fichiers):
            suites.append('test_navigation.py')
        if any(nom.startswith(('egouts/', 'cachot/', 'mode-putride/', 'dedale', 'livre.', 'cachot', 'egout.'))
               or nom in ('coins.js', 'ver.js', '_outils/test_egouts.py') for nom in fichiers):
            env['EGOUTS_BASE_URL'] = 'local'
        for suite in suites:
            if not any((racine / '_outils').glob(suite)):
                raise SystemExit(f'Suite absente de l’index : {suite}')
            subprocess.run([sys.executable, '-X', 'utf8', '-m', 'unittest', 'discover',
                            '-s', racine / '_outils', '-p', suite], cwd=ROOT, env=env, check=True)
        if any(not nom.startswith(('.', '_outils/', '_ver-worker/')) for nom in fichiers):
            rendu(racine)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--index', action='store_true', help='contrôler le prochain commit dans un dossier temporaire')
    if parser.parse_args().index:
        avant_commit()
    else:
        rendu(ROOT)
