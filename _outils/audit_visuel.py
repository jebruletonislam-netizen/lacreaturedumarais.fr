"""Audit visuel du rendu Jekyll : captures et mesures par page et par appareil, sans modifier le site.

Usage :
  python -X utf8 _outils\\audit_visuel.py --appareils mobile            # une passe
  python -X utf8 _outils\\audit_visuel.py --rapport                     # planches et synthèse
  python -X utf8 _outils\\audit_visuel.py --self-test                   # contrôle du détecteur

Le site est lu dans _site (lancer d'abord _outils\\qualite.py). Les requêtes vers le domaine sont servies
depuis _site ; seuls les tiers de TIERS_AUTORISES passent sur le réseau, les autres sont bloqués et comptés.
Les sorties vont dans _audits/visuel/ (hors Jekyll, à garder hors Git : elles montrent aussi les couches cachées).
"""
import argparse
import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://lacreaturedumarais.fr'
# Polices, vignettes YouTube et carte Leaflet du Territoire : nécessaires au rendu fidèle. Le reste (lecteurs, mesures) est bloqué.
TIERS_AUTORISES = ('fonts.googleapis.com', 'fonts.gstatic.com', 'img.youtube.com', 'i.ytimg.com', 'unpkg.com', 'tile.openstreetmap.org')
APPAREILS = {
    'ordinateur': dict(viewport={'width': 1440, 'height': 900}),
    'tablette': dict(viewport={'width': 820, 'height': 1180}, is_mobile=True, has_touch=True),
    'mobile': dict(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True),
}
HAUTEUR_MAX = 8000
# Visiteur ayant déjà franchi la porte « Plus bas » et les égouts, comme _outils/test_navigation.py et test_ver.py.
# Sans cet état, chaque page putride renvoie vers /egouts/. Aucune réponse d'énigme n'est utilisée.
# Le try évite une erreur parasite dans les iframes tierces, où le stockage est refusé.
ETAT_AVANCE = "try{sessionStorage.setItem('lcm-plusbas','o'+Date.now());localStorage.setItem('lcdm-egouts','1')}catch(e){}"

