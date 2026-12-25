/* La liseuse des souterrains : « La Normandie romanesque et merveilleuse » d'Amélie Bosquet (1845).
   dedale.js ne l'importe qu'au clic sur le livre. Pages, sommaire et texte reconnu (recherche)
   viennent de _outils/livre_normandie.py, dans /egouts/normandie-romanesque/. */
const DOSSIER = '/egouts/normandie-romanesque/';
const STYLE = '/livre.css?v=1';
const CLES = {page: 'lcdm-livre-page', signets: 'lcdm-livre-signets', theme: 'lcdm-livre-theme'};
const THEMES = ['papier', 'nuit', 'blanc'];
const NOMS_THEMES = {papier: 'PAPIER', nuit: 'NUIT', blanc: 'BLANC'};
const ZOOMS = [1, 1.5, 2, 3, 4];
const PLANCHER = 360;
const MAX_RESULTATS = 200;
const TIROIR = '(max-width: 860px)';

const GABARIT = `
<div class="lv-cadre">
 <header class="lv-haut">
  <button class="lv-b" id="lv-cote-b" type="button" aria-controls="lv-cote" aria-expanded="false">SOMMAIRE</button>
  <div class="lv-titres"><h2 id="lv-titre"></h2><p id="lv-ou"></p></div>
  <div class="lv-outils" role="group" aria-label="Outils de lecture">
   <button class="lv-b" id="lv-signet" type="button" aria-pressed="false" title="Poser ou retirer un signet sur cette page">SIGNET</button>
   <button class="lv-b" id="lv-moins" type="button" aria-label="Réduire" title="Réduire (touche −)">−</button>
   <button class="lv-b" id="lv-plus" type="button" aria-label="Agrandir" title="Agrandir (touche +, ou double-clic sur la page)">+</button>
   <button class="lv-b" id="lv-mise" type="button"></button>
   <button class="lv-b" id="lv-theme" type="button"></button>
   <button class="lv-b" id="lv-plein" type="button">PLEIN ÉCRAN</button>
  </div>
  <button class="lv-b" id="lv-fermer" type="button">FERMER</button>
 </header>
 <aside class="lv-cote" id="lv-cote" aria-label="Sommaire, recherche et signets">
  <form class="lv-chercher" id="lv-chercher" role="search">
   <label class="sr-only" for="lv-q">Chercher dans le livre</label>
   <input id="lv-q" type="search" placeholder="Chercher dans le livre" autocomplete="off" spellcheck="false" enterkeyhint="search">
   <button class="lv-b" id="lv-effacer" type="button" hidden>EFFACER</button>
  </form>
  <p class="lv-etat" id="lv-etat" role="status"></p>
  <ol class="lv-resultats" id="lv-resultats" hidden></ol>
  <nav id="lv-nav" aria-label="Chapitres"><ol class="lv-som" id="lv-som"></ol></nav>
  <details class="lv-signets"><summary>SIGNETS <span id="lv-nb"></span></summary><ol id="lv-liste"></ol><p id="lv-vide">Aucun signet pour l’instant.</p></details>
  <p class="lv-colophon" id="lv-colophon"></p>
 </aside>
 <div class="lv-vue">
  <div class="lv-scene" id="lv-scene" tabindex="-1" role="region" aria-label="Pages du livre">
   <div class="lv-feuilles" id="lv-feuilles">
    <figure class="lv-page"><img alt="" draggable="false"><div class="lv-marques"></div></figure>
    <figure class="lv-page"><img alt="" draggable="false"><div class="lv-marques"></div></figure>
   </div>
  </div>
  <button class="lv-tourne lv-g" type="button" tabindex="-1" aria-hidden="true">‹</button>
  <button class="lv-tourne lv-d" type="button" tabindex="-1" aria-hidden="true">›</button>
  <p class="lv-note" id="lv-lacune" hidden></p>
  <p class="lv-note lv-message" id="lv-message" hidden></p>
 </div>
 <div class="lv-voile" id="lv-voile" hidden></div>
 <footer class="lv-bas">
  <button class="lv-b" id="lv-prec" type="button" aria-label="Page précédente" title="Page précédente (←)">‹</button>
  <input id="lv-curseur" type="range" min="1" step="1" aria-label="Position dans le livre">
  <button class="lv-b" id="lv-suiv" type="button" aria-label="Page suivante" title="Page suivante (→)">›</button>
  <form class="lv-aller" id="lv-aller"><label for="lv-num">PAGE</label><input id="lv-num" type="text" autocomplete="off" spellcheck="false" enterkeyhint="go" aria-describedby="lv-aide"><button class="lv-b" type="submit">ALLER</button></form>
  <span class="lv-pos" id="lv-pos" aria-hidden="true"></span>
 </footer>
 <p class="sr-only" id="lv-annonce" aria-live="polite"></p>
 <p class="sr-only" id="lv-aide">Numéro imprimé sur la page : chiffres romains minuscules pour la préface, majuscules pour l’introduction.</p>
</div>`;

