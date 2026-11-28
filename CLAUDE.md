# CLAUDE.md

Ce fichier oriente Claude Code (claude.ai/code) pour travailler sur ce dépôt.

> **Avant toute modification de fond (texte, structure, thèse éditoriale) :**
> lire `docs/GENESE.md`. C'est la note de fondation du projet — elle retrace la
> discussion qui a mené à sa création, fixe le cadre éditorial non négociable et
> le "pourquoi" derrière chaque choix repris ci-dessous. Ce présent fichier en
> est un résumé opérationnel ; `docs/GENESE.md` en est la source.
>
> **Pour savoir quoi faire ensuite :** ouvrir `docs/BACKLOG.md`. C'est le point
> d'entrée priorisé du projet, et il fait autorité sur l'ordre des travaux.

## La documentation du dépôt — quel fichier fait quoi

Quatre familles de documents, avec quatre statuts différents. Les confondre est
l'erreur la plus coûteuse : un `NOTES-*.md` traité comme du texte prêt à publier
met du matériau brut en ligne ; une `SPEC-*.md` ignorée fait refaire le travail.

| Fichier | Rôle | Statut |
|---|---|---|
| `docs/GENESE.md` | Note de fondation : d'où vient le projet, cadre éditorial | **Source** — ne se modifie pas à la légère |
| `docs/BACKLOG.md` | **Point d'entrée priorisé** (P0 → P3). Chaque bloc est autosuffisant et peut être confié tel quel à une session | **Fait autorité** sur l'ordre des travaux |
| `docs/SPEC-*.md` | Cahiers des charges techniques : ce qu'il faut construire, comment, et le critère de « fait » | **Contraignant** — s'en écarter se justifie et se documente |
| `docs/NOTES-*.md` | Matériau sourcé de session : faits, chiffres, références, angles, garde-fous | **Matière première, jamais du texte final** |
| `docs/CHECKLIST-qualite.md` | Contrôle avant lancement public, ligne par ligne | **À passer intégralement** avant tout lancement |
| `docs/PROMPTS-claude-code.md` | Prompts prêts à coller, un par session de travail | **Découpage voulu du travail** — une tâche par session |

### Règles de travail énoncées par l'auteur (`PROMPTS-claude-code.md`)

- **Une tâche par session.** Ne pas mélanger l'écriture de contenu et la plomberie
  technique dans la même conversation : les deux demandent des modes différents.
- **Pour les sections de contenu, proposer le plan et le texte français d'abord**,
  avant de coder quoi que ce soit. Le ton se valide avant l'implémentation.
- **Signaler plutôt qu'arbitrer en silence** : si une source semble faible, une
  affirmation fragile, ou un cadrage plus spectaculaire que nécessaire, le dire
  plutôt que de trancher tout seul.
- **Ne jamais inventer une référence ou un chiffre.** Si une donnée manque, laisser
  un marqueur explicite plutôt qu'une valeur plausible.
