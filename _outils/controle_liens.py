"""Vérifie les références HTML locales d'un rendu Jekyll, sans modifier le site.

python -X utf8 _outils/controle_liens.py _site
"""
import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


ORIGIN = "https://lacreaturedumarais.fr"
ORIGINS = {"lacreaturedumarais.fr", "www.lacreaturedumarais.fr"}
IGNORED_SCHEMES = {"data", "javascript", "mailto", "sms", "tel", "blob"}
LINK_ATTRIBUTES = {"href", "src", "action", "poster", "data-src", "data-lb-src"}
# shortcut: skips external URLs; add an approved HTTP checker when external-link coverage is required.


class PageLinks(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.anchors = set()
        self.base_href = None

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        for name, value in attrs:
            if name in LINK_ATTRIBUTES and value:
                self.links.append((name, value, self.getpos()[0]))
        if attributes.get("id"):
            self.anchors.add(attributes["id"])
        if tag == "a" and attributes.get("name"):
            self.anchors.add(attributes["name"])
        if tag == "base" and self.base_href is None:
            self.base_href = attributes.get("href")


def parse_page(path):
    parser = PageLinks()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser


def page_url(path, root):
    relative = path.relative_to(root).as_posix()
    if relative == "index.html":
        return ORIGIN + "/"
    if relative.endswith("/index.html"):
        return ORIGIN + "/" + relative[:-len("index.html")]
    return ORIGIN + "/" + relative


def output_path(root, url_path):
    relative = unquote(url_path).lstrip("/")
    candidate = (root / relative).resolve()
    try:
        candidate.relative_to(root)
    except ValueError:
        return None

    if candidate.is_dir():
        candidate = candidate / "index.html"
    if candidate.is_file():
        return candidate
    if not Path(relative).suffix:
        for fallback in (candidate / "index.html", candidate.with_suffix(".html")):
            if fallback.is_file():
                return fallback
    return candidate


def controle(site):
    root = Path(site).resolve()
    if not root.is_dir():
        raise ValueError(f"Le dossier du site n'existe pas : {root}")
    pages = sorted(root.rglob("*.html"))
    if not pages:
        raise ValueError(f"Aucune page HTML dans : {root}")

    parsed = {page: parse_page(page) for page in pages}
    issues = []
    checked = 0

    for page, document in parsed.items():
        base = page_url(page, root)
        if document.base_href:
            base = urljoin(base, document.base_href)
        for attribute, reference, line in document.links:
            target_url = urlsplit(urljoin(base, reference))
            if target_url.scheme.lower() in IGNORED_SCHEMES:
                continue
            if target_url.netloc and target_url.hostname not in ORIGINS:
                continue
            if target_url.scheme and target_url.scheme not in {"http", "https"}:
                continue

            checked += 1
            target = output_path(root, target_url.path) if target_url.path else page
            label = f"{page.relative_to(root).as_posix()}:{line}: {attribute}={reference!r}"
            if target is None or not target.is_file():
                issues.append(f"{label} : cible introuvable")
                continue
            if target_url.fragment and target.suffix.lower() == ".html":
                target_document = parsed.get(target)
                if target_document is None:
                    target_document = parse_page(target)
                    parsed[target] = target_document
                if unquote(target_url.fragment) not in target_document.anchors:
                    issues.append(f"{label} : ancre #{target_url.fragment} introuvable")

    return len(pages), checked, issues


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("site", type=Path, help="dossier rendu, par exemple _site")
    parser.add_argument("--resume", action="store_true", help="omettre les chemins et les URL dans les journaux publics")
    args = parser.parse_args(argv)
    pages, checked, issues = controle(args.site)
    if not args.resume:
        for issue in issues:
            print(f"LIEN INVALIDE : {issue}")
    if issues:
        print(f"{len(issues)} problème(s), {checked} références internes, {pages} pages.")
        return 1
    print(f"Liens internes valides : {checked} références, {pages} pages.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