let livre = null, dlg = null, el = null, retour = null, chargement = null, texte = null;
let fermeParHistorique = false, minuteur = 0, attente = 0;
const etat = {page: 3, zoom: 1, mise: 'auto', theme: 'papier', double: false, signets: [], requete: '', resultats: [], actif: -1};
const cartes = new Map(), precharges = new Set();

function lis(cle, defaut) {
  try { const v = localStorage.getItem(cle); return v === null ? defaut : JSON.parse(v); } catch (e) { return defaut; }
}
function garde(cle, valeur) {
  try { localStorage.setItem(cle, JSON.stringify(valeur)); } catch (e) { /* stockage refusé : la lecture continue */ }
}
const der = (a) => a[a.length - 1];
const url = (n) => `${DOSSIER}${String(n).padStart(3, '0')}.webp`;
const folio = (n) => livre.folios[n - 1] || '';
const valide = (n) => Number.isInteger(n) && n >= 1 && n <= livre.pages;
const tiroir = () => matchMedia(TIROIR).matches;

function chapitre(n) {
  let c = null;
  for (const s of livre.sommaire) if (s.page <= n) c = s;
  return c;
}
const nomChapitre = (c) => (c ? (c.num ? `${c.num} · ${c.titre}` : c.titre) : livre.titre);
function nomPage(n) {
  const f = folio(n);
  return f ? `page ${f}` : `page non numérotée (${n} sur ${livre.pages})`;
}

/* ---------- pages visibles : à gauche les pages paires, à droite les impaires (la première est un recto) ---------- */
function vues() {
  const n = etat.page;
  if (!etat.double) return [n];
  return n % 2 === 0 ? [n, n < livre.pages ? n + 1 : 0] : [n - 1, n];
}
const visibles = () => vues().filter(Boolean);
const marges = () => (innerWidth >= 700 ? [60, 14] : [8, 8]);
function estDouble() {
  if (etat.mise !== 'auto') return etat.mise === 'double';
  const w = el.scene.clientWidth, h = el.scene.clientHeight, my = marges()[1];
  return w >= 820 && w >= h * 1.05 && (h - 2 * my) * livre.largeur / livre.hauteur >= PLANCHER;
}

function va(n, annoncer = true) {
  n = Math.max(1, Math.min(livre.pages, Math.round(n) || 1));
  const avant = visibles();
  etat.page = n;
  rend();
  garde(CLES.page, n);
  if (visibles().join() === avant.join()) return;
  el.scene.scrollTop = 0;
  if (annoncer) annonce(situation());
}
/* ce que l'on annonce aux lecteurs d'écran, feuillet manquant compris */
function situation() {
  const v = visibles(), l = livre.lacunes.find((x) => v.includes(x.page));
  return `${nomPage(v[0])}, ${nomChapitre(chapitre(der(v)))}${l ? `. ${l.texte}` : ''}`;
}
function tourne(sens) {
  const v = visibles(), n = sens > 0 ? der(v) + 1 : v[0] - 1;
  if (n >= 1 && n <= livre.pages) va(n);
}