MESURES = r"""() => {
  const vw = innerWidth, vh = innerHeight;
  const vis = e => { const s = getComputedStyle(e);
    if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false;
    const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const nom = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') +
    (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const coupe = e => { for (let p = e.parentElement; p && p !== document.body; p = p.parentElement) {
    const s = getComputedStyle(p); if (s.overflowX !== 'visible' || s.position === 'fixed') return true; } return false; };
  const debordements = [];
  for (const e of document.body.querySelectorAll('*')) {
    const r = e.getBoundingClientRect();
    if (!r.width || r.right < 0 || r.left > vw) continue;
    if ((r.right > vw + 2 || r.left < -2) && vis(e) && !coupe(e) && getComputedStyle(e).position !== 'fixed') {
      debordements.push(nom(e) + ' ' + Math.round(r.left) + '..' + Math.round(r.right));
      if (debordements.length >= 8) break;
    }
  }
  const textes = [...document.body.querySelectorAll('h1,h2,h3,h4,p,li,a,button,label,figcaption,dt,dd,td,blockquote')]
    .filter(e => vis(e) && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).slice(0, 400);
  const chevauchements = [];
  const rects = textes.map(e => e.getBoundingClientRect());
  for (let i = 0; i < textes.length && chevauchements.length < 8; i++) for (let j = i + 1; j < textes.length; j++) {
    const a = rects[i], b = rects[j];
    if (textes[i].contains(textes[j]) || textes[j].contains(textes[i])) continue;
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    if (w > 4 && h > 4 && w * h > 0.25 * Math.min(a.width * a.height, b.width * b.height)) {
      chevauchements.push(nom(textes[i]) + ' / ' + nom(textes[j])); if (chevauchements.length >= 8) break; }
  }
  const masques = [];
  for (const e of textes) { const r = e.getBoundingClientRect();
    if (r.top < 0 || r.bottom > vh || r.width < 8) continue;
    const x = r.left + r.width / 2, y = r.top + Math.min(r.height / 2, 10), t = document.elementFromPoint(x, y);
    if (t && t !== e && !e.contains(t) && !t.contains(e) && getComputedStyle(t).pointerEvents !== 'none') {
      masques.push(nom(e) + ' sous ' + nom(t)); if (masques.length >= 6) break; } }
  const rgb = c => (c.match(/[\d.]+/g) || []).map(Number);
  const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const fond = e => { for (let p = e; p; p = p.parentElement) { const s = getComputedStyle(p);
      if (s.backgroundImage !== 'none') return null; const c = rgb(s.backgroundColor);
      if (c.length >= 3 && (c.length < 4 || c[3] > 0.9)) return c; }
    return [255, 255, 255]; };
  const contrastes = []; let imageFond = 0;
  for (const e of textes.slice(0, 120)) { const f = fond(e); if (!f) { imageFond++; continue; }
    const s = getComputedStyle(e), c = rgb(s.color); if (c.length >= 4 && c[3] < 0.5) continue;
    const L1 = lum(c), L2 = lum(f), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const grand = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
    if (ratio < (grand ? 3 : 4.5)) contrastes.push(nom(e) + ' ' + ratio.toFixed(2)); }
  const images = [...document.images];
  const img = { total: images.length, cassees: [], sansAlt: 0, agrandies: [], deformees: [] };
  for (const i of images) {
    if (i.complete && i.naturalWidth === 0 && i.currentSrc) img.cassees.push(i.getAttribute('src'));
    if (!i.hasAttribute('alt')) img.sansAlt++;
    if (!vis(i) || !i.naturalWidth) continue;
    const r = i.getBoundingClientRect();
    if (r.width * devicePixelRatio > i.naturalWidth * 1.5 && r.width > 120) img.agrandies.push(i.getAttribute('src'));
    const fit = getComputedStyle(i).objectFit;
    if (fit === 'fill' && Math.abs((r.width / r.height) / (i.naturalWidth / i.naturalHeight) - 1) > 0.03) img.deformees.push(i.getAttribute('src'));
  }
  const cibles = [...document.querySelectorAll('a[href],button,input,select,textarea,[role=button]')].filter(e => {
    if (!vis(e)) return false; const r = e.getBoundingClientRect();
    if (e.tagName === 'A' && e.closest('p,li') && getComputedStyle(e).display === 'inline') return false;
    return r.width < 24 || r.height < 24; }).map(nom);
  const petits = textes.filter(e => parseFloat(getComputedStyle(e).fontSize) < 12).length;
  const police = s => { const e = document.querySelector(s); if (!e) return null; const c = getComputedStyle(e);
    return c.fontFamily.split(',')[0].replace(/"/g, '') + ' ' + c.fontSize + ' ' + c.fontWeight + ' ' + c.color; };
  const anims = document.getAnimations();
  return {
    titre: document.title, largeurDoc: document.documentElement.scrollWidth, hauteurDoc: document.documentElement.scrollHeight,
    defilementHorizontal: document.documentElement.scrollWidth > vw + 1, debordements, chevauchements, masques,
    contrastesFaibles: contrastes.slice(0, 10), nbContrastesFaibles: contrastes.length, textesSurImage: imageFond,
    images: { ...img, cassees: img.cassees.slice(0, 10), agrandies: img.agrandies.slice(0, 10), deformees: img.deformees.slice(0, 10) },
    ciblesPetites: cibles.length, exemplesCibles: cibles.slice(0, 6), textesMoins12px: petits,
    polices: [...new Set([...document.fonts].map(f => f.family.replace(/"/g, '') + ':' + f.status))],
    styles: { body: police('body'), h1: police('h1'), h2: police('h2'), p: police('main p, p'), a: police('main a, a'), nav: police('nav a') },
    fondBody: getComputedStyle(document.body).backgroundColor,
    animations: anims.length,
    animationsInfinies: anims.filter(a => a.effect && a.effect.getComputedTiming().iterations === Infinity).length,
    nomsAnimations: [...new Set(anims.map(a => a.animationName || a.transitionProperty || a.constructor.name))].slice(0, 12),
    canvas: document.querySelectorAll('canvas').length, iframes: document.querySelectorAll('iframe').length,
    h1: document.querySelectorAll('h1').length, lang: document.documentElement.lang,
  };
}"""