- **Flux git voulu** : travailler sur `dev`, garder `main` pour ce qui est publiable,
  commit à chaque étape aboutie. *(État réel au 16 août 2026 : le dépôt n'a qu'une
  branche `master` et pas de `dev` — écart à trancher avec l'auteur.)*

### Les spécifications (`SPEC-*.md`)

- **`SPEC-donnees-signal-bruit.md`** — le graphique de `s-signal` : quelles séries,
  quelle transparence méthodologique, quel format de stockage
  (`assets/data/signal-bruit.json` avec un bloc `meta`), et les pièges de cadrage
  à éviter. **Appliquée** — voir la section Données plus bas, y compris l'unique
  écart assumé (fichier `.js` au lieu de `.json`, pour une raison mesurée).
- **`SPEC-sources.md`** — le registre de sources unifié, la règle « une affirmation
  chiffrée = une citation », et le rappel que les métadonnées bibliographiques ne se
  traduisent pas. **Appliquée**, à un écart près (fichier `.js`, même raison que pour
  les données du graphique) — voir la section Registre de sources plus bas.

### Les notes de session (`NOTES-*.md`)

Du matériau **sourcé mais non rédigé**. Les formulations qu'on y trouve sont des
points de départ : elles doivent passer par la voix de l'auteur avant d'aller sur
le site, et chaque note porte ses propres garde-fous, à respecter.

- `NOTES-2026-08-12.md`, `NOTES-eau.md`, `NOTES-amoc.md`, `NOTES-nature.md` —
  matériau déjà exploité par les sections `s-water`, `s-tipping`, `s-infra`,
  `s-nature`.
- `NOTES-paleoclimat.md` — **section à écrire** (P1.1), à placer entre `s-origin`
  et `s-holocene`. Contient un avertissement rhétorique à lire avant d'écrire une
  ligne : « le climat a toujours changé » est l'argument climatosceptique le plus
  répandu, et la section doit poser l'objection elle-même puis y répondre par les
  données, jamais l'esquiver.
- `NOTES-corps-humain.md` — **section à écrire** (non encore inscrite au backlog),
  sur les limites physiologiques (bulbe humide, nutriments des cultures sous CO₂
  élevé). Contient aussi un cas d'école explicite de source **écartée** pour
  faiblesse méthodologique — un exemple de la méthode de tri du projet, utile
  au-delà de cette seule section.

#### Notes importées le 14 novembre 2026 — au backlog, pas encore exploitées

Treize notes rédigées entre fin septembre et mi-novembre 2026, versées depuis
`point-de-depart-notes-2026-11-14.zip`. **Inscrites au backlog le 15 novembre
2026** (P1.3 à P1.8, P3.1 à P3.6) : c'est là que se trouvent leur priorité, leurs
garde-fous et ce qui bloque chacune. Classées ici selon ce qu'elles alimentent :

- **Nouvelles sections proposées** — `NOTES-ocean.md` (« Ce qui a encaissé les
  coups », section transversale), `NOTES-politiques.md` (« Pourquoi ça ne bouge
  pas », exigence de neutralité renforcée), `NOTES-nordhaus.md` (taux
  d'actualisation, troisième mécanisme de l'écart savoir-agir),
  `NOTES-cop31-ostrom.md` (Ostrom et les communs, + COP31 comme communiqué à lire
  de façon critique), `NOTES-reactions.md` (« Pendant ce temps », la réponse
  sociale — garde-fous §6 à lire avant d'écrire), `NOTES-cryosphere-sos.md`
  (Science, 12 nov. 2026 ; accès limité à l'article, voir §7).
- **Compléments de sections existantes** — `NOTES-copernicus-osr10.md` et
  `NOTES-wmo-eei.md` (chiffres primaires pour `s-signal` et la section océan),
  `NOTES-bruce-power.md` (`s-infra`, cas canadien), `NOTES-atlantique-calme.md`
  et `NOTES-polo-intensification.md` (bloc El Niño de `s-tipping` — il n'y a pas
  de section El Niño à part ; Polo était un événement en cours, chiffres à
  reprendre).
- **Sans point d'ancrage sur le site** — `NOTES-methane-ghgsat.md` se présente
  comme une mise à jour de « la section méthane », mais le site n'en a aucune : le
  mot n'apparaît pas dans la page. Il faut d'abord lui trouver une place
  (BACKLOG P3.1). Chiffres datant probablement de la COP30, à revérifier §6.
- **Composant interactif** — `NOTES-emissions-par-pays.md`, notes et spec à la
  fois : total, par habitant et cumulé, trois classements du même monde (EDGAR
  2026).

Plusieurs de ces notes se renvoient l'une à l'autre (océan ↔ OSR10 ↔ OMM ;
politiques ↔ réactions ↔ méthane ; Nordhaus ↔ cryosphère ↔ Ostrom) : les lire
par grappe plutôt qu'isolément.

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
- **Déploiement** : **GitHub Pages**, servi depuis la branche `master` à la racine —
  <https://bauluthierry.github.io/site_web_climat/>. Un `git push` sur `master`
  redéploie ; le build prend une trentaine de secondes. Il n'y a pas d'étape de build.

  `netlify.toml` est présent dans le dépôt mais **n'est pas appliqué** : GitHub Pages
  l'ignore. Vérifié le 18 août 2026 sur les en-têtes réellement servis — les trois
  en-têtes de sécurité qu'il déclare (X-Frame-Options, X-Content-Type-Options,
  Referrer-Policy) sont **absents** de la réponse ; seul le HSTS de GitHub est là. Ne
  pas croire ce fichier sur parole. Referrer-Policy a été reposée depuis la page, par
  `<meta name="referrer">` ; les deux autres exigent un serveur qui émette des
  en-têtes, ce que GitHub Pages ne permet pas. Passer sur Netlify les rétablirait.

- **Le site est en ligne, publiquement accessible et ouvert aux moteurs de
  recherche** depuis le 28 novembre 2026 : la balise `noindex` a été retirée une
  fois `CHECKLIST-qualite.md` soldée. S'il fallait un jour le retirer des moteurs,
  remettre `<meta name="robots" content="noindex">` — pas un `robots.txt` bloquant,
  qui empêcherait l'exploration sans empêcher l'indexation d'une URL déjà connue, et
  surtout empêcherait les robots de lire la consigne `noindex`.
- `/assets/` contient les images sourcées (calendrier cosmique, photo Poland/USGS,
  spirale NASA). Chaque visuel porte son crédit **au point d'usage**, dans le
  `figcaption` — pas seulement dans une liste de sources.
- `/assets/data/` porte les données figées et versionnées. `signal-bruit.js` existe
  (graphique de `s-signal`) ; `sources.json` reste à créer, prévu par `SPEC-sources.md`.

### Système i18n

Pas de librairie i18n : un objet `I18N` en JS (dans le `<script>` de `index.html`)
associe chaque clé à `{fr: "...", en: "..."}`. `applyLang()` parcourt le document selon
la variable globale `LANG` ; le bouton de bascule FR/EN le déclenche.

Quatre conventions de marquage, selon ce qui doit être traduit :

| Attribut | Ce qui est réécrit | Exemple d'usage |
|---|---|---|
| `data-t` | `textContent` | tout le texte courant |
| `data-t-alt` | `alt` | descriptions d'images |
| `data-t-aria` | `aria-label` | SVG du graphique, bouton de la lightbox |
| `data-t-label` | `data-label` | libellés du rail, imprimés par CSS via `content: attr(data-label)` |

`applyLang()` traduit aussi `document.title` depuis la clé `doc_title` — c'est le nom de
l'onglet et celui d'un lien partagé.

Le HTML garde la valeur française en dur comme repli, à côté du marqueur (par exemple
`data-t-label="rail_hero" data-label="Point de départ"`) : c'est ce qui s'affiche si le
JS ne s'exécute pas.

Règle à suivre : **toute chaîne visible ajoutée doit avoir une entrée `fr` et `en` dans
`I18N`**, jamais de texte en dur dans le HTML (sauf contenu généré dynamiquement comme le
registre ou la timeline, qui vivent dans leurs propres objets de données bilingues :
`TL`, `LEDGER`, `REVISIONS`).

### Sections de la page (dans l'ordre, ancrées par id)

1. `s-hero` — accroche, point bleu pâle (plaque Voyager 1, extraits de Sagan)
2. `s-origin` — origine cosmique/géologique de la Terre
3. `s-paleo` — paléoclimat : l'objection « le climat a toujours changé », posée et retournée
4. `s-holocene` — la fenêtre climatique stable (+ timeline interactive `TL`)
5. `s-calendar` — le calendrier cosmique (4,54 Ga en un an, image + lightbox)
6. `s-accel` — la Grande Accélération (~1950)
7. `s-ledger` — le registre savoir/action (+ liste `LEDGER`, cœur de la thèse éditoriale).
   Il court d'Ératosthène au rapport du PNUE de 2026 : la dernière ligne n'ajoute pas un
   savoir de plus, elle porte le résultat — le seuil fixé en 2015 sera franchi.
8. `s-signal` — graphique signal vs bruit (air vs océan), interactif via `drawChart()`
9. `s-water` — flux vs stock de l'eau (photo Poland/USGS)
10. `s-tipping` — points de bascule (AMOC, régime shift)
11. `s-infra` — infrastructures conçues pour l'Holocène (nucléaire et canicule)
12. `s-spiral` — la spirale climatique (image NASA SVS + liens)
13. `s-body` — le corps humain : plafond thermique, CO₂ et nutrition
14. `s-nature` — l'optimisme exigeant (solutions fondées sur la nature)
15. `s-fork` — les futurs possibles (pic à 1,8 °C vs ≈ 2,6 °C), conclusion
16. `s-sources` — l'appareil documentaire complet (pas de numéro, hors récit), qui
    contient aussi le **journal des révisions**

Les numéros affichés dans les `eyebrow` (01 à 14, le hero et `s-sources` n'en portant
pas) suivent cet ordre : **insérer une section oblige à renuméroter toutes les suivantes**, en plus de
l'ajouter au `.rail`.

`s-paleo` porte une contrainte propre, héritée de `NOTES-paleoclimat.md` : « le climat a
toujours changé » est l'argument climatosceptique le plus répandu, et la section le pose
elle-même en titre avant d'y répondre. Ne pas atténuer cette ouverture — l'esquive se
voit et coûte la crédibilité. Le pivot est le chiffre de Zeebe et al. (2016) ; s'il
bouge, c'est toute la section qui bouge.

`s-body` porte les garde-fous de `NOTES-corps-humain.md`, tous non négociables :
**ne jamais présenter un chiffre comme un seuil universel** — les chercheurs eux-mêmes
concluent qu'une valeur au bulbe humide ne peut pas décrire l'adaptabilité humaine dans
tous les environnements ; registre factuel, jamais anxiogène, le sujet touchant au corps
du lecteur ; **aucun conseil médical** ; ne pas laisser croire que toute chaleur est
mortelle, le propos portant sur le plafond et non sur le quotidien ; et souligner que la
contrainte physique est universelle quand l'exposition ne l'est pas. La section contient
aussi le seul endroit du site où la méthode se montre à l'œuvre : un encadré expliquant
pourquoi une étude de 2026 qui *irait dans le sens du site* en est écartée.

La nav `.rail` à gauche et le scroll-reveal (`IntersectionObserver`) sont générés à
partir de ces mêmes sections ; ajouter une section implique de l'ajouter aussi au `.rail`.

## Données — état actuel : séries réelles et sourcées

Le graphique signal/bruit utilise de **vraies mesures**, années civiles complètes
2005–2025, lues depuis `assets/data/signal-bruit.js` (séries relevées le 15 août 2026) :

- Air (bruit annuel) → **NASA GISTEMP v4**, colonne J-D, en °C par rapport à la moyenne
  1951–1980. Copernicus/C3S était le choix initialement prévu ; GISTEMP a été retenu
  parce qu'il est directement téléchargeable en CSV stable et qu'il est déjà la source
  de la spirale climatique de la section `s-spiral` — les deux visuels reposent donc
  sur la même série.
- Chaleur océanique (signal) → **NOAA NCEI**, contenu thermique 0–2000 m, série annuelle,
  en 10²² J par rapport à la climatologie 1955–2006 (Levitus et al., 2012). La fenêtre
  commence en 2005 parce que c'est la première année de cette série annuelle.

### Rendu : deux panneaux, jamais une échelle commune

Le graphique est fait de **deux panneaux empilés** partageant l'axe des années, chacun
avec son unité réelle (°C en haut, 10²² J en bas). Les séries ne sont **jamais** ramenées
à une échelle commune : leurs hauteurs ne se comparent pas, et les faire paraître
comparables fabriquerait le contraste au lieu de le montrer. C'est une exigence de
`SPEC-donnees-signal-bruit.md`, pas une préférence graphique — ne pas y revenir.

La bande claire autour de la courbe océanique est l'erreur type publiée par la NOAA
(`ocean_se`). Le fichier annuel GISTEMP ne publie pas d'équivalent : l'air est donc tracé
sans bande, et le bloc méthode le dit.

Les deux périodes de référence diffèrent (1951-1980 pour l'air, 1955-2006 pour l'océan)
parce que ce sont celles que publient les producteurs. Les recaler supposerait de
recalculer des séries que nous ne produisons pas — et une référence ne fixe que le zéro
d'une anomalie, pas sa forme. Le bloc méthode l'explique ; ne pas « harmoniser » en
silence.

Le bloc méthode sous le graphique (`renderMethod()`) est **construit à partir du `meta`
du fichier de données**, pas saisi en dur : il ne peut donc pas diverger des séries
réellement tracées. Mettre à jour les données met à jour la méthode affichée.

### Le fichier de données est un `.js`, à dessein

`SPEC-donnees-signal-bruit.md` prévoyait `assets/data/signal-bruit.json`. Le fichier
livré est `assets/data/signal-bruit.js` : même structure, même bloc `meta`, même champ
`downloaded`, mais chargé par `<script src>` plutôt que par `fetch()`.

Raison mesurée, pas supposée : `fetch()` est bloqué par CORS sur `file://` (vérifié sous
Chromium — « Failed to fetch »). Un `.json` chargé dynamiquement casserait la règle
« ouvrir `index.html` dans un navigateur suffit pour développer », qui est un choix
d'architecture du projet. Le `.js` satisfait toutes les raisons invoquées par la spec —
données figées, versionnées, aucun appel réseau au chargement, date de rapatriement
lisible. **Si le site passe un jour derrière un serveur local en développement, revenir
au `.json` est un changement d'une ligne.**

Attention en mettant les séries à jour : le creux de 2016 dans la courbe océanique est
réel (restitution de chaleur vers l'air après le grand El Niño de 2015-2016) et le texte
des sections le mentionne. Ne pas le lisser, et ne pas écrire que l'océan « monte sans
jamais dévier ».

La fenêtre 2005-2025 est plus courte que la suggestion de la spec (1960 ou 1980 à
aujourd'hui) mais elle est contrainte, pas choisie : la série **annuelle** NOAA
0-2000 m commence en 2005. Aller plus loin en arrière suppose de passer aux séries
pentadales ou à la couche 0-700 m — un choix à documenter s'il est fait.

## Registre de sources

Toute la bibliographie du site vit dans `assets/data/sources.js` — une entrée par
source, un identifiant court et stable. **Rien de bibliographique ne doit plus être
tapé dans `index.html` ni dans `I18N`.** Une source citée par deux sections n'est
saisie qu'une fois et porte le même numéro aux deux endroits.

Trois façons de s'en servir :

| Marquage | Effet |
|---|---|
| `<div class="sec-sources" data-src-list="id1,id2">` | Liste de sources en fin de section, rendue depuis le registre |
| `[[cite:id]]` dans une chaîne `I18N`, sur un élément `data-t-html` | Marqueur numéroté en ligne, cliquable vers l'entrée |
| Section `s-sources` | La vue complète, groupée par genre |

Les numéros sont attribués **par ordre d'apparition dans le document**, recalculés à
chaque `applyLang()` : ils restent donc en ordre de lecture dans les deux langues.

Points à respecter :

- **Le registre ne doit contenir que ce que la page cite.** `renderSourcesView()`
  affiche **toutes** les entrées de `window.SOURCES`, y compris celles qu'aucune
  section ne cite : elles apparaissent alors sans numéro, avec un point, comme des
  références orphelines. Ajouter une entrée « pour plus tard » abîme donc la
  bibliographie. Vérification rapide dans la console :
  `[...document.querySelectorAll('#sourcesList .src-n')].filter(n=>n.textContent.trim()==='·').length`
  doit valoir **0**. C'est ce point qui a fait écarter `hansen2026` le 28 août 2026 :
  une source qu'on ne cite pas n'a pas sa place au registre.

- **Le genre compte.** `type` distingue `article` (revu par les pairs),
  `commentary` (commentaire scientifique — rendu « commentaire »), `advocacy`
  (argumentaire d'organisation — rendu « plaidoyer »), `media`, `report`,
  `dataset`, `book`. Le rendu l'affiche : c'est au lecteur de juger du poids
  d'une source, pas au site de l'aplatir. **`commentary` et `advocacy` ne sont
  pas interchangeables** : les confondre range un commentaire de chercheurs dans
  la même case qu'un plaidoyer intéressé. Ils l'étaient jusqu'au 18 août 2026 —
  voir la précision en fin de `SPEC-sources.md`.
- **`access`** (`open` / `paywall` / `public-domain`) est affiché aussi.
- **`status: "a-verifier"`** existe pour toute référence incomplète, et s'affiche comme
  telle. Aucune entrée ne le porte actuellement — P0.2 les a toutes soldées. Si une
  affirmation entre sans source complète, mettre ce statut plutôt que de la laisser nue.
- **`title` accepte deux formes.** Une chaîne = un titre publié, qui ne se traduit pas
  (un article francophone garde son titre français en anglais, c'est voulu). Un objet
  `{fr, en}` = une description que *nous* avons écrite pour nommer un contenu sans
  titre officiel, et qui doit donc suivre la langue.
- **Les crédits des visuels restent au point d'usage**, dans le `figcaption`. Le
  registre les double, il ne les remplace pas — `SPEC-sources.md` §5 l'exige.
- Comme pour les données du graphique, le fichier est un `.js` et non un `.json` :
  `fetch()` est bloqué sur `file://`. Même raison, même contrepartie documentée.

Reste à faire pour atteindre le critère de « fait » complet de la spec : la règle
« une affirmation chiffrée = une citation » n'est appliquée qu'au niveau des sections,
pas encore chiffre par chiffre dans le corps du texte. Le mécanisme `[[cite:id]]` est en
place et testé pour ça.

## À faire

**`docs/BACKLOG.md` est la liste qui fait foi.** Ne pas maintenir ici une seconde
liste concurrente. En résumé, à la date de la dernière mise à jour de ce fichier :
**Tout le P0 est fait**, ainsi que P1.1 (paléoclimat), P1.2 (registre de sources) et la
section « corps humain » : le backlog les range dans sa section « Fait ».
**Ordre retenu le 15 novembre 2026 : lancer d'abord, écrire ensuite.** Le P2 passe donc
avant les nouveaux P1 : repasser `CHECKLIST-qualite.md` sur ce qui a changé depuis son
passage du 28 août (P2.1), vérifier les droits de chaque visuel (P2.2), relire la
longueur des citations de Sagan (P2.3). Viennent ensuite les P1.3 à P1.8 issus des notes
de novembre, en tête desquels la section « Pourquoi ça ne bouge pas ». Le P3 liste des
évolutions souhaitables ou bloquées, pas des dettes.

Dette restante, réduite le 4 septembre 2026 : deux chaînes visibles vivent encore en
conditionnelles `LANG==='fr' ? … : …` dans le JS — le libellé « voir l'extrait » de la
timeline et les noms de mois du calendrier — au lieu d'être dans `I18N` ; et le
formatage français des nombres est traité au cas par cas dans `drawChart()` via `num()`.

Le libellé de lien du registre `LEDGER`, lui, est soldé. Il valait « voir le témoignage »
pour **toutes** les entrées, ce qui annonçait un témoignage devant un article de 1856 et
devant un rapport de 139 pages. Chaque entrée porte maintenant un champ `kind`
(`"watch"` ou `"read"`) et le libellé vient de `I18N` (`l_link_watch`, `l_link_read`).
Une entrée sans `kind` est traitée comme un document.

Plus aucune mention « à vérifier » ou « à recouper » ne subsiste dans `index.html` —
c'était le critère de « fait » de P0.2. Si une nouvelle affirmation entre sans source
complète, la marquer de nouveau explicitement plutôt que de la laisser passer.

## Le journal des révisions

`s-sources` porte, avant la bibliographie, un bloc « Ce que nous avons corrigé » :
la liste datée des affirmations que la page a dû changer. Il vit dans l'objet
`REVISIONS` (entrées `{fr:{d,t}, en:{d,t}}`, la date étant elle-même bilingue) et
`renderRevisions()` le redessine à chaque `applyLang()`.

Il est né du §5 de `NOTES-acceleration.md` : sur un site dont la thèse est que le
savoir précédait l'action, montrer qu'on révise quand la donnée change vaut mieux
que de le proclamer. Deux règles d'usage :

- **Y inscrire les corrections d'affirmations, pas les ajouts.** Publier une
  nouvelle section n'est pas une révision. Corriger un chiffre, retirer une source,
  remettre une phrase au conditionnel, en est une.
- **Y inscrire aussi ce qui dérange.** L'entrée la plus utile du journal est celle
  qui écarte James Hansen, dont le témoignage de 1988 figure au registre historique
  de la page. Un journal qui ne contiendrait que des corrections flatteuses ne
  démontrerait rien.
- **Ordre chronologique croissant**, la dernière entrée en bas. Ajouter une
  révision, c'est l'écrire à la fin du tableau `REVISIONS`, pas au début. *(À
  rediscuter si la liste s'allonge : l'ordre inverse est la convention des
  journaux de modifications, et sert mieux un lecteur qui revient.)*

## Licence

Tranchée le 18 août 2026 : **MIT pour le code** (`LICENSE`), **CC BY 4.0 pour le
contenu éditorial** (`LICENSE-CONTENT.md`).

Le point à ne pas perdre de vue : le calendrier cosmique est en **CC BY-SA 3.0**,
une licence à partage à l'identique. L'inclure sans le modifier est licite ; le
recompresser ou le recadrer produirait une œuvre dérivée, qui devrait alors être
publiée sous cette même licence. C'est pour cette raison que les fichiers d'image
ne sont **pas** optimisés, alors que la checklist le demanderait. La contrepartie
est mesurée : seuls 980 ko d'images se chargent en parcourant toute la page, la
version 2,29 Mo du calendrier n'étant demandée qu'au clic.