function rend() {
  etat.double = estDouble();
  const v = vues(), vis = v.filter(Boolean);
  el.feuilles.classList.toggle('lv-double', etat.double);
  el.pages.forEach((fig, i) => {
    const n = v[i] || 0, img = fig.querySelector('img');
    fig.hidden = i >= v.length;
    fig.classList.toggle('lv-vide', !n);
    if (String(n) === fig.dataset.page) return;
    fig.dataset.page = n;
    if (!n) { img.removeAttribute('src'); img.alt = ''; return; }
    fig.classList.add('lv-attente');
    img.alt = nomPage(n).replace(/^p/, 'P');
    img.src = url(n);
  });
  cadre();
  const c = chapitre(der(vis)), fs = vis.map(folio).filter(Boolean);
  el.ou.textContent = nomChapitre(c) + (fs.length ? ` — p. ${fs.join('–')}` : '');
  el.curseur.value = etat.page;
  el.curseur.setAttribute('aria-valuetext', `${nomPage(etat.page)}, ${nomChapitre(chapitre(etat.page))}`);
  el.pos.textContent = `${vis.join('–')} / ${livre.pages}`;
  if (document.activeElement !== el.num) { el.num.value = fs[0] || ''; el.num.removeAttribute('aria-invalid'); }
  const lacune = livre.lacunes.find((l) => vis.includes(l.page));
  el.lacune.hidden = !lacune;
  if (lacune) el.lacune.textContent = lacune.texte;
  const debut = vis[0] <= 1, fin = der(vis) >= livre.pages;
  el.prec.disabled = el.tourneG.disabled = debut;
  el.suiv.disabled = el.tourneD.disabled = fin;
  el.signet.setAttribute('aria-pressed', String(vis.some((n) => etat.signets.includes(n))));
  for (const b of el.som.querySelectorAll('button')) {
    if (c && +b.dataset.page === c.page) {
      b.setAttribute('aria-current', 'true');
      if (!el.cote.hidden && !el.nav.hidden) b.scrollIntoView({block: 'nearest'});
    } else b.removeAttribute('aria-current');
  }
  marque();
  for (const k of [1, 2, 3, 4]) precharge(der(vis) + k);
  for (const k of [1, 2]) precharge(vis[0] - k);
}
function precharge(n) {
  if (n < 1 || n > livre.pages || precharges.has(n)) return;
  precharges.add(n);
  const i = new Image();
  i.decoding = 'async';
  i.src = url(n);
}

/* ---------- taille : la page entière tient dans la vue si elle reste lisible, sinon elle garde
   au moins PLANCHER pixels de large et la vue défile ; le zoom l'agrandit ensuite ---------- */
function cadre() {
  const s = el.scene, n = etat.double ? 2 : 1, r = livre.largeur / livre.hauteur, [mx, my] = marges();
  const large = (s.clientWidth - 2 * mx) / n, haut = (s.clientHeight - 2 * my) * r;
  const base = Math.max(60, Math.min(large, Math.max(haut, Math.min(large, PLANCHER))));
  etat.base = base;
  el.feuilles.style.setProperty('--lv-l', `${Math.floor(base * etat.zoom)}px`);
  el.feuilles.style.padding = `${my}px ${mx}px`;
  el.moins.disabled = etat.zoom <= 1;
  el.plus.disabled = !zoomPermis(ZOOMS.find((z) => z > etat.zoom));
  s.classList.toggle('lv-zoom', etat.zoom > 1);
}
const zoomPermis = (z) => !!z && (z <= 1.5 || etat.base * z <= livre.largeur * 1.6);
function zoome(z, x, y) {
  const s = el.scene;
  if (x === undefined) { x = s.clientWidth / 2; y = s.clientHeight / 2; }
  const fx = (s.scrollLeft + x) / s.scrollWidth, fy = (s.scrollTop + y) / s.scrollHeight;
  etat.zoom = z;
  cadre();
  s.scrollLeft = fx * s.scrollWidth - x;
  s.scrollTop = fy * s.scrollHeight - y;
}
function zoomPas(sens) {
  const z = sens > 0 ? ZOOMS.find((v) => v > etat.zoom) : [...ZOOMS].reverse().find((v) => v < etat.zoom);
  if (z && (sens < 0 || zoomPermis(z))) zoome(z);
}

