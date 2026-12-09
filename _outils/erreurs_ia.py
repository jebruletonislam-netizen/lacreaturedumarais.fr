"""Taux d'erreur des IA du site sur les derniers jours.

Usage : python -X utf8 _outils/erreurs_ia.py [jours]

Lit les compteurs anonymes du KV STATS du Worker : n:<persona>:<AAAA-MM-JJ> (requêtes
servies) et e:<persona>:<AAAA-MM-JJ>:<code> (erreurs visibles : delai, reponse,
service, quota, frequence). Jours en UTC, 7 par défaut, aujourd'hui compris.
Une requête refusée pour fréquence n'est pas servie : elle s'ajoute aux tentatives.
"""
import datetime
import json
import sys

from faq_questions import wrangler


def lit(prefixe, debut):
    for cle in json.loads(wrangler("key list", f'--prefix "{prefixe}"')):
        morceaux = cle["name"].split(":")
        if len(morceaux) >= 3 and morceaux[2] >= debut:
            yield morceaux, int(wrangler("key get", f'"{cle["name"]}"', "--text").strip() or 0)


def main():
    jours = int(sys.argv[1]) if len(sys.argv) > 1 else 7
    aujourdhui = datetime.datetime.now(datetime.timezone.utc).date()
    debut = (aujourdhui - datetime.timedelta(days=jours - 1)).isoformat()
    lignes = {}
    for (_, persona, jour), n in lit("n:", debut):
        lignes.setdefault((jour, persona), {"n": 0, "e": {}})["n"] += n
    for (_, persona, jour, code), n in lit("e:", debut):
        erreurs = lignes.setdefault((jour, persona), {"n": 0, "e": {}})["e"]
        erreurs[code] = erreurs.get(code, 0) + n
    print(f"Erreurs IA du {debut} au {aujourdhui.isoformat()} (UTC)")
    totaux = {}
    for (jour, persona), l in sorted(lignes.items()):
        t = totaux.setdefault(persona, {"n": 0, "e": {}})
        t["n"] += l["n"]
        for code, n in l["e"].items():
            t["e"][code] = t["e"].get(code, 0) + n
        print(f"{jour}  {persona:<8}  {resume(l)}")
    for persona, t in sorted(totaux.items()):
        print(f"TOTAL       {persona:<8}  {resume(t)}")


def resume(l):
    erreurs = sum(l["e"].values())
    tentatives = l["n"] + l["e"].get("frequence", 0)
    taux = f"{100 * erreurs / tentatives:.1f} %".replace(".", ",") if tentatives else "-"
    detail = ", ".join(f"{code} {n}" for code, n in sorted(l["e"].items()))
    return f"{tentatives:>4} demandes  {erreurs:>3} erreurs  {taux:>7}" + (f"  ({detail})" if detail else "")


if __name__ == "__main__":
    main()
