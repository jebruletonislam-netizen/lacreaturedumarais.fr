"""Fabrique le dossier de presse PDF : presse/dossier-de-presse.pdf.

Usage : python -X utf8 _outils/dossier_presse.py
(lancé aussi par _outils/kit_presse.py, avant l'archive ZIP)

Tout vient du site : présentations, repères, extraits et réseaux de la page Presse,
sorties des fiches discographie (JSON-LD), clips des pages vidéo. Le PDF ne peut donc
pas diverger du site. Mise en page HTML imprimée par Edge (Playwright) : A4, texte
sélectionnable, PDF balisé avec signets, polices du site.
"""
import html
import io
import json
import logging
import re
import tempfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright
from pypdf import PdfReader, PdfWriter

RACINE = Path(__file__).resolve().parent.parent
PRESSE = RACINE / 'presse' / 'index.html'
PDF = RACINE / 'presse' / 'dossier-de-presse.pdf'
SITE = 'https://lacreaturedumarais.fr'
CONTACT = 'puanteur.putride.productions@gmail.com'
CREDIT = '© PUANTEUR PUTRIDE Productions'
MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août',
        'septembre', 'octobre', 'novembre', 'décembre']
# Le PDF de Chromium annonce une table d'objets un peu courte : pypdf la corrige, sans gravité.
logging.getLogger('pypdf').setLevel(logging.ERROR)


def texte(fragment):
    return html.unescape(re.sub(r'<[^>]+>', '', fragment)).strip()


def presentations(s):
    courte = re.search(r'<h3>Version courte</h3>\s*<p>(.*?)</p>', s, re.S)
    complete = re.search(r'<h3>Version complète</h3>\s*<p>(.*?)</p>', s, re.S)
    if not courte or not complete:
        raise SystemExit('Présentations introuvables dans presse/index.html')
    return texte(courte.group(1)), texte(complete.group(1))


def reperes(s):
    table = re.search(r'<table class="facts">(.*?)</table>', s, re.S)
    lignes = re.findall(r'<th scope="row">(.*?)</th><td>(.*?)</td>', table.group(1) if table else '', re.S)
    if not lignes:
        raise SystemExit('Repères introuvables dans presse/index.html')
    return [(texte(a), texte(b)) for a, b in lignes]


def extraits(s):
    r = []
    for q, cite in re.findall(r'<blockquote class="quote"><p>(.*?)</p><cite>(.*?)</cite>', s, re.S):
        r.append((texte(q), texte(cite).split(' — ')[0].strip()))
    return r


def reseaux(s):
    ul = re.search(r'<h2 id="reseaux-officiels">.*?<ul class="route-links">(.*?)</ul>', s, re.S)
    return [(texte(t), h) for h, t in re.findall(r'<a href="([^"]+)"[^>]*>(.*?)</a>', ul.group(1) if ul else '')]


def sorties():
    """Les disques des fiches discographie, du plus ancien au prochain."""
    r = []
    for d in sorted((RACINE / 'discographie').iterdir()):
        p = d / 'index.html'
        if not p.exists():
            continue
        s = p.read_text(encoding='utf-8')
        if 'class="ah"' not in s:
            continue
        for bloc in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
            j = json.loads(bloc)
            if not isinstance(j, dict) or j.get('@type') != 'MusicAlbum':
                continue
            img = j.get('image')
            img = img.get('contentUrl') if isinstance(img, dict) else img
            pistes = j.get('track', {})
            singles = [x['item']['name'] for x in pistes.get('itemListElement', [])] if isinstance(pistes, dict) else []
            r.append({'nom': j['name'], 'url': j['url'], 'date': j.get('datePublished'),
                      'single': j.get('albumReleaseType') == 'SingleRelease',
                      'titres': j.get('numTracks'), 'image': RACINE / img.replace(SITE + '/', ''),
                      'singles': singles})
            break
    r.sort(key=lambda x: x['date'] or '9999')
    return r


def date_fr(iso):
    a, m, j = (int(x) for x in iso[:10].split('-'))
    return f'{"1er" if j == 1 else j} {MOIS[m - 1]} {a}'