/* ---------- recherche dans le texte reconnu : sans accents ni majuscules, à travers les coupures de lignes ---------- */
const SUBST = {'œ': 'oe', 'æ': 'ae', 'ß': 'ss', 'ſ': 's'};
function plie(c) {
  const b = c.toLowerCase();
  if (SUBST[b]) return SUBST[b];
  const d = b.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return /^[\p{L}\p{N}]+$/u.test(d) ? d : ' ';
}
/* plein : texte plié où l'on cherche ; brut : texte d'origine pour les extraits ; li/ci/bi : d'où vient chaque caractère plié */
function decoupe(lignes, carte) {
  let plein = '', brut = '';
  const li = [], ci = [], bi = [];
  lignes.forEach((ligne, i) => {
    const t = ligne[0], coupe = /\p{L}-$/u.test(t), fin = coupe ? t.length - 1 : t.length;
    for (let k = 0; k < fin; k++) {
      for (const ch of plie(t[k])) {
        if (ch === ' ' && (!plein || plein[plein.length - 1] === ' ')) continue;
        plein += ch;
        if (carte) { li.push(i); ci.push(k); bi.push(brut.length + k); }
      }
    }
    brut += t.slice(0, fin) + (coupe ? '' : ' ');
    if (!coupe && plein && plein[plein.length - 1] !== ' ') {
      plein += ' ';
      if (carte) { li.push(i); ci.push(fin); bi.push(brut.length - 1); }
    }
  });
  return {plein, brut, li, ci, bi};
}
function carte(n) {
  if (!cartes.has(n)) cartes.set(n, decoupe(texte[n - 1].lignes, true));
  return cartes.get(n);
}
function chargeTexte() {
  if (!chargement) {
    chargement = fetch(`${DOSSIER}texte.json`)
      .then((r) => { if (!r.ok) throw new Error(`texte.json ${r.status}`); return r.json(); })
      .then((pages) => { texte = pages.map((lignes) => ({lignes, plein: decoupe(lignes, false).plein})); });
    chargement.catch(() => { chargement = null; });
  }
  return chargement;
}
async function cherche(saisie) {
  const requete = decoupe([[saisie]], false).plein.trim();
  el.effacer.hidden = !saisie;
  if (requete.length < 2) { videRecherche(false); return; }
  if (!texte) {
    el.etatR.textContent = 'Déchiffrage du livre…';
    try { await chargeTexte(); } catch (e) {
      console.warn('Le livre : texte indisponible.', e);
      el.etatR.textContent = 'Le texte reste illisible pour l’instant. Réessayez.';
      return;
    }
    if (decoupe([[el.q.value]], false).plein.trim() !== requete) return;
  }
  etat.requete = requete; etat.actif = -1;
  const res = [];
  texte.forEach((p, i) => {
    for (let a = p.plein.indexOf(requete); a >= 0; a = p.plein.indexOf(requete, a + requete.length)) {
      res.push({page: i + 1, a, b: a + requete.length});
    }
  });
  etat.resultats = res;
  const pages = new Set(res.map((r) => r.page)).size;
  el.etatR.textContent = !res.length ? 'Aucune occurrence. Quelques mots abîmés peuvent échapper à la recherche.'
    : `${res.length} occurrence${res.length > 1 ? 's' : ''} sur ${pages} page${pages > 1 ? 's' : ''}`
      + (res.length > MAX_RESULTATS ? ` (les ${MAX_RESULTATS} premières ci-dessous)` : '') + '.';
  el.resultats.textContent = '';
  res.slice(0, MAX_RESULTATS).forEach((r, i) => {
    const li = document.createElement('li'), b = document.createElement('button'), tete = document.createElement('span');
    const c = carte(r.page), x = c.bi[r.a], y = c.bi[r.b - 1] + 1, m = document.createElement('mark');
    b.type = 'button';
    b.dataset.i = i;
    tete.className = 'lv-f';
    tete.textContent = `${folio(r.page) ? `p. ${folio(r.page)}` : `page ${r.page}`} · ${chapitre(r.page)?.num || chapitre(r.page)?.titre || ''}`;
    m.textContent = c.brut.slice(x, y);
    const avant = c.brut.slice(Math.max(0, x - 50), x), apres = c.brut.slice(y, y + 50);
    b.append(tete, document.createElement('br'), `${x > 50 ? '…' : ''}${avant}`, m, `${apres}${y + 50 < c.brut.length ? '…' : ''}`);
    li.append(b);
    el.resultats.append(li);
  });
  el.resultats.hidden = !res.length;
  el.nav.hidden = res.length > 0;
  marque();
}
function videRecherche(effacer = true) {
  if (effacer) el.q.value = '';
  el.effacer.hidden = !el.q.value;
  etat.requete = ''; etat.resultats = []; etat.actif = -1;
  el.etatR.textContent = '';
  el.resultats.textContent = '';
  el.resultats.hidden = true;
  el.nav.hidden = false;
  marque();
}
/* surligne les occurrences des pages visibles ; l'abscisse suit la place du caractère dans sa ligne */
function marque() {
  for (const fig of el.pages) {
    const zone = fig.querySelector('.lv-marques'), n = +fig.dataset.page;
    zone.textContent = '';
    if (!n || !etat.requete || fig.hidden) continue;
    etat.resultats.forEach((r, i) => {
      if (r.page !== n) return;
      const c = carte(n), parLigne = new Map();
      for (let k = r.a; k < r.b; k++) {
        const l = c.li[k], q = parLigne.get(l) || [Infinity, -1];
        parLigne.set(l, [Math.min(q[0], c.ci[k]), Math.max(q[1], c.ci[k])]);
      }
      for (const [l, [d, f]] of parLigne) {
        const [t, x, y, w, h] = texte[n - 1].lignes[l], m = document.createElement('mark');
        const x0 = x + w * d / t.length, x1 = x + w * Math.min(t.length, f + 1) / t.length;
        Object.assign(m.style, {left: `${x0 / 10}%`, top: `${(y - 2) / 10}%`, width: `${(x1 - x0) / 10}%`, height: `${(h + 4) / 10}%`});
        if (i === etat.actif) m.className = 'lv-actif';
        zone.append(m);
      }
    });
  }
}

