# CLAUDE.md

Ce fichier oriente Claude Code (claude.ai/code) pour travailler sur ce dépôt.

> **Avant toute modification de fond (texte, structure, thèse éditoriale) :**
> lire `docs/GENESE.md`. C'est la note de fondation du projet — elle retrace la
> discussion qui a mené à sa création, fixe le cadre éditorial non négociable et
> le "pourquoi" derrière chaque choix repris ci-dessous. Ce présent fichier en
> est un résumé opérationnel ; `docs/GENESE.md` en est la source.

## Le projet

Un site de vulgarisation scientifique dans l'esprit du *pale blue dot* de Carl Sagan :
présenter la Terre, son histoire profonde et l'empreinte humaine (l'Anthropocène).
Bilingue FR/EN. Titre de travail : « Point de départ » / « Starting Point ».

Ce n'est pas un site de plaidoyer climatique au sens habituel. C'est un exercice de
regard honnête : montrer l'échelle du temps, la place de l'humain dedans, et ce que les
données disent réellement — sans écarter les faits qui dérangent, mais sans jamais les
amplifier non plus.

## Principe éditorial (à respecter strictement dans tout contenu ajouté ou modifié)

1. **Chaque affirmation factuelle doit être sourcée ou source-able.** Ne pas inventer de
   chiffres, de citations ou d'événements. Si une donnée n'est pas encore vraie/vérifiée,
   le dire explicitement (voir la section Données ci-dessous).
2. **Aucune dramatisation.** Pas de vocabulaire catastrophiste, pas d'exclamations, pas
   d'urgence artificielle. Le ton est celui de Sagan : calme, précis, contemplatif, jamais
   moralisateur.
3. **Distinction constante signal / bruit.** Le bruit = variabilité annuelle de la
   température de l'air (ENSO, etc.) ; le signal = tendances de fond qui n'oscillent pas
   d'une année sur l'autre (chaleur océanique/OHC, CO₂ atmosphérique). Ne jamais laisser
   une variation annuelle de l'air être lue comme une preuve ou une réfutation du
   réchauffement.
4. **Fil conducteur : le savoir a précédé l'action de plus d'un siècle.** Le blocage n'a
   jamais été un manque de connaissance scientifique — il l'a précédée de très loin
   (Foote 1856, Arrhenius 1896, presse grand public 1912, GIEC 1990...). Le blocage est
   l'écart entre savoir et agir, un écart politique et économique. C'est la thèse centrale
   du registre (`s-ledger`) et elle ne doit pas être diluée.
5. **Refuser autant le déni que la panique.** Les deux extrêmes sont des erreurs de
   lecture du même type : ignorer soit le signal, soit sa vitesse réelle.

Toute nouvelle section ou reformulation de texte doit être relue à l'aune de ces cinq
points avant d'être ajoutée.

## Architecture technique

- **Une seule page HTML autonome** (`index.html`) : pas de build, pas de dépendances,
  pas de framework. CSS et JS inline dans le fichier. Ouvrir le fichier dans un
  navigateur suffit pour développer.
- **Déploiement** : Netlify, configuré via `netlify.toml` (publish = ".", pas de commande
  de build). En-têtes de sécurité de base (X-Frame-Options, X-Content-Type-Options,
  Referrer-Policy) déjà en place — les conserver lors de modifications du fichier.
- `/assets/` existe mais est vide (`.gitkeep`) — prévu pour images et données sourcées.

### Système i18n

Pas de librairie i18n : un objet `I18N` en JS (dans le `<script>` de `index.html`)
associe chaque clé à `{fr: "...", en: "..."}`. Le HTML marque le texte traduisible avec
`data-t="cle"`, et `applyLang()` réécrit le `textContent` de chaque élément marqué selon
la variable globale `LANG`. Le bouton de bascule FR/EN déclenche `applyLang()`.

Règle à suivre : **toute chaîne visible ajoutée doit avoir une entrée `fr` et `en` dans
`I18N`**, jamais de texte en dur dans le HTML (sauf contenu généré dynamiquement comme le
registre ou la timeline, qui vivent dans leurs propres objets de données bilingues :
`TL`, `LEDGER`).

### Sections de la page (dans l'ordre, ancrées par id)

1. `s-hero` — accroche, point bleu pâle
2. `s-origin` — origine cosmique/géologique de la Terre
3. `s-holocene` — la fenêtre climatique stable (+ timeline interactive `TL`)
4. `s-accel` — la Grande Accélération (~1950)
5. `s-ledger` — le registre savoir/action (+ liste `LEDGER`, cœur de la thèse éditoriale)
6. `s-signal` — graphique signal vs bruit (air vs océan), interactif via `drawChart()`
7. `s-fork` — les futurs possibles (+1,5 °C vs +3 °C), conclusion

La nav `.rail` à gauche et le scroll-reveal (`IntersectionObserver`) sont générés à
partir de ces mêmes sections ; ajouter une section implique de l'ajouter aussi au `.rail`.

## Données — état actuel : illustratif, pas réel

Les séries `AIR` et `OCEAN` (2016–2026) dans le script sont **explicitement stylisées**
pour illustrer la forme signal/bruit, pas des mesures réelles. Ne pas les présenter
comme des données officielles dans le texte ou les légendes tant qu'elles n'ont pas été
remplacées par de vraies séries sourcées. Sources prévues (voir README) :

- Air (bruit annuel) → Copernicus / C3S
- Chaleur océanique (signal) → NOAA OHC

Quand ces séries seront branchées, mettre à jour ce fichier et retirer la mention
« stylized illustrative series » dans le commentaire du code.

## À faire (voir aussi README.md)

- Brancher les vraies séries sourcées sur le graphique signal/bruit
- Retravailler les textes dans la voix de l'auteur
- Ajouter des sources cliquables aux lignes du registre qui n'en ont pas encore
  (1912, 1988, 1990 — seul 1985/Sagan a un lien pour l'instant)
- Sections envisagées : paradoxe de Fermi & équation de Drake, bibliothèque d'Alexandrie
  et la fragilité du savoir

## Licence

Non définie — à trancher avant tout lancement public.
