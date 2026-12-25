"""Liseuse des égouts : La Normandie romanesque et merveilleuse d'Amélie Bosquet (1845).

Prépare egouts/normandie-romanesque/ depuis la numérisation Google Books de
l'exemplaire de la BCU Lausanne :

    python -X utf8 _outils/livre_normandie.py "La Normandie romanesque et merveilleuse - Amélie Bosquet (1845).pdf"
    python -X utf8 _outils/livre_normandie.py LIVRE.pdf --ocr

La première commande écrit les pages (NNN.webp) et livre.json ; --ocr régénère
aussi texte.json, la recherche de la liseuse (Windows.Media.Ocr en français, via
Windows PowerShell 5.1). Dépendances locales : pip install pymupdf pillow.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SORTIE = ROOT / 'egouts' / 'normandie-romanesque'
# Avertissement Google, couverture, garde, étiquette, blanc ; puis blancs, garde, couverture.
RETIREES_DEBUT, RETIREES_FIN = 5, 4
LARGEUR = 1300
SEUIL = 128
LARGEUR_OCR = 2200
# Pages PDF dont les zones en niveaux de gris (gravures, lettrines, culs-de-lampe, tranche)
# gardent leurs gris ; ailleurs, ces zones ne portent que le transparent du verso.
GRIS = {8, 10, 18, 42, 59, 93, 117, 147, 148, 157, 173, 196, 229, 236, 277, 290, 313,
        345, 373, 374, 399, 400, 419, 435, 436, 449, 465, 485, 515}
SOMMAIRE = [
    ('', 'Titre', 8),
    ('', 'Dédicace', 'i'),
    ('', 'Préface', 'iii'),
    ('', 'Introduction', 'I'),
    ('I', 'Ducs de Normandie', '1'),
    ('II', 'Robert-le-Diable', '9'),
    ('III', 'Richard Sans-Peur', '26'),
    ('IV', 'Chasses fantastiques', '60'),
    ('V', 'Les Fées', '84'),
    ('VI', 'Enlèvements et substitutions d’Enfants', '115'),
    ('VII', 'Lutins', '124'),
    ('VIII', 'Trésors cachés', '140'),
    ('IX', 'Monuments druidiques', '163'),
    ('X', 'Culte des Arbres et des Fontaines', '196'),
    ('XI', 'Animaux fabuleux', '203'),
    ('XII', 'Loups-Garous', '223'),
    ('XIII', 'Esprits-Météores', '244'),
    ('XIV', 'Revenants', '257'),
    ('XV', 'Sorciers, sortiléges', '280'),
    ('XVI', 'Possessions', '312'),
    ('XVII', 'Légendes religieuses', '341'),
    ('XVIII', 'Suite des Légendes religieuses', '369'),
    ('XIX', 'Saints populaires', '388'),
    ('XX', 'Miracles emblématiques', '405'),
    ('XXI', 'Légendes historiques', '418'),
    ('XXII', 'Personnages célèbres', '434'),
    ('XXIII', 'Légendes romanesques', '454'),
    ('XXIV', 'Légendes merveilleuses', '484'),
    ('', 'Table des noms propres', '505'),
    ('', 'Table des localités de Normandie', '515'),
    ('', 'Table des chapitres', 551),
]


def romain(n):
    s = ''
    for valeur, lettres in ((10, 'X'), (9, 'IX'), (5, 'V'), (4, 'IV'), (1, 'I')):
        while n >= valeur:
            s, n = s + lettres, n - valeur
    return s


def folio(pdf):
    """Numéro imprimé d'une page PDF ; le feuillet 367-368 manque à la numérisation."""
    if pdf <= 9:
        return ''
    if pdf <= 17:
        return romain(pdf - 9).lower()
    if pdf <= 33:
        return romain(pdf - 17)
    if pdf <= 399:
        return str(pdf - 33)
    if pdf <= 550:
        return str(pdf - 31)
    return ''


_doc = None


def _ouvre(pdf):
    global _doc
    _doc = pymupdf.open(pdf)


def _rendu(index, largeur):
    page = _doc[index]
    z = largeur / page.rect.width
    pix = page.get_pixmap(matrix=pymupdf.Matrix(z, z), colorspace=pymupdf.csGRAY)
    return page, z, Image.frombytes('L', (pix.width, pix.height), pix.samples)


def _zones_grises(page):
    for info in page.get_image_info(xrefs=True):
        xref = info.get('xref')
        if xref and 'JPX' in _doc.xref_get_key(xref, 'Filter')[1]:
            yield pymupdf.Rect(info['bbox'])


def page_webp(index, chemin):
    page, z, gris = _rendu(index, LARGEUR)
    image = gris.point(lambda v: 255 if v > SEUIL else 0)
    if index + 1 in GRIS:
        for r in _zones_grises(page):
            boite = (int(r.x0 * z), int(r.y0 * z), int(r.x1 * z) + 1, int(r.y1 * z) + 1)
            zone = gris.crop(boite).point(lambda v: 255 if v >= 200 else round(v / 17) * 17)
            image.paste(zone, boite[:2])
    image.save(chemin, 'WEBP', lossless=True, quality=100, method=6)
    return chemin.stat().st_size


def page_png(index, chemin):
    _rendu(index, LARGEUR_OCR)[2].save(chemin)