/* ---------- signets et numéros imprimés ---------- */
function majSignets() {
  el.liste.textContent = '';
  el.nb.textContent = etat.signets.length ? `(${etat.signets.length})` : '';
  el.vide.hidden = etat.signets.length > 0;
  for (const n of etat.signets) {
    const li = document.createElement('li'), aller = document.createElement('button'), retire = document.createElement('button');
    const nom = folio(n) ? `p. ${folio(n)}` : `page ${n}`;
    aller.type = retire.type = 'button';
    aller.className = 'lv-lien';
    aller.textContent = `${nom} — ${nomChapitre(chapitre(n))}`;
    aller.addEventListener('click', () => { va(n); if (tiroir()) cote(false); });
    retire.className = 'lv-retire';
    retire.textContent = '✕';
    retire.setAttribute('aria-label', `Retirer le signet de la ${nom.replace('p.', 'page')}`);
    retire.addEventListener('click', () => { etat.signets = etat.signets.filter((s) => s !== n); garde(CLES.signets, etat.signets); majSignets(); rend(); });
    li.append(aller, retire);
    el.liste.append(li);
  }
}
function basculeSignet() {
  const vis = visibles(), deja = vis.filter((n) => etat.signets.includes(n));
  etat.signets = deja.length ? etat.signets.filter((n) => !deja.includes(n)) : [...etat.signets, vis[0]].sort((a, b) => a - b);
  garde(CLES.signets, etat.signets);
  majSignets();
  rend();
  annonce(deja.length ? 'Signet retiré.' : 'Signet posé.');
}
function trouve(saisie) {
  const s = saisie.trim().replace(/^p(age|\.)?\s*/i, '');
  if (/^\d+$/.test(s)) {
    const f = String(+s), lacune = livre.lacunes.find((l) => (l.folios || []).includes(f));
    if (lacune) return lacune.page;
    return livre.folios.indexOf(f) + 1;
  }
  if (/^[ivxlc]+$/i.test(s)) {
    for (const f of s === s.toLowerCase() ? [s, s.toUpperCase()] : [s.toUpperCase(), s.toLowerCase()]) {
      const i = livre.folios.indexOf(f);
      if (i >= 0) return i + 1;
    }
  }
  return 0;
}

