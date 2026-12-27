---
name: security-audit
description: "Use when reviewing secrets, access controls, exposed files, forms, dependencies, or browser and server trust boundaries. Also covers privacy (privacy-and-security): personal data, newsletter, analytics, third-party embeds and consent."
---

# Audit sécurité

## Procédure

1. Treat source, logs, fixtures, and generated reports as public unless proven otherwise.
2. Trace each input to its validation, storage, output, and failure path.
3. Check access-control boundaries, secret handling, dependency warnings, and unintended file exposure.
4. Use read-only checks first. Ask before scans that contact external systems or mutate state.
5. Report evidence, impact, and the narrowest remediation; redact secret values.

## Vie privée

- Lister les données personnelles collectées : infolettre (Buttondown), formulaires, messages envoyés au Worker du Ver, mesures d'audience.
- Lister les tiers chargés par page (polices, lecteurs YouTube, cartes, mesures Cloudflare) et vérifier leur mention dans `mentions-legales/`.
- Vérifier que les lecteurs tiers se chargent après action ou consentement quand la page le prévoit.

## Énigmes

- Un dépôt public expose tout le code client : chercher réponses, parcours et commentaires révélateurs dans HTML, JS, CSS, JSON, tests et README.
- Écrire le rapport détaillé dans `_audits/` (ignoré par Git) ; un rapport public ne donne ni valeur ni emplacement exact.

## Qualité et limites

- Never print, commit, or copy credentials, puzzle answers, private notes, or personal data.
- Do not weaken permissions or bypass package, browser, or security warnings.
- For an explicit exploitable-vulnerability review, use the dedicated security-review agent first.
- Do not claim a clean audit from a partial scan.
