"""Fabrique les dossiers de presse PDF : presse/dossier-de-presse.pdf et presse/press-kit.pdf.

Usage : python -X utf8 _outils/dossier_presse.py
(lancé aussi par _outils/kit_presse.py, avant l'archive ZIP)

Tout vient du site : présentations, repères, extraits et réseaux de la page Presse
(presse/index.html en français, en/press/index.html en anglais), sorties des fiches
discographie (JSON-LD), clips des pages vidéo, et pour le PDF anglais les descriptions
des clips traduites sur la page anglaise. Le PDF ne peut donc pas diverger du site. Mise en page HTML imprimée par Edge (Playwright) : A4, texte sélectionnable,
PDF balisé avec signets, polices du site.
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
PRESSE = RACINE / 'contact' / 'index.html'
PDF = RACINE / 'presse' / 'dossier-de-presse.pdf'
SITE = 'https://lacreaturedumarais.fr'
CONTACT = 'puanteur.putride.productions@gmail.com'
CREDIT = '© PUANTEUR PUTRIDE Productions'
MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août',
        'septembre', 'octobre', 'novembre', 'décembre']
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
          'September', 'October', 'November', 'December']
LANGUES = {
    'fr': {
        'source': PRESSE, 'pdf': PDF, 'espace': '/contact/',
        'courte': 'Version courte', 'complete': 'Version complète', 'reseaux': 'reseaux-officiels',
        'titre': 'Dossier de presse — La Créature du Marais (Cul-Pointu)', 'sujet': 'Dossier de presse',
        'kick': 'Dossier de presse · PUANTEUR PUTRIDE Productions', 'lieu': 'Tancrède Charon · Rouen, Normandie',
        'photo': 'Tancrède Charon, La Créature du Marais, photo officielle',
        'h_pres': 'Présentation', 'etiq_courte': 'Version courte, prête à publier',
        'reprise': 'Textes libres de reprise, avec la mention « La Créature du Marais · lacreaturedumarais.fr ».',
        'h_rep': 'Repères', 'h_disc': 'Discographie', 'h_cit': 'Extraits à citer', 'h_clips': 'Clips officiels',
        'h_contact': 'Contact et liens', 'presse': 'Presse :', 'kit': 'Espace presse, visuels HD et kit complet :',
        'visuels': f'Visuels : tous droits réservés. Usage presse et promotion autorisé avec la mention « {CREDIT} ». '
                   'Autres usages sur demande : lacreaturedumarais.fr/contact/',
        'single': 'Single', 'album': 'Album', 'titres': 'titres', 'prochain': 'Prochain album', 'avenir': 'À VENIR',
        'sortis': 'Déjà sortis : ', 'pochette': 'Pochette de ', 'pied': 'dossier de presse',
    },
    'en': {
        'source': RACINE / 'en' / 'press' / 'index.html', 'pdf': RACINE / 'presse' / 'press-kit.pdf',
        'espace': '/en/press/',
        'courte': 'Short version', 'complete': 'Full version', 'reseaux': 'official-links',
        'titre': 'Press kit — La Créature du Marais (Cul-Pointu)', 'sujet': 'Press kit',
        'kick': 'Press kit · PUANTEUR PUTRIDE Productions', 'lieu': 'Tancrède Charon · Rouen, Normandy, France',
        'photo': 'Tancrède Charon, La Créature du Marais, official photo',
        'h_pres': 'Biography', 'etiq_courte': 'Short version, ready to use',
        'reprise': 'These texts may be reproduced freely with the credit “La Créature du Marais · lacreaturedumarais.fr”.',
        'h_rep': 'Key facts', 'h_disc': 'Discography', 'h_cit': 'Quotes', 'h_clips': 'Official music videos',
        'h_contact': 'Contact and links', 'presse': 'Press:', 'kit': 'Press area, HD pictures and full kit:',
        'visuels': f'Pictures: all rights reserved. Press and promotional use allowed with the credit “{CREDIT}”. '
                   'Other uses on request: lacreaturedumarais.fr/contact/',
        'single': 'Single', 'album': 'Album', 'titres': 'tracks', 'prochain': 'Next album', 'avenir': 'COMING SOON',
        'sortis': 'Already out: ', 'pochette': 'Cover of ', 'pied': 'press kit',
    },
}
# Le PDF de Chromium annonce une table d'objets un peu courte : pypdf la corrige, sans gravité.
logging.getLogger('pypdf').setLevel(logging.ERROR)


def texte(fragment):
    return html.unescape(re.sub(r'<[^>]+>', '', fragment)).strip()


def presentations(s, lg='fr'):
    t = LANGUES[lg]
    courte = re.search(rf'<h3>{t["courte"]}</h3>\s*<p>(.*?)</p>', s, re.S)
    complete = re.search(rf'<h3>{t["complete"]}</h3>\s*<p>(.*?)</p>', s, re.S)
    if not courte or not complete:
        raise SystemExit(f'Présentations introuvables dans {t["source"].relative_to(RACINE)}')
    return texte(courte.group(1)), texte(complete.group(1))


def reperes(s):
    table = re.search(r'<table class="facts">(.*?)</table>', s, re.S)
    lignes = re.findall(r'<th scope="row">(.*?)</th><td>(.*?)</td>', table.group(1) if table else '', re.S)
    if not lignes:
        raise SystemExit('Repères introuvables dans la page Presse')
    return [(texte(a), texte(b)) for a, b in lignes]


def extraits(s):
    """(citation, original français ou '', source) ; la page anglaise donne l'original sous la traduction."""
    r = []
    motif = r'<blockquote class="quote"><p>(.*?)</p>(?:<p class="vo" lang="fr">(.*?)</p>)?<cite>(.*?)</cite>'
    for q, vo, cite in re.findall(motif, s, re.S):
        r.append((texte(q), texte(vo), texte(cite).split(' — ')[0].strip()))
    return r