/* ---------- interface ---------- */
function annonce(t) { el.annonce.textContent = t; }
function message(t) {
  el.message.textContent = t;
  el.message.hidden = false;
  clearTimeout(minuteur);
  minuteur = setTimeout(() => { el.message.hidden = true; }, 3500);
  annonce(t);
}
function cote(ouvert) {
  el.cote.hidden = !ouvert;
  el.coteB.setAttribute('aria-expanded', String(ouvert));
  el.voile.hidden = !(ouvert && tiroir());
}
function theme(t) {
  etat.theme = THEMES.includes(t) ? t : 'papier';
  for (const x of THEMES) dlg.classList.toggle(`lv--${x}`, x === etat.theme);
  el.theme.textContent = NOMS_THEMES[etat.theme];
  el.theme.setAttribute('aria-label', `Fond de page : ${etat.theme}. Changer`);
  el.theme.title = 'Changer le fond de page';
}
function majMise() {
  el.mise.textContent = etat.double ? '1 PAGE' : '2 PAGES';
  el.mise.title = etat.double ? 'Afficher une seule page' : 'Afficher deux pages en regard';
}
function majPlein() {
  el.plein.textContent = document.fullscreenElement ? 'QUITTER LE PLEIN ÉCRAN' : 'PLEIN ÉCRAN';
}
function style() {
  if (document.querySelector(`link[href="${STYLE}"]`)) return Promise.resolve();
  return new Promise((ok, ko) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = STYLE;
    l.onload = ok;
    l.onerror = () => { l.remove(); ko(new Error('livre.css')); };
    document.head.append(l);
  });
}