def pages_du_site(site):
    for fichier in sorted(site.rglob('*.html')):
        rel = fichier.relative_to(site).as_posix()
        if re.match(r'(yandex_|google)[\w-]*\.html$', rel):
            continue
        brut = fichier.read_text(encoding='utf-8', errors='replace')
        texte = re.sub(r'<(script|style)\b.*?</\1>|<[^>]+>', '', brut, flags=re.S | re.I)
        if re.search(r'http-equiv=["\']refresh', brut, re.I) and len(texte.strip()) < 200:
            continue
        yield '/' + rel.removesuffix('index.html')


def couche(chemin):
    for prefixe, nom in (('/mode-putride', 'putride'), ('/cachot', 'cachot'), ('/egouts', 'egouts')):
        if chemin.startswith(prefixe):
            return nom
    return 'public'


def nom_fichier(chemin):
    return re.sub(r'[^\w.-]+', '_', chemin.strip('/')) or 'accueil'


def servir(site, bloques):
    def gerer(route):
        url = urlsplit(route.request.url)
        if url.netloc == 'lacreaturedumarais.fr':
            chemin = site / unquote(url.path).lstrip('/')
            if chemin.is_dir():
                chemin /= 'index.html'
            if chemin.is_file():
                return route.fulfill(path=str(chemin))
            return route.fulfill(status=404, path=str(site / '404.html'))
        if url.netloc in TIERS_AUTORISES or url.scheme in ('data', 'blob'):
            return route.continue_()
        bloques.add(url.netloc)
        route.abort()
    return gerer


def charger(page, chemin, attente):
    page.goto(SITE + chemin, wait_until='load', timeout=30000)
    page.evaluate('document.fonts.ready.then(() => 0)')
    # Déclenche le chargement différé et les apparitions au défilement, puis revient en haut.
    page.evaluate("""async () => { const pas = innerHeight * 0.8;
      for (let y = 0; y < Math.min(document.documentElement.scrollHeight, 20000); y += pas) {
        scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      scrollTo(0, 0); }""")
    page.wait_for_timeout(attente)


def auditer(appareils, chemins, sortie, porte_ouverte):
    from playwright.sync_api import sync_playwright
    site = ROOT / '_site'
    captures = sortie / 'captures'
    captures.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        navigateur = p.chromium.launch(channel='msedge', args=['--enable-unsafe-swiftshader'])
        for appareil in appareils:
            resultats = {}
            for chemin in chemins:
                bloques, erreurs, echecs = set(), [], []
                contexte = navigateur.new_context(device_scale_factor=1, **APPAREILS[appareil])
                if porte_ouverte:
                    contexte.add_init_script(ETAT_AVANCE)
                contexte.route('**/*', servir(site, bloques))
                page = contexte.new_page()
                # ERR_FAILED vient des tiers bloqués ici ; ils sont comptés à part dans tiersBloques.
                page.on('console', lambda m: m.type == 'error' and 'net::ERR_FAILED' not in m.text and erreurs.append(m.text[:200]))
                page.on('pageerror', lambda e: erreurs.append('pageerror: ' + str(e)[:200]))
                page.on('response', lambda r: r.status >= 400 and 'lacreaturedumarais.fr' in r.url and echecs.append(f'{r.status} {urlsplit(r.url).path}'))
                ligne = {'chemin': chemin, 'couche': couche(chemin), 'appareil': appareil}
                try:
                    charger(page, chemin, 3000 if chemin.startswith('/egouts') else 1200)
                    ligne.update(page.evaluate(MESURES))
                    fichier = captures / f'{nom_fichier(chemin)}__{appareil}.jpg'
                    hauteur = min(ligne['hauteurDoc'], HAUTEUR_MAX)
                    page.screenshot(path=str(fichier), type='jpeg', quality=70, full_page=True,
                                    clip={'x': 0, 'y': 0, 'width': APPAREILS[appareil]['viewport']['width'], 'height': hauteur})
                    ligne['capture'] = fichier.relative_to(sortie).as_posix()
                    ligne['captureTronquee'] = ligne['hauteurDoc'] > HAUTEUR_MAX
                    if appareil == 'ordinateur':
                        ligne['focus'] = focus_visible(page)
                except Exception as exc:  # une page en échec ne doit pas arrêter l'audit
                    ligne['erreurAudit'] = str(exc)[:300]
                ligne.update(erreursConsole=erreurs[:8], requetesEchouees=echecs[:8], tiersBloques=sorted(bloques))
                contexte.close()
                if appareil == 'ordinateur' and 'erreurAudit' not in ligne:
                    ligne['mouvementReduit'] = mouvement_reduit(navigateur, site, chemin, porte_ouverte)
                resultats[chemin] = ligne
                print(appareil, chemin, 'ERREUR' if 'erreurAudit' in ligne else 'ok', flush=True)
            (sortie / f'mesures-{appareil}.json').write_text(json.dumps(resultats, ensure_ascii=False, indent=1), encoding='utf-8')
        navigateur.close()