def clips():
    """Les clips officiels (front matter des pages vidéo), du plus récent au plus ancien."""
    r = []
    for p in sorted(RACINE.glob('video*/*/index.html')):
        tete = p.read_text(encoding='utf-8').split('\n---', 1)[0]
        champ = dict(re.findall(r'^(permalink|clip_title|upload_date|youtube_id):\s*"?([^"\n]+)"?\s*$', tete, re.M))
        if len(champ) == 4:
            r.append(champ)
    return sorted(r, key=lambda c: c['upload_date'], reverse=True)


def vignette(src, dossier, cote, qualite=82):
    """Copie JPEG réduite : le PDF reste léger (quelques centaines de Ko)."""
    im = Image.open(src).convert('RGB')
    im.thumbnail((cote, cote), Image.LANCZOS)
    sortie = dossier / (src.stem + f'-{cote}.jpg')
    im.save(sortie, 'JPEG', quality=qualite, optimize=True, progressive=True)
    return sortie.as_uri()


def blason(src, dossier):
    """Blason en PNG transparent, rogné à son dessin (le WEBP garde des marges vides)."""
    im = Image.open(src).convert('RGBA')
    im = im.crop(im.getbbox())
    sortie = dossier / (src.stem + '.png')
    im.save(sortie, 'PNG', optimize=True)
    return sortie.as_uri()


def e(t):
    """Échappe et lie la ponctuation haute française au mot voisin (pas de « » orphelin)."""
    t = re.sub(r'«\s+', '«\u00a0', re.sub(r'\s+([»:;?!])', '\u00a0\\1', t))
    return html.escape(t, quote=True)


CSS = """
@font-face{font-family:"Religath";src:url("%(religath)s") format("opentype");unicode-range:U+0000-0151,U+0154-10FFFF}
@font-face{font-family:"Religath Ligatures";src:url("%(ligatures)s") format("opentype");unicode-range:U+0152-0153}
@page{size:A4;margin:17mm 0 19mm}
@page:first{margin-top:0}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:10pt/1.48 Georgia,"Times New Roman",serif;color:#1b1b1b;background:#fff}
.titre,h1,h2{font-family:"Religath","Religath Ligatures",Georgia,serif;font-weight:400}
.ui{font-family:"Bebas Neue","Arial Narrow",Arial,sans-serif;letter-spacing:.12em}
.couv{background:#000;color:#fff;display:flex;gap:9mm;align-items:center;padding:11mm 18mm 10mm;border-bottom:2.2mm solid #e00000;position:relative}
.couv img.photo{width:50mm;height:50mm;object-fit:cover;border:.5mm solid #e00000;flex:none}
.couv .kick{color:#fc0;font-size:12pt;margin:0 0 2.5mm}
.couv h1{font-size:31pt;line-height:1.02;margin:0;color:#fff}
.couv .alias{font-family:"Religath",Georgia,serif;font-size:18pt;color:#ff3b3b;margin:1.5mm 0 3mm}
.couv .qui{font-size:11.5pt;color:#ddd;margin:0}
.couv .logo{position:absolute;right:12mm;bottom:7mm;height:19mm;width:auto}
main{padding:0 18mm}
h2{color:#800000;font-size:16pt;margin:6mm 0 2.4mm;padding-bottom:1.1mm;border-bottom:.35mm solid #800000;break-after:avoid}
p{margin:0 0 2.2mm;orphans:3;widows:3}
.courte{border-left:1.2mm solid #fc0;background:#faf7ee;padding:2.6mm 4mm .6mm;margin:0 0 3mm}
.etiq{display:block;font-family:"Bebas Neue","Arial Narrow",Arial,sans-serif;letter-spacing:.12em;color:#5c5c5c;font-size:10pt;margin-bottom:1mm}
table{border-collapse:collapse;width:100%%}
th,td{text-align:left;vertical-align:top;padding:1.3mm 0;border-bottom:.2mm solid #ddd}
tr{break-inside:avoid}
th{width:38mm;font-family:"Bebas Neue","Arial Narrow",Arial,sans-serif;font-weight:400;letter-spacing:.1em;color:#800000;font-size:10.6pt;padding-right:4mm}
.disques{display:grid;grid-template-columns:repeat(4,1fr);gap:4.5mm 4mm;margin-top:1mm}
.disque{break-inside:avoid}
.disque img{width:100%%;aspect-ratio:1;object-fit:cover;display:block;border:.2mm solid #000}
.disque b{display:block;font-family:"Religath",Georgia,serif;font-weight:400;font-size:11.5pt;line-height:1.15;margin:1.8mm 0 .6mm;color:#000}
.disque span{display:block;font-size:8.6pt;line-height:1.35;color:#444}
.disque .avenir{display:inline-block;background:#000;color:#fc0;font-family:"Bebas Neue","Arial Narrow",Arial,sans-serif;letter-spacing:.12em;font-size:9pt;padding:.4mm 1.6mm;margin-top:.8mm}
blockquote{margin:0 0 3mm;padding:.2mm 0 .2mm 4mm;border-left:.8mm solid #e00000;break-inside:avoid}
blockquote p{font-style:italic;margin:0 0 .8mm}
blockquote cite{font-style:normal;font-family:"Bebas Neue","Arial Narrow",Arial,sans-serif;letter-spacing:.1em;color:#5c5c5c;font-size:9.4pt}
.liens{columns:2;column-gap:8mm;padding:0;margin:0;list-style:none}
.liens li{break-inside:avoid;margin:0 0 1.2mm;font-size:9.6pt}
.clips li{margin-bottom:2.2mm}
.clips a{color:#5c5c5c;font-size:8.8pt}
.liens a,a{color:#1b1b1b;text-decoration:none}
.credit{margin-top:4mm;font-size:9pt;color:#444}
.sceau{display:flex;align-items:center;justify-content:center;gap:4mm;margin-top:8mm;break-inside:avoid}
.sceau img{height:21mm;width:auto}
.sceau span{color:#800000;font-size:12pt}
.saut{break-before:page}
"""