function construit() {
  dlg = document.createElement('dialog');
  dlg.className = 'lv';
  dlg.id = 'dd-livre';
  dlg.setAttribute('aria-labelledby', 'lv-titre');
  dlg.innerHTML = GABARIT;
  document.body.append(dlg);
  const $ = (s) => dlg.querySelector(s);
  el = {
    cadre: $('.lv-cadre'), coteB: $('#lv-cote-b'), ou: $('#lv-ou'), signet: $('#lv-signet'), moins: $('#lv-moins'), plus: $('#lv-plus'),
    mise: $('#lv-mise'), theme: $('#lv-theme'), plein: $('#lv-plein'), fermer: $('#lv-fermer'), cote: $('#lv-cote'),
    chercher: $('#lv-chercher'), q: $('#lv-q'), effacer: $('#lv-effacer'), etatR: $('#lv-etat'), resultats: $('#lv-resultats'),
    nav: $('#lv-nav'), som: $('#lv-som'), nb: $('#lv-nb'), liste: $('#lv-liste'), vide: $('#lv-vide'), scene: $('#lv-scene'),
    feuilles: $('#lv-feuilles'), pages: [...dlg.querySelectorAll('.lv-page')], tourneG: $('.lv-g'), tourneD: $('.lv-d'),
    lacune: $('#lv-lacune'), message: $('#lv-message'), voile: $('#lv-voile'), prec: $('#lv-prec'), suiv: $('#lv-suiv'),
    curseur: $('#lv-curseur'), aller: $('#lv-aller'), num: $('#lv-num'), pos: $('#lv-pos'), annonce: $('#lv-annonce')
  };
  $('#lv-titre').textContent = livre.titre;
  $('#lv-colophon').textContent = `${livre.auteur}, ${livre.titre}. ${livre.sousTitre}. ${livre.edition}. ${livre.provenance}`;
  el.feuilles.style.setProperty('--lv-ratio', `${livre.largeur} / ${livre.hauteur}`);
  el.curseur.max = livre.pages;
  for (const s of livre.sommaire) {
    const li = document.createElement('li'), b = document.createElement('button');
    const num = document.createElement('span'), titre = document.createElement('span'), f = document.createElement('span');
    b.type = 'button';
    b.dataset.page = s.page;
    num.className = 'lv-n';
    num.textContent = s.num;
    titre.textContent = s.titre;
    f.className = 'lv-f';
    f.textContent = folio(s.page);
    b.append(num, titre, f);
    b.addEventListener('click', () => { va(s.page); if (tiroir()) cote(false); });
    li.append(b);
    el.som.append(li);
  }
  for (const fig of el.pages) {
    const img = fig.querySelector('img');
    img.addEventListener('load', () => fig.classList.remove('lv-attente'));
    img.addEventListener('error', () => {
      fig.classList.remove('lv-attente');
      if (img.getAttribute('src')) message('Cette page refuse de s’ouvrir. Réessayez plus tard.');
    });
  }

  el.coteB.addEventListener('click', () => cote(el.cote.hidden));
  el.voile.addEventListener('click', () => cote(false));
  el.signet.addEventListener('click', basculeSignet);
  el.moins.addEventListener('click', () => zoomPas(-1));
  el.plus.addEventListener('click', () => zoomPas(1));
  el.mise.addEventListener('click', () => { etat.mise = etat.double ? 'simple' : 'double'; etat.zoom = 1; rend(); majMise(); });
  el.theme.addEventListener('click', () => { theme(THEMES[(THEMES.indexOf(etat.theme) + 1) % THEMES.length]); garde(CLES.theme, etat.theme); });
  el.plein.hidden = !(document.fullscreenEnabled && el.cadre.requestFullscreen);
  el.plein.addEventListener('click', () => {
    const p = document.fullscreenElement ? document.exitFullscreen() : el.cadre.requestFullscreen();
    p.catch((e) => console.warn('Le livre : plein écran refusé.', e));
  });
  document.addEventListener('fullscreenchange', majPlein);
  el.fermer.addEventListener('click', () => dlg.close());
  el.prec.addEventListener('click', () => tourne(-1));
  el.suiv.addEventListener('click', () => tourne(1));
  el.tourneG.addEventListener('click', () => tourne(-1));
  el.tourneD.addEventListener('click', () => tourne(1));
  el.curseur.addEventListener('input', () => {
    const n = +el.curseur.value;
    el.ou.textContent = `${nomChapitre(chapitre(n))}${folio(n) ? ` — p. ${folio(n)}` : ''}`;
  });
  el.curseur.addEventListener('change', () => va(+el.curseur.value));
  el.aller.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = trouve(el.num.value);
    if (!n) { el.num.setAttribute('aria-invalid', 'true'); message('Ce numéro de page n’existe pas dans ce livre.'); return; }
    el.num.blur();
    va(n);
  });
  el.chercher.addEventListener('submit', (e) => { e.preventDefault(); clearTimeout(attente); cherche(el.q.value); });
  el.q.addEventListener('input', () => {
    clearTimeout(attente);
    if (!el.q.value.trim()) { videRecherche(false); return; }
    el.effacer.hidden = false;
    attente = setTimeout(() => { if (el.q.value.trim().length >= 3) cherche(el.q.value); }, 350);
  });
  el.effacer.addEventListener('click', () => { videRecherche(); el.q.focus(); });
  el.resultats.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    etat.actif = +b.dataset.i;
    for (const x of el.resultats.querySelectorAll('[aria-current]')) x.removeAttribute('aria-current');
    b.setAttribute('aria-current', 'true');
    if (tiroir()) cote(false);
    va(etat.resultats[etat.actif].page);
    marque();
    el.scene.querySelector('mark.lv-actif')?.scrollIntoView({block: 'center', inline: 'center'});
  });

  dlg.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input, textarea, select')) return;
    const deborde = el.scene.scrollWidth > el.scene.clientWidth + 1;
    if (e.key === 'ArrowLeft' && !deborde || e.key === 'PageUp') tourne(-1);
    else if (e.key === 'ArrowRight' && !deborde || e.key === 'PageDown') tourne(1);
    else if (e.key === 'Home') va(1);
    else if (e.key === 'End') va(livre.pages);
    else if (e.key === '+' || e.key === '=') zoomPas(1);
    else if (e.key === '-' || e.key === '−') zoomPas(-1);
    else return;
    e.preventDefault();
  });
  dlg.addEventListener('cancel', (e) => {
    if (tiroir() && !el.cote.hidden) { e.preventDefault(); cote(false); el.coteB.focus(); }
  });
  dlg.addEventListener('close', () => {
    clearTimeout(attente);
    if (document.fullscreenElement === el.cadre) document.exitFullscreen().catch(() => {});
    if (!fermeParHistorique && history.state && history.state.lcdmLivre) history.back();
    fermeParHistorique = false;
    if (retour && retour.isConnected) retour.focus({preventScroll: true});
  });
  /* le retour du téléphone referme le livre au lieu de quitter les égouts */
  window.addEventListener('popstate', () => {
    if (dlg.open && !(history.state && history.state.lcdmLivre)) { fermeParHistorique = true; dlg.close(); }
  });

  el.scene.addEventListener('dblclick', (e) => {
    const r = el.scene.getBoundingClientRect(), z = etat.zoom > 1 ? 1 : (zoomPermis(2) ? 2 : 1.5);
    zoome(z, e.clientX - r.left, e.clientY - r.top);
  });
  let glisse = null, toucher = null;
  el.scene.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || etat.zoom === 1) return;
    glisse = {x: e.clientX, y: e.clientY, l: el.scene.scrollLeft, t: el.scene.scrollTop};
    el.scene.setPointerCapture(e.pointerId);
    el.scene.classList.add('lv-glisse');
  });
  el.scene.addEventListener('pointermove', (e) => {
    if (!glisse) return;
    el.scene.scrollLeft = glisse.l - (e.clientX - glisse.x);
    el.scene.scrollTop = glisse.t - (e.clientY - glisse.y);
  });
  const lache = () => { glisse = null; el.scene.classList.remove('lv-glisse'); };
  el.scene.addEventListener('pointerup', lache);
  el.scene.addEventListener('pointercancel', lache);
  el.scene.addEventListener('touchstart', (e) => {
    toucher = e.touches.length === 1 ? {x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now()} : null;
  }, {passive: true});
  /* un glissement horizontal qui bute sur un bord déclencherait le « retour » du navigateur */
  el.scene.addEventListener('touchmove', (e) => {
    if (!toucher || e.touches.length !== 1 || !e.cancelable) return;
    if (window.visualViewport && visualViewport.scale > 1.05) return;
    const dx = e.touches[0].clientX - toucher.x, dy = e.touches[0].clientY - toucher.y, s = el.scene;
    if (Math.abs(dx) <= Math.abs(dy)) return;
    if (dx > 0 ? s.scrollLeft <= 0 : s.scrollLeft + s.clientWidth >= s.scrollWidth - 1) e.preventDefault();
  }, {passive: false});
  el.scene.addEventListener('touchend', (e) => {
    const d = toucher, p = e.changedTouches[0];
    toucher = null;
    if (!d || !p || el.scene.scrollWidth > el.scene.clientWidth + 2) return;
    if (window.visualViewport && visualViewport.scale > 1.05) return;
    const dx = p.clientX - d.x, dy = p.clientY - d.y;
    if (Date.now() - d.t < 700 && Math.abs(dx) > 60 && Math.abs(dy) < Math.abs(dx) * .6) tourne(dx < 0 ? 1 : -1);
  }, {passive: true});

  new ResizeObserver(() => {
    if (!dlg.open) return;
    if (estDouble() !== etat.double) { rend(); majMise(); } else cadre();
  }).observe(el.scene);
  matchMedia(TIROIR).addEventListener('change', () => { if (dlg.open) cote(!tiroir()); });
}

/* ouvre le livre à la dernière page lue ; retour reçoit le focus à la fermeture */
export async function ouvre(options = {}) {
  if (!livre) {
    const [donnees] = await Promise.all([
      fetch(`${DOSSIER}livre.json`).then((r) => { if (!r.ok) throw new Error(`livre.json ${r.status}`); return r.json(); }),
      style()
    ]);
    livre = donnees;
    construit();
  }
  if (dlg.open) return;
  retour = options.retour || null;
  const page = lis(CLES.page, 3), signets = lis(CLES.signets, []);
  etat.page = valide(page) ? page : 3;
  etat.signets = Array.isArray(signets) ? [...new Set(signets.filter(valide))].sort((a, b) => a - b) : [];
  etat.zoom = 1;
  etat.mise = 'auto';
  theme(lis(CLES.theme, 'papier'));
  majSignets();
  majPlein();
  dlg.showModal();
  cote(!tiroir());
  history.pushState({lcdmLivre: 1}, '');
  rend();
  majMise();
  el.scene.focus({preventScroll: true});
  annonce(situation());
}
export function ouvert() { return !!(dlg && dlg.open); }
export function ferme() { if (ouvert()) dlg.close(); }
