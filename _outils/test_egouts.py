"""Verrou du Mode Putride ; parcours navigateur si EGOUTS_BASE_URL est défini."""
import os
import json
import re
import unittest
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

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


class TroisD(unittest.TestCase):
    def test_le_paquet_three_exporte_chaque_nom_de_la_scene(self):
        scene = (ROOT / 'dedale-3d.js').read_text(encoding='utf-8')
        paquet = (ROOT / 'egouts' / 'vendor' / 'three.dedale.min.js').read_text(encoding='utf-8')
        liste = paquet.rsplit('export{', 1)[1].split('}', 1)[0]
        exportes = {nom.split(' as ')[-1].strip() for nom in liste.split(',')}
        utilises = set(re.findall(r'\bTHREE\.([A-Za-z_$][\w$]*)', scene))
        self.assertEqual(utilises - exportes, set(), 'Relancer npm run vendor dans _outils/dedale-assets')


class Liseuse(unittest.TestCase):
    def test_images_folios_texte_et_sommaire_concordent(self):
        dossier = ROOT / 'egouts' / 'normandie-romanesque'
        livre = json.loads((dossier / 'livre.json').read_text(encoding='utf-8'))
        texte = json.loads((dossier / 'texte.json').read_text(encoding='utf-8'))
        pages = livre['pages']
        self.assertEqual(sorted(p.name for p in dossier.glob('*.webp')),
                         [f'{n:03d}.webp' for n in range(1, pages + 1)])
        self.assertEqual((len(livre['folios']), len(texte)), (pages, pages))
        debuts = [chapitre['page'] for chapitre in livre['sommaire']]
        self.assertEqual(debuts, sorted(set(debuts)))
        self.assertTrue(1 <= debuts[0] and debuts[-1] <= pages)
        arabes = [int(folio) for folio in livre['folios'] if folio.isdigit()]
        self.assertEqual(arabes, sorted(set(arabes)))
        manquants = {str(n) for n in range(arabes[0], arabes[-1] + 1)} - set(livre['folios'])
        self.assertEqual(manquants, {folio for lacune in livre['lacunes'] for folio in lacune['folios']})
        for lacune in livre['lacunes']:
            self.assertEqual(int(livre['folios'][lacune['page'] - 1]), int(lacune['folios'][-1]) + 1)