def focus_visible(page):
    vus = []
    for _ in range(3):
        page.keyboard.press('Tab')
        vus.append(page.evaluate("""() => { const e = document.activeElement; if (!e || e === document.body) return null;
          const s = getComputedStyle(e), r = e.getBoundingClientRect();
          return { cible: e.tagName.toLowerCase() + (e.className && typeof e.className === 'string' ? '.' + e.className.split(' ')[0] : ''),
            indicateur: (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none',
            visible: r.width > 0 && r.bottom > 0 && r.top < innerHeight }; }"""))
    return vus


def mouvement_reduit(navigateur, site, chemin, porte_ouverte):
    contexte = navigateur.new_context(device_scale_factor=1, reduced_motion='reduce', **APPAREILS['ordinateur'])
    if porte_ouverte:
        contexte.add_init_script(ETAT_AVANCE)
    contexte.route('**/*', servir(site, set()))
    page = contexte.new_page()
    try:
        page.goto(SITE + chemin, wait_until='load', timeout=30000)
        page.wait_for_timeout(1200)
        return page.evaluate("""() => { const a = document.getAnimations();
          return { animations: a.length, infinies: a.filter(x => x.effect && x.effect.getComputedTiming().iterations === Infinity).length }; }""")
    except Exception as exc:
        return {'erreur': str(exc)[:200]}
    finally:
        contexte.close()


