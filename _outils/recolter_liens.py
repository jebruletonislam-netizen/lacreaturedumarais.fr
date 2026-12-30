"""Collecte les liens d'un single dans les catalogues publics, sans modifier le site ni envoyer de mail."""

import argparse
import json
import re
import sys
import unicodedata
import urllib.error
import urllib.request
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit


ARTISTE = "Cul-Pointu"
APPLE = 1535689871
DEEZER = 110734722
SPOTIFY = "6TyTUlT9oP50a9Wdi4qc7J"
PROFIL_SPOTIFY = f"https://open.spotify.com/artist/{SPOTIFY}"


def texte(url):
    requete = urllib.request.Request(url, headers={"User-Agent": "LaCreatureduMarais-liens/1.0"})
    with urllib.request.urlopen(requete, timeout=45) as reponse:
        return reponse.read().decode("utf-8")


def donnees(url):
    valeur = json.loads(texte(url))
    if not isinstance(valeur, dict):
        raise ValueError("Réponse JSON attendue sous forme d'objet.")
    return valeur


def normaliser(titre):
    if not isinstance(titre, str):
        raise ValueError("Un titre ou nom d'artiste doit être du texte.")
    return " ".join(unicodedata.normalize("NFC", titre).casefold().split())


def lien_valide(url, domaine, chemin):
    if not isinstance(url, str):
        raise ValueError(f"Permalien absent pour {domaine}.")
    adresse = urlsplit(url)
    if (adresse.scheme != "https" or adresse.hostname != domaine
            or adresse.username or adresse.password or adresse.port
            or not re.fullmatch(chemin, adresse.path)):
        raise ValueError(f"Permalien inattendu pour {domaine}.")
    return urlunsplit((adresse.scheme, adresse.netloc, adresse.path, "", ""))


def catalogue(resultat, champ):
    valeurs = resultat.get(champ)
    if not isinstance(valeurs, list) or any(not isinstance(v, dict) for v in valeurs):
        raise ValueError(f"Catalogue public invalide : liste {champ} attendue.")
    return valeurs


def unique(liens, plateforme):
    valeurs = set(liens)
    if len(valeurs) > 1:
        raise ValueError(f"Plusieurs éditions homonymes sur {plateforme} : choix ambigu.")
    return next(iter(valeurs)) if valeurs else None


def apple(titre):
    resultat = donnees(
        f"https://itunes.apple.com/lookup?id={APPLE}&entity=album&country=fr&limit=200"
    )
    albums = catalogue(resultat, "results")
    # shortcut: catalogue de moins de 200 albums ; paginer si cette limite est atteinte.
    if len(albums) >= 200:
        raise ValueError("Catalogue Apple possiblement tronqué à 200 résultats.")
    liens = []
    for album in albums:
        if (album.get("wrapperType") == "collection" and album.get("artistId") == APPLE
                and normaliser(album.get("artistName", "")) == normaliser(ARTISTE)
                and normaliser(album.get("collectionName")).removesuffix(" - single") == normaliser(titre)):
            identifiant = str(album.get("collectionId"))
            if not identifiant.isdigit():
                raise ValueError("Identifiant d'album Apple invalide.")
            liens.append(lien_valide(
                album.get("collectionViewUrl"), "music.apple.com", rf"/fr/album/[^/]+/{identifiant}"
            ))
    return unique(liens, "Apple Music")


def deezer(titre):
    resultat = donnees(f"https://api.deezer.com/artist/{DEEZER}/albums?limit=100")
    if "error" in resultat:
        raise ValueError("Deezer refuse la lecture du catalogue public.")
    # shortcut: catalogue de moins de 100 albums ; paginer si Deezer fournit une page suivante.
    if resultat.get("next"):
        raise ValueError("Catalogue Deezer tronqué : pagination nécessaire.")
    liens = []
    for album in catalogue(resultat, "data"):
        if normaliser(album.get("title")) != normaliser(titre):
            continue
        identifiant = str(album.get("id"))
        if not identifiant.isdigit():
            raise ValueError("Identifiant d'album Deezer invalide.")
        detail = donnees(f"https://api.deezer.com/album/{identifiant}")
        artiste = detail.get("artist")
        if (not isinstance(artiste, dict) or artiste.get("id") != DEEZER
                or normaliser(detail.get("title")) != normaliser(titre)):
            raise ValueError("L'album Deezer ne correspond pas au titre et à l'artiste attendus.")
        liens.append(lien_valide(
            detail.get("link"), "www.deezer.com", rf"/(?:fr/)?album/{identifiant}"
        ))
    return unique(liens, "Deezer")