@unittest.skipUnless(os.environ.get("EGOUTS_BASE_URL"), "Serveur de prévisualisation requis")
class Parcours(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from playwright.sync_api import sync_playwright
        cls.playwright = sync_playwright().start()
        cls.addClassCleanup(cls.playwright.stop)
        cls.browser = cls.playwright.chromium.launch(channel=os.environ.get("LCDM_BROWSER", "msedge"))
        cls.addClassCleanup(cls.browser.close)
        cls.base = os.environ["EGOUTS_BASE_URL"].rstrip("/")
        if cls.base == "local":
            class Apercu(SimpleHTTPRequestHandler):
                def log_message(self, format, *args):
                    # Ne pas consigner les URL des parcours.
                    pass

                def copyfile(self, source, outputfile):
                    try:
                        super().copyfile(source, outputfile)
                    except (ConnectionAbortedError, ConnectionResetError, BrokenPipeError):
                        # Edge annule les téléchargements en cours quand le test ferme la page.
                        self.close_connection = True

            serveur = ThreadingHTTPServer(("127.0.0.1", 0), partial(Apercu, directory=ROOT))
            cls.addClassCleanup(serveur.server_close)
            Thread(target=serveur.serve_forever, daemon=True).start()
            cls.addClassCleanup(serveur.shutdown)
            cls.base = f"http://127.0.0.1:{serveur.server_port}"

    def etat(self, page, lieu, niveau, cave="", detour=""):
        page.wait_for_function(
            """([lieu, niveau, cave, detour]) =>
              document.body.dataset.renderer === 'webgl' &&
              document.body.dataset.lieu === lieu &&
              document.body.dataset.niveau === niveau &&
              (document.body.dataset.cave || '') === cave &&
              (document.body.dataset.detour || '') === detour &&
              !document.body.classList.contains('dd-occupe')""",
            arg=[lieu, str(niveau), cave, detour],
        )

    def pas(self, page, direction, clavier=False):
        if clavier:
            page.keyboard.press("ArrowLeft" if direction == "g" else "ArrowRight")
        else:
            page.locator("#dd-" + direction).click()

    def test_reseau_et_retour_sans_perdre_le_chemin(self):
        for width, height in ((1440, 900), (390, 844), (320, 740), (844, 390)):
            with self.subTest(width=width, height=height):
                context = self.browser.new_context(
                    viewport={"width": width, "height": height}, reduced_motion="reduce"
                )
                try:
                    page = context.new_page()
                    erreurs = []
                    page.on("pageerror", lambda error: erreurs.append(str(error)))
                    cible = "/mode-putride/merch/"
                    page.goto(self.base + cible)
                    page.wait_for_url(self.base + "/egouts/")
                    self.etat(page, "carrefour", 0)
                    for niveau, direction in enumerate(("g", "d"), 1):
                        self.pas(page, direction)
                        self.etat(page, "carrefour", niveau)
                    self.pas(page, "g")
                    self.etat(page, "caves", 2, "galerie")
                    for direction, salles in (
                        ("g", ("rigoles", "citerne", "escalier", "galerie")),
                        ("d", ("escalier", "citerne", "rigoles", "galerie")),
                    ):
                        for salle in salles:
                            self.pas(page, direction, clavier=True)
                            self.etat(page, "caves", 2, salle)
                            self.assertIsNone(page.evaluate("localStorage.getItem('lcdm-egouts')"))
                            self.assertEqual(page.evaluate("sessionStorage.getItem('lcdm-vers')"), cible)
                    for prefixe, salle in (
                        ("", "galerie"), ("g", "rigoles"), ("gg", "citerne"), ("ggg", "escalier")
                    ):
                        for direction in prefixe:
                            self.pas(page, direction)
                        self.etat(page, "caves", 2, salle)
                        self.assertEqual(page.locator("#dd-k").count(), 0)
                        self.assertLessEqual(page.locator("h1").bounding_box()["width"], 1)
                        self.assertEqual(page.locator(".dd-pas span").count(), 0)
                        self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
                        self.assertLess(page.locator("#dd-g").bounding_box()["x"],
                                        page.locator("#dd-d").bounding_box()["x"])
                        bas = page.locator(".dd-bas").bounding_box()
                        for passage in page.locator(".dd-pas:visible").all():
                            box = passage.bounding_box()
                            self.assertGreaterEqual(box["y"], 0)
                            self.assertLessEqual(box["y"] + box["height"], bas["y"],
                                                 (salle, passage.get_attribute("id"), box, bas))
                        page.locator("#dd-retour").click()
                        self.etat(page, "carrefour", 2)
                        if salle != "escalier":
                            self.pas(page, "g")
                            self.etat(page, "caves", 2, "galerie")
                    self.pas(page, "d")
                    self.etat(page, "carrefour", 3)
                    self.pas(page, "g")
                    self.etat(page, "bouche", 4)
                    self.assertEqual(page.evaluate("localStorage.getItem('lcdm-egouts')"), "1")
                    self.assertEqual(page.locator("#dd-bouche").get_attribute("href"), cible)
                    self.assertEqual(erreurs, [])
                finally:
                    context.close()

    def test_autres_embranchements_et_rechargement(self):
        context = self.browser.new_context(reduced_motion="reduce")
        try:
            page = context.new_page()
            page.goto(self.base + "/egouts/")
            self.etat(page, "carrefour", 0)
            self.pas(page, "d")
            self.etat(page, "porte", 0)
            self.assertTrue(page.locator("#dd-mdp").is_visible())
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 0)
            self.pas(page, "g")
            self.etat(page, "carrefour", 1)
            self.pas(page, "g")
            self.etat(page, "detour", 1, detour="baptistere")
            self.assertTrue(page.locator("#dd-ver").is_visible())
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 1)
            self.pas(page, "d")
            self.etat(page, "carrefour", 2)
            self.pas(page, "g")
            self.etat(page, "caves", 2, "galerie")
            self.pas(page, "g")
            self.etat(page, "caves", 2, "rigoles")
            page.locator("#dd-annexe").click()
            self.etat(page, "detour", 2, "rigoles", "remise")
            page.locator("#dd-relique").click()
            self.assertIn("Éphébus", page.locator("#dd-trace-texte").inner_text())
            self.pas(page, "g", clavier=True)
            self.etat(page, "detour", 2, "rigoles", "remise")
            page.locator("#dd-trace-fermer").click()
            page.locator("#dd-retour").click()
            self.etat(page, "caves", 2, "rigoles")
            self.pas(page, "d")
            self.pas(page, "d")
            self.etat(page, "caves", 2, "escalier")
            page.locator("#dd-annexe").click()
            self.etat(page, "detour", 2, "escalier", "kitz")
            page.locator("#dd-relique").click()
            self.assertIn("Kitz-Latouch", page.locator("#dd-trace-titre").inner_text())
            page.locator("#dd-trace-fermer").click()
            page.locator("#dd-retour").click()
            self.etat(page, "caves", 2, "escalier")
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 2)
            self.pas(page, "d")
            self.etat(page, "carrefour", 3)
            self.pas(page, "d")
            self.etat(page, "detour", 3, detour="collecteur")
            page.locator("#dd-relique").click()
            self.assertIn("Charon", page.locator("#dd-trace-texte").inner_text())
            self.assertEqual(page.locator("#dd-media iframe").count(), 0)
            page.route("https://www.youtube-nocookie.com/**", lambda r: r.fulfill(body="<p>Clip</p>"))
            page.locator("#dd-ecouter").click()
            self.assertIn("A_SfjREwRWI", page.locator("#dd-media iframe").get_attribute("src"))
            page.keyboard.press("Escape")
            page.locator("#dd-media iframe").wait_for(state="detached")
            self.assertEqual(page.locator("#dd-media iframe").count(), 0)
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 3)
            self.assertIsNone(page.evaluate("localStorage.getItem('lcdm-egouts')"))
            page.reload()
            self.etat(page, "carrefour", 0)
            for direction in ("g", "d", "g"):
                self.pas(page, direction)
            self.etat(page, "caves", 2, "galerie")
            page.reload()
            self.etat(page, "carrefour", 0)
            self.assertIsNone(page.evaluate("localStorage.getItem('lcdm-egouts')"))
        finally:
            context.close()

    def test_ver_du_baptistere_contexte_et_consentement(self):
        context = self.browser.new_context(reduced_motion="reduce")
        # Même origine HTTPS fictive pour la page et le service, sans relâcher la CSP de l'aperçu.
        origine = "https://egouts.test"
        endpoint = origine + "/chat"
        envois = []

        def apercu(route):
            chemin = route.request.url.removeprefix(origine)
            route.fulfill(response=route.fetch(url=self.base + chemin))

        context.route(origine + "/**", apercu)
        context.route("**/ver-ia.json*", lambda route: route.fulfill(
            content_type="application/json", body=json.dumps({"url": endpoint})))

        def service(route):
            self.assertEqual(route.request.method, "POST")
            envois.append(route.request.post_data_json)
            route.fulfill(content_type="application/json", body=json.dumps({
                "text": "Je circule sous les margelles.", "sources": [],
                "suites": ["Qui est la Gargouille ?"], "truncated": False,
            }))

        context.route(endpoint, service)
        try:
            page = context.new_page()
            erreurs = []
            page.on("pageerror", lambda error: erreurs.append(str(error)))
            page.goto(origine + "/egouts/")
            self.etat(page, "carrefour", 0)
            self.assertFalse(page.locator("#dd-ver").is_visible())
            self.pas(page, "g")
            self.pas(page, "g")
            self.etat(page, "detour", 1, detour="baptistere")
            page.locator("#dd-ver").click()
            self.assertIn("raccourcis", page.locator(".cn-log").inner_text())
            page.locator("#cn-q").fill("Un indice pour le dédale ?")
            page.keyboard.press("ArrowLeft")
            self.etat(page, "detour", 1, detour="baptistere")
            page.locator(".cn-f button[type=submit]").click()
            page.wait_for_function("document.querySelector('.cn-log').textContent.includes('pierre sèche')")
            self.assertEqual(envois, [])
            for width, height in ((390, 844), (844, 390)):
                page.set_viewport_size({"width": width, "height": height})
                panneau = page.locator("#cn-oracle").bounding_box()
                envoyer = page.locator(".cn-f button[type=submit]").bounding_box()
                self.assertGreaterEqual(envoyer["y"], panneau["y"])
                self.assertLessEqual(envoyer["y"] + envoyer["height"], panneau["y"] + panneau["height"])
                self.assertLessEqual(envoyer["y"] + envoyer["height"], height)
            page.get_by_role("button", name="ACTIVER L’IA").click()
            page.locator("#cn-q").fill("Comment circules-tu sous Rouen ?")
            page.locator(".cn-f button[type=submit]").click()
            page.wait_for_function("document.querySelector('.cn-log').textContent.includes('Je circule sous les margelles.')")
            self.assertEqual(len(envois), 1)
            self.assertEqual(envois[0]["scene"], "baptistere")
            self.assertEqual(envois[0]["page"], "/mode-putride/bestiaire/ver/")
            self.assertNotIn("persona", envois[0])
            self.assertEqual(envois[0]["messages"], [{"role": "user", "content": "Comment circules-tu sous Rouen ?"}])
            self.assertTrue(envois[0]["consent"])
            self.assertIsNone(page.evaluate("localStorage.getItem('lcdm-egouts')"))
            page.locator(".cn-x").click()
            page.locator("#dd-retour").click()
            self.etat(page, "carrefour", 1)
            self.assertFalse(page.locator("#dd-ver").is_visible())
            self.assertFalse(page.locator("#cn-oracle").is_visible())
            self.assertEqual(erreurs, [])
        finally:
            context.close()

    def test_perspective_interactive_et_repli_sans_webgl(self):
        context = self.browser.new_context(viewport={"width": 1440, "height": 900})
        try:
            page = context.new_page()
            page.goto(self.base + "/egouts/")
            self.etat(page, "carrefour", 0)
            page.mouse.move(20, 450)
            page.wait_for_timeout(900)
            avant = page.locator("#dd-g").bounding_box()["x"]
            page.mouse.move(1420, 450)
            page.wait_for_timeout(900)
            apres = page.locator("#dd-g").bounding_box()["x"]
            self.assertGreater(abs(apres - avant), 2)
            self.pas(page, "g")
            self.etat(page, "carrefour", 1)
            page.evaluate("""() => {
              window.testContexte = document.querySelector('#dd-world').getContext('webgl2')
                .getExtension('WEBGL_lose_context');
              window.testContexte.loseContext();
            }""")
            page.wait_for_function("document.body.dataset.renderer === 'canvas'")
            self.assertEqual(page.locator("body").get_attribute("data-niveau"), "1")
            self.pas(page, "g")
            page.wait_for_function("document.body.dataset.detour === 'baptistere' && !document.body.classList.contains('dd-occupe')")
            page.evaluate("window.testContexte.restoreContext()")
            self.etat(page, "detour", 1, detour="baptistere")
            page.locator("#dd-ver").click()
            self.assertTrue(page.locator("#cn-oracle").is_visible())
        finally:
            context.close()

        context = self.browser.new_context(reduced_motion="reduce")
        context.add_init_script("""{
          const getContext = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function(type, ...args) {
            return type === 'webgl2' ? null : getContext.call(this, type, ...args);
          };
        }""")
        try:
            page = context.new_page()
            page.goto(self.base + "/egouts/")
            page.wait_for_function("document.body.dataset.renderer === 'canvas'")
            self.assertIn("Affichage simplifié", page.locator("#dd-render-info").inner_text())
            for niveau, direction in enumerate(("g", "d", "d", "g"), 1):
                self.pas(page, direction)
                page.wait_for_function(
                    "(n) => document.body.dataset.niveau === n && !document.body.classList.contains('dd-occupe')",
                    arg=str(niveau),
                )
            self.assertEqual(page.evaluate("localStorage.getItem('lcdm-egouts')"), "1")
        finally:
            context.close()

    def test_liseuse_du_livre_de_bosquet(self):
        visibles = """() => [...document.querySelectorAll('#lv-feuilles figure:not([hidden]) img')]
          .map(image => image.getAttribute('src').split('/').pop())"""
        charge = """() => [...document.querySelectorAll('#lv-feuilles figure:not([hidden]) img')]
          .every(image => image.complete && image.naturalWidth === 1300)"""

        def glisse(cdp, depart, arrivee):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": depart, "y": 420}]})
            for k in range(1, 7):
                x = depart + (arrivee - depart) * k / 6
                cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": 420 + k}]})
            cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})

        for width, height, tactile in ((1440, 900, False), (390, 844, True)):
            with self.subTest(width=width, height=height):
                context = self.browser.new_context(viewport={"width": width, "height": height},
                                                   is_mobile=tactile, has_touch=tactile, reduced_motion="reduce")
                try:
                    page = context.new_page()
                    erreurs = []
                    page.on("pageerror", lambda error: erreurs.append(str(error)))
                    page.goto(self.base + "/egouts/")
                    self.etat(page, "carrefour", 0)
                    self.pas(page, "g")
                    self.etat(page, "carrefour", 1)
                    relique = page.locator("#dd-relique")
                    self.assertEqual(relique.get_attribute("aria-label"),
                                     "Lire : La Normandie romanesque et merveilleuse")
                    relique.click()
                    page.wait_for_function("document.querySelector('#dd-livre') && document.querySelector('#dd-livre').open")
                    self.assertEqual(page.locator("#lv-som button").count(), 31)
                    self.assertEqual(page.locator("#lv-cote").is_visible(), not tactile)
                    if tactile:
                        page.locator("#lv-cote-b").click()
                        self.assertTrue(page.locator("#lv-voile").is_visible())
                        page.keyboard.press("Escape")
                        self.assertFalse(page.locator("#lv-cote").is_visible())
                        self.assertTrue(page.evaluate("document.querySelector('#dd-livre').open"))
                        page.locator("#lv-cote-b").click()
                    page.locator("#lv-som button").nth(7).click()
                    page.wait_for_function(charge)
                    self.assertEqual(page.evaluate(visibles), ["088.webp", "089.webp"] if not tactile else ["088.webp"])
                    self.assertIn("Chasses fantastiques", page.locator("#lv-ou").inner_text())
                    if tactile:
                        self.assertFalse(page.locator("#lv-cote").is_visible())
                        cdp = context.new_cdp_session(page)
                        glisse(cdp, 312, 78)
                        page.wait_for_function(charge)
                        self.assertEqual(page.evaluate(visibles), ["089.webp"])
                        glisse(cdp, 78, 312)
                        page.wait_for_function(charge)
                        self.assertEqual(page.evaluate(visibles), ["088.webp"])
                        self.assertTrue(page.evaluate("document.querySelector('#dd-livre').open"))
                    else:
                        page.keyboard.press("ArrowRight")
                        page.wait_for_function(charge)
                        self.assertEqual(page.evaluate(visibles), ["090.webp", "091.webp"])
                    page.locator("#lv-num").fill("367")
                    page.locator("#lv-num").press("Enter")
                    page.wait_for_function(charge)
                    self.assertIn("395.webp", page.evaluate(visibles))
                    self.assertEqual(page.locator("#lv-lacune").inner_text(), "Un feuillet manque : pages 367 et 368.")
                    self.assertFalse(page.locator("#lv-message").is_visible())
                    if tactile:
                        page.locator("#lv-cote-b").click()
                    page.locator("#lv-q").fill("loup-garou")
                    page.locator("#lv-q").press("Enter")
                    page.locator("#lv-etat").filter(has_text="occurrence").wait_for()
                    page.locator("#lv-resultats button").first.click()
                    page.wait_for_function(charge)
                    self.assertGreater(page.locator(".lv-marques mark").count(), 0)
                    page.locator("#lv-signet").click()
                    signets = json.loads(page.evaluate("localStorage.getItem('lcdm-livre-signets')"))
                    self.assertEqual(len(signets), 1)
                    self.assertIn(f"{signets[0]:03d}.webp", page.evaluate(visibles))
                    if tactile:
                        page.evaluate("history.back()")
                    else:
                        page.keyboard.press("Escape")
                    page.wait_for_function("!document.querySelector('#dd-livre').open && history.state === null")
                    if not tactile:
                        self.assertEqual(page.evaluate("document.activeElement.id"), "dd-relique")
                    self.pas(page, "d", clavier=not tactile)
                    self.etat(page, "carrefour", 2)
                    self.assertEqual(erreurs, [])
                finally:
                    context.close()


if __name__ == '__main__':
    unittest.main()