def rapport(sortie):
    from PIL import Image, ImageDraw
    lignes = []
    for fichier in sorted(sortie.glob('mesures-*.json')):
        lignes += json.loads(fichier.read_text(encoding='utf-8')).values()
    planches = sortie / 'planches'
    planches.mkdir(exist_ok=True)
    for appareil in APPAREILS:
        for nom_couche in ('public', 'putride', 'cachot', 'egouts'):
            groupe = [l for l in lignes if l['appareil'] == appareil and l['couche'] == nom_couche and l.get('capture')]
            for n in range(0, len(groupe), 24):
                lot, cote = groupe[n:n + 24], 220
                hauteur_vignette = int(cote * 1.4)
                planche = Image.new('RGB', (6 * cote, ((len(lot) + 5) // 6) * (hauteur_vignette + 16)), 'white')
                dessin = ImageDraw.Draw(planche)
                for i, l in enumerate(lot):
                    image = Image.open(sortie / l['capture'])
                    image = image.crop((0, 0, image.width, min(image.height, int(image.width * 1.4))))
                    image.thumbnail((cote - 6, hauteur_vignette))
                    x, y = (i % 6) * cote, (i // 6) * (hauteur_vignette + 16)
                    planche.paste(image, (x + 3, y + 14))
                    dessin.text((x + 3, y + 1), l['chemin'][-34:], fill='black')
                planche.save(planches / f'{nom_couche}-{appareil}-{n // 24 + 1}.jpg', quality=72)
    resume = {}
    for l in lignes:
        r = resume.setdefault(l['chemin'], {'couche': l['couche']})
        r[l['appareil']] = {k: l.get(k) for k in (
            'erreurAudit', 'defilementHorizontal', 'debordements', 'chevauchements', 'masques', 'nbContrastesFaibles',
            'ciblesPetites', 'textesMoins12px', 'animationsInfinies', 'erreursConsole', 'requetesEchouees', 'focus', 'mouvementReduit')}
        r[l['appareil']]['images'] = {k: (v if isinstance(v, int) else len(v)) for k, v in (l.get('images') or {}).items()}
    (sortie / 'synthese.json').write_text(json.dumps(resume, ensure_ascii=False, indent=1), encoding='utf-8')
    print(len(resume), 'pages,', len(lignes), 'mesures ; planches dans', planches)


def auto_controle():
    from playwright.sync_api import sync_playwright
    html = """<!doctype html><html lang=fr><body style="margin:0;background:#fff">
      <div style="width:2000px;height:20px">trop large</div>
      <p style="position:absolute;top:100px;left:10px;width:200px">premier texte</p>
      <p style="position:absolute;top:104px;left:12px;width:200px">second texte</p>
      <p style="color:#aaa">gris pâle</p><img src="data:image/png;base64,AAAA" alt="">
      <button style="width:10px;height:10px"></button></body></html>"""
    with sync_playwright() as p:
        navigateur = p.chromium.launch(channel='msedge')
        page = navigateur.new_page(viewport={'width': 390, 'height': 844})
        page.set_content(html)
        page.wait_for_timeout(200)
        m = page.evaluate(MESURES)
        navigateur.close()
    assert m['defilementHorizontal'] and m['debordements'], m
    assert m['chevauchements'], m
    assert m['nbContrastesFaibles'] >= 1, m
    assert m['images']['cassees'], m
    assert m['ciblesPetites'] >= 1, m

    class Route:
        request = type('Requete', (), {'url': SITE + '/images/demeure%20de%20mus%C3%A9e.jpg'})

        def fulfill(self, **reponse):
            self.reponse = reponse
    route = Route()
    servir(Path(__file__).parent, set())(route)
    assert route.reponse.get('status') == 404 and route.reponse['path'].endswith('404.html'), route.reponse
    import tempfile
    with tempfile.TemporaryDirectory() as dossier:
        (Path(dossier) / 'images').mkdir()
        (Path(dossier) / 'images' / 'demeure de musée.jpg').write_bytes(b'x')
        servir(Path(dossier), set())(route)
    assert 'status' not in route.reponse and route.reponse['path'].endswith('demeure de musée.jpg'), route.reponse
    print('auto-contrôle réussi')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--appareils', default='ordinateur,tablette,mobile')
    parser.add_argument('--pages', help='chemins séparés par des virgules (défaut : toutes les pages hors redirections)')
    parser.add_argument('--sortie', default=str(ROOT / '_audits' / 'visuel'))
    parser.add_argument('--porte-fermee', action='store_true', help='état premier visiteur : porte « Plus bas » fermée, égouts jamais franchis')
    parser.add_argument('--rapport', action='store_true')
    parser.add_argument('--self-test', action='store_true')
    args = parser.parse_args()
    sortie = Path(args.sortie)
    if args.self_test:
        auto_controle()
    elif args.rapport:
        rapport(sortie)
    else:
        if not (ROOT / '_site').is_dir():
            sys.exit('_site absent : lancer python -X utf8 _outils\\qualite.py')
        chemins = args.pages.split(',') if args.pages else list(pages_du_site(ROOT / '_site'))
        auditer([a for a in args.appareils.split(',') if a], chemins, sortie, not args.porte_fermee)