class PageSpotify(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.json_ld = []
        self.albums = []
        self.script = None
        self.album = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attributs = dict(attrs)
        if tag == "script" and attributs.get("type") == "application/ld+json":
            self.script = []
        if tag == "a":
            href = attributs.get("href", "")
            if re.fullmatch(r"/(?:intl-[a-z]{2}/)?album/[A-Za-z0-9]{22}", href):
                self.album = (href, [])

    def handle_data(self, contenu):
        if self.script is not None:
            self.script.append(contenu)
        if self.album is not None and contenu.strip():
            self.album[1].append(contenu.strip())

    def handle_endtag(self, tag):
        if tag == "script" and self.script is not None:
            valeur = json.loads("".join(self.script))
            if not isinstance(valeur, dict):
                raise ValueError("Métadonnées Spotify publiques invalides.")
            self.json_ld.append(valeur)
            self.script = None
        if tag == "a" and self.album is not None:
            self.albums.append(self.album)
            self.album = None


def spotify(titre):
    page = PageSpotify(texte(PROFIL_SPOTIFY))
    if not any(d.get("@type") == "MusicGroup" and d.get("@id") == PROFIL_SPOTIFY
               and normaliser(d.get("name", "")) == normaliser(ARTISTE) for d in page.json_ld):
        raise ValueError("Le profil Spotify public n'est pas identifiable.")
    if not page.albums:
        raise ValueError("Le catalogue Spotify public est absent ou sa structure a changé.")
    url = unique(
        (f"https://open.spotify.com/album/{href.rsplit('/', 1)[1]}"
         for href, libelles in page.albums if libelles and normaliser(libelles[0]) == normaliser(titre)),
        "Spotify",
    )
    if not url:
        return None
    album = PageSpotify(texte(url))
    if not any(d.get("@type") == "MusicAlbum" and d.get("@id") == url
               and normaliser(d.get("name", "")) == normaliser(titre) for d in album.json_ld):
        raise ValueError("L'album Spotify ne correspond pas au titre attendu.")
    return url


def recolter(titre):
    liens, erreurs = {}, {}
    for plateforme, collecteur in (("appleMusic", apple), ("deezer", deezer), ("spotify", spotify)):
        try:
            lien = collecteur(titre)
            if lien:
                liens[plateforme] = lien
        except (urllib.error.URLError, OSError, ValueError) as erreur:
            erreurs[plateforme] = str(erreur)
            print(f"{plateforme} : {erreur}", file=sys.stderr)
    manquants = [p for p in ("appleMusic", "deezer", "spotify") if p not in liens]
    return {
        "titre": titre, "artiste": ARTISTE, "collecte_utc": datetime.now(timezone.utc).isoformat(),
        "statut": "erreur" if erreurs else "en_attente" if manquants else "complet",
        "liens": liens, "manquants": manquants, "erreurs": erreurs,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("titre")
    parser.add_argument("sortie", type=Path)
    args = parser.parse_args()
    if not args.titre.strip():
        parser.error("Le titre ne doit pas être vide.")
    resultat = recolter(args.titre)
    args.sortie.write_text(json.dumps(resultat, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"## Liens de {args.titre}\n\nÉtat : **{resultat['statut']}**.\n")
    for plateforme, url in resultat["liens"].items():
        print(f"- {plateforme} : {url}")
    if resultat["manquants"]:
        print("\nPas encore trouvés : " + ", ".join(resultat["manquants"]) + ".")
    for plateforme, erreur in resultat["erreurs"].items():
        print(f"\nErreur {plateforme} : {erreur}")
    print("\nCollecte seulement : ni publication du site, ni modification ou envoi du mail.")
    return 1 if resultat["erreurs"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