def reseaux(s, lg='fr'):
    ul = re.search(rf'<h2 id="{LANGUES[lg]["reseaux"]}">.*?<ul class="route-links">(.*?)</ul>', s, re.S)
    return [(texte(t), h) for h, t in re.findall(r'<a href="([^"]+)"[^>]*>(.*?)</a>', ul.group(1) if ul else '')]


def descriptions_clips(s):
    """{permalink du clip: paragraphes} de la section « Music videos » de la page anglaise."""
    r = {}
    for permalink, corps in re.findall(r'<section class="clip-en" data-clip="([^"]+)">(.*?)</section>', s, re.S):
        r[permalink] = [texte(p) for p in re.findall(r'<p>(.*?)</p>', corps, re.S)]
    return r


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


def date_fr(iso, lg='fr'):
    a, m, j = (int(x) for x in iso[:10].split('-'))
    if lg == 'en':
        return f'{j} {MONTHS[m - 1]} {a}'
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
blockquote p.vo{font-size:8.8pt;color:#5c5c5c}
blockquote cite{font-style:normal;font-family:"Bebas Neue","Arial Narrow",Arial,sans-serif;letter-spacing:.1em;color:#5c5c5c;font-size:9.4pt}
.liens{columns:2;column-gap:8mm;padding:0;margin:0;list-style:none}
.liens li{break-inside:avoid;margin:0 0 1.2mm;font-size:9.6pt}
.clips li{margin-bottom:2.2mm}
.clips a{color:#5c5c5c;font-size:8.8pt}
.detail{columns:1}
.detail li{margin-bottom:4mm}
.detail p{font-size:9.2pt;margin:1.4mm 0 0}
.liens a,a{color:#1b1b1b;text-decoration:none}
.credit{margin-top:4mm;font-size:9pt;color:#444}
.sceau{display:flex;align-items:center;justify-content:center;gap:4mm;margin-top:8mm;break-inside:avoid}
.sceau img{height:21mm;width:auto}
.sceau span{color:#800000;font-size:12pt}
.fin{break-inside:avoid}
.saut{break-before:page}
"""

def pied(lg):
    t = LANGUES[lg]
    return ('<div style="width:100%;font:7.5pt Arial,sans-serif;color:#555;padding:0 18mm;display:flex;'
            f'justify-content:space-between"><span>La Créature du Marais · {t["pied"]} · '
            f'lacreaturedumarais.fr{t["espace"]} · {CONTACT}</span><span><span class="pageNumber"></span>'
            ' / <span class="totalPages"></span></span></div>')


def page_html(tmp, lg='fr'):
    t = LANGUES[lg]
    s = t['source'].read_text(encoding='utf-8')
    courte, complete = presentations(s, lg)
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
            nature = t['single'] if d['single'] else t['album']
            titres = f' · {d["titres"]} {t["titres"]}' if d['titres'] and d['titres'] > 1 else ''
            info = f'<span>{nature}{titres}</span><span>{e(date_fr(d["date"], lg))}</span>'
        else:
            info = (f'<span>{t["prochain"]}</span><span class="avenir">{t["avenir"]}</span>'
                    + (f'<span>{e(t["sortis"] + ", ".join(d["singles"]))}</span>' if d['singles'] else ''))
        alt = t['pochette'] + d['nom']
        disques.append(f'<div class="disque"><img src="{img}" alt="{e(alt)}"><b>{e(d["nom"])}</b>{info}</div>')
    cit = ''.join(f'<blockquote><p>{e(q)}</p>'
                  + (f'<p class="vo" lang="fr">{e(vo)}</p>' if vo else '')
                  + f'<cite>{e(c)}</cite></blockquote>' for q, vo, c in extraits(s))
    res = ''.join(f'<li><a href="{e(h)}">{e(n)}</a></li>' for n, h in reseaux(s, lg))
    textes = descriptions_clips(s) if lg == 'en' else {}
    vid = ''.join(f'<li><b>{e(c["clip_title"])}</b> · {e(date_fr(c["upload_date"], lg))}<br>'
                  f'<a href="{SITE}{c["permalink"]}">lacreaturedumarais.fr{e(c["permalink"])}</a>'
                  + ''.join(f'<p>{e(p)}</p>' for p in textes.get(c['permalink'], [])) + '</li>' for c in clips())
    return f"""<!doctype html><html lang="{lg}"><head><meta charset="utf-8">
<title>{e(t['titre'])}</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=block" rel="stylesheet">
<style>{css}</style></head><body>
<header class="couv"><img class="photo" src="{photo}" alt="{e(t['photo'])}">
<div><p class="kick ui">{e(t['kick'])}</p>
<h1>La Créature du Marais</h1><p class="alias">Cul-Pointu</p>
<p class="qui ui">{e(t['lieu'])}</p></div>
<img class="logo" src="{logo}" alt=""></header>
<main>
<h2>{e(t['h_pres'])}</h2>
<div class="courte"><span class="etiq">{e(t['etiq_courte'])}</span><p>{e(courte)}</p></div>
<span class="etiq">{e(t['complete'])}</span><p>{e(complete)}</p>
<p class="credit">{e(t['reprise'])}</p>
<h2>{e(t['h_rep'])}</h2>
<table><tbody>{rep}</tbody></table>
<h2 class="saut">{e(t['h_disc'])}</h2>
<div class="disques">{''.join(disques)}</div>
<h2>{e(t['h_cit'])}</h2>
{cit}
<h2>{e(t['h_clips'])}</h2>
<ul class="liens clips{' detail' if textes else ''}">{vid}</ul>
<section class="fin"><h2>{e(t['h_contact'])}</h2>
<p><b>{e(t['presse'])}</b> <a href="mailto:{CONTACT}">{CONTACT}</a><br>
<b>{e(t['kit'])}</b> <a href="{SITE}{t['espace']}">lacreaturedumarais.fr{t['espace']}</a></p>
<ul class="liens">{res}</ul>
<p class="credit">{e(t['visuels'])}</p></section>
<div class="sceau"><img src="{sceau}" alt=""><span class="ui">PUANTEUR PUTRIDE Productions</span></div>
</main></body></html>"""


def fabrique(lg='fr'):
    """Écrit le PDF ; mêmes données, mêmes octets (date = dernière sortie ou dernier clip)."""
    t = LANGUES[lg]
    pdf = t['pdf']
    edition = max([x['date'][:10] for x in sorties() if x['date']] + [c['upload_date'][:10] for c in clips()])
    with tempfile.TemporaryDirectory() as d:
        tmp = Path(d)
        source = tmp / 'dossier.html'
        source.write_text(page_html(tmp, lg), encoding='utf-8')
        with sync_playwright() as p:
            nav = p.chromium.launch(channel='msedge')
            page = nav.new_page()
            page.goto(source.as_uri(), wait_until='networkidle')
            page.evaluate('document.fonts.ready')
            manque = page.evaluate("""() => ['Religath', 'Bebas Neue'].filter(f => !document.fonts.check('12px "' + f + '"'))""")
            if manque:
                print('Attention, polices non chargées :', ', '.join(manque))
            brut = page.pdf(format='A4', print_background=True, display_header_footer=True,
                            header_template='<span></span>', footer_template=pied(lg),
                            prefer_css_page_size=True, tagged=True, outline=True)
            nav.close()
    w = PdfWriter(clone_from=PdfReader(io.BytesIO(brut)))
    estampille = 'D:' + edition.replace('-', '') + "120000+00'00'"
    w.add_metadata({'/Title': t['titre'],
                    '/Author': 'PUANTEUR PUTRIDE Productions',
                    '/Subject': t['sujet'],
                    '/Keywords': 'La Créature du Marais, Cul-Pointu, Tancrède Charon, Rouen, PUANTEUR PUTRIDE Productions',
                    '/CreationDate': estampille, '/ModDate': estampille})
    sortie = io.BytesIO()
    w.write(sortie)
    if not pdf.exists() or pdf.read_bytes() != sortie.getvalue():
        pdf.write_bytes(sortie.getvalue())
    pages = len(PdfReader(pdf).pages)
    print(f'{pdf.relative_to(RACINE)} : {pages} pages, {pdf.stat().st_size // 1024} Ko (édition du {date_fr(edition)})')
    return pages


if __name__ == '__main__':
    for langue in LANGUES:
        fabrique(langue)