PIED = ('<div style="width:100%;font:7.5pt Arial,sans-serif;color:#555;padding:0 18mm;display:flex;'
        'justify-content:space-between"><span>La Créature du Marais · dossier de presse · '
        'lacreaturedumarais.fr/presse/ · ' + CONTACT + '</span><span><span class="pageNumber"></span>'
        ' / <span class="totalPages"></span></span></div>')


def page_html(tmp):
    s = PRESSE.read_text(encoding='utf-8')
    courte, complete = presentations(s)
    fonts = RACINE / 'fonts'
    css = CSS % {'religath': (fonts / 'RELIGATH-Demo.otf').as_uri(),
                 'ligatures': (fonts / 'RELIGATH-LIGATURES.otf').as_uri()}
    photo = vignette(RACINE / 'images' / 'creature.jpg', tmp, 900)
    logo = blason(RACINE / 'images' / 'cachot' / 'blason-neon.webp', tmp)
    sceau = blason(RACINE / 'images' / 'cachot' / 'blason-rouge.webp', tmp)
    rep = ''.join(f'<tr><th scope="row">{e(a)}</th><td>{e(b)}</td></tr>' for a, b in reperes(s))
    disques = []
    for d in sorties():
        img = vignette(d['image'], tmp, 420)
        if d['date']:
            nature = 'Single' if d['single'] else 'Album'
            titres = f' · {d["titres"]} titres' if d['titres'] and d['titres'] > 1 else ''
            info = f'<span>{nature}{titres}</span><span>{e(date_fr(d["date"]))}</span>'
        else:
            info = ('<span>Prochain album</span><span class="avenir">À VENIR</span>'
                    + (f'<span>Déjà sortis : {e(", ".join(d["singles"]))}</span>' if d['singles'] else ''))
        alt = f'Pochette de {d["nom"]}'
        disques.append(f'<div class="disque"><img src="{img}" alt="{e(alt)}"><b>{e(d["nom"])}</b>{info}</div>')
    cit = ''.join(f'<blockquote><p>{e(q)}</p><cite>{e(c)}</cite></blockquote>' for q, c in extraits(s))
    res = ''.join(f'<li><a href="{e(h)}">{e(t)}</a></li>' for t, h in reseaux(s))
    vid = ''.join(f'<li><b>{e(c["clip_title"])}</b> · {e(date_fr(c["upload_date"]))}<br>'
                  f'<a href="{SITE}{c["permalink"]}">lacreaturedumarais.fr{e(c["permalink"])}</a></li>' for c in clips())
    return f"""<!doctype html><html lang="fr"><head><meta charset="utf-8">
<title>Dossier de presse — La Créature du Marais (Cul-Pointu)</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=block" rel="stylesheet">
<style>{css}</style></head><body>
<header class="couv"><img class="photo" src="{photo}" alt="Tancrède Charon, La Créature du Marais, photo officielle">
<div><p class="kick ui">Dossier de presse · PUANTEUR PUTRIDE Productions</p>
<h1>La Créature du Marais</h1><p class="alias">Cul-Pointu</p>
<p class="qui ui">Tancrède Charon · Rouen, Normandie</p></div>
<img class="logo" src="{logo}" alt=""></header>
<main>
<h2>Présentation</h2>
<div class="courte"><span class="etiq">Version courte, prête à publier</span><p>{e(courte)}</p></div>
<span class="etiq">Version complète</span><p>{e(complete)}</p>
<p class="credit">{e('Textes libres de reprise, avec la mention « La Créature du Marais · lacreaturedumarais.fr ».')}</p>
<h2>Repères</h2>
<table><tbody>{rep}</tbody></table>
<h2 class="saut">Discographie</h2>
<div class="disques">{''.join(disques)}</div>
<h2>Extraits à citer</h2>
{cit}
<h2>Clips officiels</h2>
<ul class="liens clips">{vid}</ul>
<h2>Contact et liens</h2>
<p><b>Presse :</b> <a href="mailto:{CONTACT}">{CONTACT}</a><br>
<b>Espace presse, visuels HD et kit complet :</b> <a href="{SITE}/presse/">lacreaturedumarais.fr/presse/</a></p>
<ul class="liens">{res}</ul>
<p class="credit">{e(f'Visuels : tous droits réservés. Usage presse et promotion autorisé avec la mention « {CREDIT} ». Autres usages sur demande : lacreaturedumarais.fr/contact/')}</p>
<div class="sceau"><img src="{sceau}" alt=""><span class="ui">PUANTEUR PUTRIDE Productions</span></div>
</main></body></html>"""