OCR_PS1 = r"""
param([string]$Dossier, [string]$Sortie)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Globalization.Language, Windows.Foundation, ContentType = WindowsRuntime]
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
        $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
    })[0]
function Attendre($op, [Type]$type) {
    $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op))
    $t.Wait(-1) | Out-Null
    $t.Result
}
$moteur = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new('fr-FR'))
if (-not $moteur) { throw 'OCR fr-FR indisponible.' }
$pages = [ordered]@{}
foreach ($f in Get-ChildItem -LiteralPath $Dossier -Filter '*.png' | Sort-Object Name) {
    $fichier = Attendre ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName)) ([Windows.Storage.StorageFile])
    $flux = Attendre ($fichier.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $decodeur = Attendre ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($flux)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $image = Attendre ($decodeur.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $res = Attendre ($moteur.RecognizeAsync($image)) ([Windows.Media.Ocr.OcrResult])
    $lignes = @()
    foreach ($l in $res.Lines) {
        $x0 = 1e9; $y0 = 1e9; $x1 = 0; $y1 = 0
        foreach ($m in $l.Words) {
            $r = $m.BoundingRect
            $x0 = [Math]::Min($x0, $r.X); $y0 = [Math]::Min($y0, $r.Y)
            $x1 = [Math]::Max($x1, $r.X + $r.Width); $y1 = [Math]::Max($y1, $r.Y + $r.Height)
        }
        $lignes += , @($l.Text, [int]$x0, [int]$y0, [int]($x1 - $x0), [int]($y1 - $y0))
    }
    $pages[$f.BaseName] = @{ l = $image.PixelWidth; h = $image.PixelHeight; lignes = $lignes }
    $flux.Dispose()
    $image.Dispose()
}
$json = $pages | ConvertTo-Json -Depth 6 -Compress
[System.IO.File]::WriteAllText($Sortie, $json, (New-Object System.Text.UTF8Encoding $false))
"{0} pages" -f $pages.Count
"""


def texte_ocr(indices, executeur):
    pages = [[] for _ in indices]
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        script = tmp / 'ocr.ps1'
        script.write_text(OCR_PS1, encoding='utf-8-sig')
        for debut in range(0, len(indices), 40):
            lot = tmp / 'lot'
            lot.mkdir()
            numeros = range(debut, min(debut + 40, len(indices)))
            list(executeur.map(page_png, [indices[k] for k in numeros], [lot / f'{k:03d}.png' for k in numeros]))
            sortie = tmp / 'lot.json'
            subprocess.run(['powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', str(script),
                            '-Dossier', str(lot), '-Sortie', str(sortie)], check=True, stdout=subprocess.DEVNULL)
            for nom, res in json.loads(sortie.read_text(encoding='utf-8-sig')).items():
                lignes = res['lignes']
                if lignes and isinstance(lignes[0], str):
                    lignes = [lignes]
                pages[int(nom)] = [[' '.join(t.split()), round(1000 * x / res['l']), round(1000 * y / res['h']),
                                    round(1000 * w / res['l']), round(1000 * h / res['h'])]
                                   for t, x, y, w, h in lignes if t.strip()]
            shutil.rmtree(lot)
            print(f'OCR {numeros.stop}/{len(indices)}', flush=True)
    return pages


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n\n')[0])
    parser.add_argument('pdf', type=Path)
    parser.add_argument('--ocr', action='store_true', help='régénère texte.json (Windows uniquement)')
    args = parser.parse_args()
    doc = pymupdf.open(args.pdf)
    indices = list(range(RETIREES_DEBUT, doc.page_count - RETIREES_FIN))
    folios = [folio(i + 1) for i in indices]
    if len(indices) != 546 or folios[394] != '369' or folios[-2] != '519':
        sys.exit(f'PDF inattendu : {doc.page_count} pages.')
    rect = doc[indices[0]].rect
    hauteur = round(rect.height * LARGEUR / rect.width)
    sommaire = []
    for num, titre, cle in SOMMAIRE:
        page = cle - RETIREES_DEBUT if isinstance(cle, int) else folios.index(cle) + 1
        sommaire.append({'num': num, 'titre': titre, 'page': page})
    SORTIE.mkdir(parents=True, exist_ok=True)
    for ancien in SORTIE.glob('*.webp'):
        ancien.unlink()
    with ProcessPoolExecutor(initializer=_ouvre, initargs=(str(args.pdf),)) as executeur:
        chemins = [SORTIE / f'{n:03d}.webp' for n in range(1, len(indices) + 1)]
        poids = 0
        for n, taille in enumerate(executeur.map(page_webp, indices, chemins, chunksize=4), 1):
            poids += taille
            if n % 50 == 0 or n == len(indices):
                print(f'{n}/{len(indices)} pages, {poids / 2**20:.1f} Mo', flush=True)
        if args.ocr:
            texte = texte_ocr(indices, executeur)
            (SORTIE / 'texte.json').write_text(json.dumps(texte, ensure_ascii=False, separators=(',', ':')),
                                               encoding='utf-8')
    livre = {
        'titre': 'La Normandie romanesque et merveilleuse',
        'sousTitre': 'Traditions, légendes et superstitions populaires de cette province',
        'auteur': 'Amélie Bosquet',
        'edition': 'Paris, J. Techener ; Rouen, A. Le Brument, 1845',
        'provenance': 'Exemplaire de la Bibliothèque cantonale et universitaire de Lausanne, numérisé par Google.',
        'pages': len(indices),
        'largeur': LARGEUR,
        'hauteur': hauteur,
        'folios': folios,
        'sommaire': sommaire,
        'lacunes': [{'page': folios.index('369') + 1, 'folios': ['367', '368'],
                     'texte': 'Un feuillet manque : pages 367 et 368.'}],
    }
    (SORTIE / 'livre.json').write_text(json.dumps(livre, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(SORTIE)


if __name__ == '__main__':
    main()
