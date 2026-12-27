"""Reconstruit le kit presse en un clic : presse/dossier-de-presse.zip.

Usage : python -X utf8 _outils/kit_presse.py
(après _outils/apercus.py, pour que les cartes soient à jour)

Refait d'abord les dossiers PDF français et anglais (_outils/dossier_presse.py), puis
l'archive : les deux PDF, les visuels HD, les biographies courte et complète reprises
des pages Presse (française et anglaise), et la carte de chaque sortie
(« DISPONIBLE » ou « À VENIR »).
Dates figées dans l'archive : elle ne change que si son contenu change.
"""
import re
import zipfile
from pathlib import Path

from dossier_presse import LANGUES, fabrique, presentations

RACINE = Path(__file__).resolve().parent.parent
ZIP = RACINE / 'presse' / 'dossier-de-presse.zip'
DATE = (2026, 1, 1, 0, 0, 0)
PRESSE = RACINE / 'contact' / 'index.html'
CREDIT = '© PUANTEUR PUTRIDE Productions'
# Taille du ZIP affichée sur chaque page Presse : (motif, séparateur décimal).
TAILLES = {'fr': (r'(KIT PRESSE EN UN CLIC \(ZIP, )[\d,.]+( Mo\))', ','),
           'en': (r'(ONE-CLICK PRESS KIT \(ZIP, )[\d,.]+( MB\))', '.')}


def visuels(s):
    """Les visuels HD proposés par la page Presse (liste ul.kit), pour ne jamais diverger."""
    kit = re.search(r'<ul class="kit">(.*?)</ul>', s, re.S)
    noms = re.findall(r'href="/images/([^"/]+)" download', kit.group(1)) if kit else []
    if not noms:
        raise SystemExit('Visuels introuvables dans contact/index.html')
    return noms


def biographie(s):
    courte, complete = presentations(s)
    return ('LA CRÉATURE DU MARAIS (CUL-POINTU) — BIOGRAPHIE\n\n'
            f'Version courte\n\n{courte}\n\n'
            f'Version complète\n\n{complete}\n\n'
            'Textes libres de reprise, avec la mention « La Créature du Marais · lacreaturedumarais.fr ».\n'
            'Biographie détaillée : https://lacreaturedumarais.fr/biographie/\n')


def biography(s):
    short, full = presentations(s, 'en')
    return ('LA CRÉATURE DU MARAIS (CUL-POINTU) — BIOGRAPHY\n\n'
            f'Short version\n\n{short}\n\n'
            f'Full version\n\n{full}\n\n'
            'These texts may be reproduced freely with the credit “La Créature du Marais · lacreaturedumarais.fr”.\n'
            'English press page: https://lacreaturedumarais.fr/en/press/\n')


LISEZ_MOI = f"""Kit presse — La Créature du Marais (Cul-Pointu)
https://lacreaturedumarais.fr/contact/
Contact : puanteur.putride.productions@gmail.com

dossier-de-presse.pdf   le dossier complet
biographie.txt          présentations courte et complète, prêtes à publier
visuels/                photo et pochettes en haute définition
cartes/                 carte de partage de chaque sortie (1200 × 630)

Visuels : tous droits réservés. Usage presse et promotion autorisé avec la
mention « {CREDIT} ».
Autres usages sur demande : https://lacreaturedumarais.fr/contact/

English
https://lacreaturedumarais.fr/en/press/

press-kit.pdf           the full press kit in English
biography-en.txt        short and full bios, ready to use
visuels/ and cartes/    HD photo and covers, share card of each release

Pictures: all rights reserved. Press and promotional use allowed with the
credit “{CREDIT}”.
Other uses on request: puanteur.putride.productions@gmail.com
"""


def ajoute(z, nom, donnees):
    info = zipfile.ZipInfo(nom, DATE)
    info.compress_type = zipfile.ZIP_STORED if nom.endswith('.jpg') else zipfile.ZIP_DEFLATED
    z.writestr(info, donnees)


def main():
    for lg in LANGUES:
        fabrique(lg)
    s = PRESSE.read_bytes().decode('utf-8')
    en = LANGUES['en']['source'].read_bytes().decode('utf-8')
    noms = visuels(s)
    cartes = sorted((RACINE / 'images' / 'apercu').glob('*.jpg'))
    with zipfile.ZipFile(ZIP, 'w') as z:
        ajoute(z, 'LISEZ-MOI.txt', LISEZ_MOI.encode('utf-8'))
        ajoute(z, 'biographie.txt', biographie(s).encode('utf-8'))
        ajoute(z, 'biography-en.txt', biography(en).encode('utf-8'))
        ajoute(z, 'dossier-de-presse.pdf', LANGUES['fr']['pdf'].read_bytes())
        ajoute(z, 'press-kit.pdf', LANGUES['en']['pdf'].read_bytes())
        for v in noms:
            ajoute(z, f'visuels/{v}', (RACINE / 'images' / v).read_bytes())
        for c in cartes:
            ajoute(z, f'cartes/{c.name}', c.read_bytes())
    mo = ZIP.stat().st_size / 1e6
    for lg, (motif, virgule) in TAILLES.items():
        page = LANGUES[lg]['source']
        avant = page.read_bytes().decode('utf-8')
        taille = f'{mo:.1f}'.replace('.', virgule)
        maj = re.sub(motif, rf'\g<1>{taille}\g<2>', avant)
        if maj == avant and not re.search(motif, avant):
            raise SystemExit(f'Taille du kit introuvable dans {page.relative_to(RACINE)}')
        if maj != avant:
            page.write_bytes(maj.encode('utf-8'))
    print(f'{ZIP.relative_to(RACINE)} : {len(noms)} visuels, {len(cartes)} cartes, {mo:.1f} Mo')


if __name__ == '__main__':
    main()