def fabrique():
    """Écrit le PDF ; mêmes données, mêmes octets (date = dernière sortie ou dernier clip)."""
    edition = max([x['date'][:10] for x in sorties() if x['date']] + [c['upload_date'][:10] for c in clips()])
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        source = tmp / 'dossier.html'
        source.write_text(page_html(tmp), encoding='utf-8')
        with sync_playwright() as p:
            nav = p.chromium.launch(channel='msedge')
            page = nav.new_page()
            page.goto(source.as_uri(), wait_until='networkidle')
            page.evaluate('document.fonts.ready')
            manque = page.evaluate("""() => ['Religath', 'Bebas Neue'].filter(f => !document.fonts.check('12px "' + f + '"'))""")
            if manque:
                print('Attention, polices non chargées :', ', '.join(manque))
            brut = page.pdf(format='A4', print_background=True, display_header_footer=True,
                            header_template='<span></span>', footer_template=PIED,
                            prefer_css_page_size=True, tagged=True, outline=True)
            nav.close()
    w = PdfWriter(clone_from=PdfReader(io.BytesIO(brut)))
    estampille = 'D:' + edition.replace('-', '') + "120000+00'00'"
    w.add_metadata({'/Title': 'Dossier de presse — La Créature du Marais (Cul-Pointu)',
                    '/Author': 'PUANTEUR PUTRIDE Productions',
                    '/Subject': 'Dossier de presse',
                    '/Keywords': 'La Créature du Marais, Cul-Pointu, Tancrède Charon, Rouen, PUANTEUR PUTRIDE Productions',
                    '/CreationDate': estampille, '/ModDate': estampille})
    sortie = io.BytesIO()
    w.write(sortie)
    if not PDF.exists() or PDF.read_bytes() != sortie.getvalue():
        PDF.write_bytes(sortie.getvalue())
    pages = len(PdfReader(PDF).pages)
    print(f'{PDF.relative_to(RACINE)} : {pages} pages, {PDF.stat().st_size // 1024} Ko (édition du {date_fr(edition)})')
    return pages


if __name__ == '__main__':
    fabrique()
