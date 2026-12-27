"""Contrôle les tables de docs/lore-graph/ : chaque citation « … » et chaque nom d'entité
doit figurer près de la ligne source indiquée.

Usage : python -X utf8 _outils\\verif_lore.py [fichier.md ...]
        python -X utf8 _outils\\verif_lore.py --self-test
"""
import pathlib
import re
import sys
import unicodedata

RACINE = pathlib.Path(__file__).resolve().parent.parent
SOURCE = re.compile(r"([\w./\-]+\.(?:html|js|yml|md|json|css|xml)):(\d+)(?:-(\d+))?")
MARGE = 3


def norm(s, attrs=False):
    s = unicodedata.normalize("NFKC", s).replace("’", "'").replace("‘", "'")
    # Le texte d'un attribut (meta, aria-label, alt) compte aussi comme source.
    s = re.sub(r"<[^>]+>", (lambda m: " ".join(re.findall(r'"([^"]*)"', m.group(0)))) if attrs else "", s)
    s = re.sub(r"&[a-z]+;|&#\d+;", " ", s).replace("\\'", "'").replace('\\"', '"')
    return re.sub(r"[\W_]+", "", s).lower()


_cache = {}


def zone(chemin, debut, fin):
    if chemin not in _cache:
        p = RACINE / chemin
        _cache[chemin] = p.read_text(encoding="utf-8", errors="replace").splitlines() if p.is_file() else None
    lignes = _cache[chemin]
    if lignes is None:
        return None
    return " ".join(lignes[max(0, debut - 1 - MARGE): fin + MARGE])


def present(texte, sources):
    morceaux = [m.strip(" .,;:") for m in re.split(r"…|\.\.\.", texte)]
    morceaux = [norm(m) for m in morceaux if len(norm(m)) >= 3]
    if not morceaux:
        return True
    for chemin, debut, fin in sources:
        brut = zone(chemin, int(debut), int(fin or debut))
        if brut and any(all(m in norm(brut, a) for m in morceaux) for a in (False, True)):
            return True
    return False


def controler(chemin_md):
    erreurs, vus = [], 0
    section = ""
    for n, ligne in enumerate(pathlib.Path(chemin_md).read_text(encoding="utf-8").splitlines(), 1):
        if ligne.startswith("## "):
            section = ligne[3:].strip()
            continue
        if not (ligne.startswith("| ") or re.match(r"\s*(?:[-*]|\d+\.)\s", ligne)) or ligne.startswith("|---"):
            continue
        sources = SOURCE.findall(ligne)
        if not sources:
            continue
        for chemin, _, _ in sources:
            if not (RACINE / chemin).is_file():
                erreurs.append(f"{chemin_md}:{n} source absente {chemin}")
        textes = re.findall(r"«\s*(.+?)\s*»", ligne)
        cols = [c.strip() for c in ligne.strip().strip("|").split("|")]
        # Un nom en italique est une désignation descriptive, pas une citation.
        if section == "Entités" and ligne.startswith("| ") and len(cols) >= 6 and not cols[2].startswith("*") and "«" not in cols[2] and not cols[1].startswith("énigme"):
            textes.append(re.sub(r"^(?:les?|la|l')\s*|\s*\([^)]*\)\s*$", "", cols[2], flags=re.I))
        for t in textes:
            vus += 1
            if not present(t, sources):
                erreurs.append(f"{chemin_md}:{n} « {t[:60]} » introuvable près de {':'.join(sources[0][:2])}")
    return vus, erreurs


def self_test():
    p = RACINE / "_audits" / "_verif_lore_test.md"
    p.parent.mkdir(exist_ok=True)
    p.write_text(
        "## Relations\n"
        "| a | b | README.md:1 | « La Créature du Marais » |\n"
        "| a | b | README.md:1 | « phrase absente du dépôt zzz » |\n",
        encoding="utf-8",
    )
    try:
        vus, erreurs = controler(p)
        assert vus == 2 and len(erreurs) == 1 and "zzz" in erreurs[0], (vus, erreurs)
    finally:
        p.unlink()
    print("auto-contrôle réussi")


def main(args):
    if args == ["--self-test"]:
        return self_test()
    fichiers = args or sorted(str(p) for p in (RACINE / "docs" / "lore-graph").glob("*.md"))
    total, toutes = 0, []
    for f in fichiers:
        vus, erreurs = controler(f)
        total += vus
        toutes += erreurs
    for e in toutes:
        print(" -", e)
    print(f"{total} citations et noms contrôlés, {len(toutes)} introuvables.")
    return 1 if toutes else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
