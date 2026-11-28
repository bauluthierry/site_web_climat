# Prompts pour Claude Code

Prompts prêts à coller, un par session. **Une tâche par session** : ne pas
mélanger l'écriture de contenu et la plomberie technique dans la même
conversation — les deux demandent des modes de travail différents.

Rappel de flux : travailler sur la branche `dev`, garder `main` pour ce qui est
publiable. Commit à chaque étape aboutie.

---

## Session 0 — Prise en main des nouveaux documents

> J'ai ajouté plusieurs documents au dépôt. Avant toute modification de code :
>
> 1. Lis `GENESE.md`, `CLAUDE.md`, `README.md` et `index.html` pour reprendre le
>    contexte du projet.
> 2. Lis les nouveaux documents : `BACKLOG.md`, `SPEC-donnees-signal-bruit.md`,
>    `SPEC-sources.md`, `CHECKLIST-qualite.md`, `NOTES-paleoclimat.md`,
>    `NOTES-corps-humain.md`.
> 3. Mets à jour `CLAUDE.md` pour qu'il référence ces documents et explique le
>    rôle de chacun : `BACKLOG.md` est le point d'entrée priorisé ; les `SPEC-*`
>    sont des cahiers des charges techniques ; les `NOTES-*` sont du matériau
>    sourcé, pas du texte final ; `CHECKLIST-qualite.md` est à passer avant tout
>    lancement.
> 4. Mets à jour `README.md` si l'état décrit ne correspond plus à la réalité du
>    site.
> 5. Fais un commit clair.
>
> Ne touche à rien d'autre pour l'instant. Dis-moi ensuite ce que tu comprends de
> l'état du projet et de ce qui reste à faire, pour que je vérifie qu'on est
> alignés.

---

## Session 1 — Section paléoclimat (contenu)

> Objectif : ajouter la section paléoclimat au site, entre « Origine » et
> « Onze mille ans de calme ».
>
> Lis `NOTES-paleoclimat.md` en entier avant de commencer — en particulier
> l'avertissement rhétorique en tête du document. « Le climat a toujours changé »
> est l'argument climatosceptique le plus répandu : la section doit poser
> l'objection elle-même dès l'ouverture et y répondre par les données, jamais
> l'esquiver.
>
> Contraintes :
> - Respecter le cadre éditorial de `GENESE.md` : chaque affirmation bornée et
>   attribuée, indicatif pour l'observé, conditionnel pour le projeté.
> - Choisir 4 ou 5 épisodes seulement, pas davantage. Chacun doit apporter une
>   idée distincte.
> - Le PETM et le chiffre de Zeebe et al. (2016) sont le pivot de la section.
> - Renvoi croisé vers la section « Points de bascule » pour le Dryas récent.
> - Reprendre le style visuel et la structure existants du site (sections
>   numérotées, éléments interactifs, encadrés de nuance en fin de section).
> - Bilingue FR + EN, via le système de traduction déjà en place.
>
> Propose-moi d'abord un plan de la section et le texte français avant de coder
> quoi que ce soit — je veux valider le ton avant l'implémentation.

---

## Session 2 — Données réelles du graphique signal/bruit

> Objectif : remplacer les données illustratives de la section « Signal contre
> bruit » par de vraies séries.
>
> Suis `SPEC-donnees-signal-bruit.md` à la lettre. Points non négociables :
> - Période de référence explicite, affichée sous le graphique.
> - Deux axes distincts (°C et zettajoules) — ne jamais normaliser les deux
>   courbes sur une échelle commune.
> - Données figées dans un fichier local versionné, pas d'appel API au
>   chargement, avec la date de rapatriement dans les métadonnées.
> - Remplacer l'avertissement « échelle illustrative » par un bloc méthode
>   (source, période de référence, date, lien vers la donnée brute).
>
> Ne choisis pas la fenêtre temporelle ou l'échelle pour maximiser l'effet
> visuel. Le contraste air/océan est réel, il n'a pas besoin d'aide. Si un
> cadrage rend le message plus spectaculaire, signale-le-moi plutôt que de le
> retenir silencieusement.
>
> Commence par me proposer les sources exactes et le format de données avant
> d'implémenter.

---

## Session 3 — Registre de sources

> Objectif : mettre en place le système de sources décrit dans `SPEC-sources.md`.
>
> Étapes :
> 1. Créer `assets/data/sources.json` et y migrer toutes les sources actuellement
>    citées en prose dans `index.html`.
> 2. Implémenter le marqueur de citation inline et son rendu (discret — la
>    sobriété visuelle du site prime).
> 3. Créer la vue « Sources », accessible depuis la navigation.
> 4. Marquer d'un statut « à vérifier » les références encore incomplètes (voir
>    P0.2 du `BACKLOG.md`).
>
> Les métadonnées bibliographiques ne se traduisent pas ; seuls les libellés
> d'interface sont bilingues.

---

## Session 4 — Section « Ce que le corps ne peut pas apprendre »

> Objectif : ajouter la section sur les limites physiologiques humaines.
>
> Lis `NOTES-corps-humain.md`. Deux piliers : la température au bulbe humide
> (Penn State / PSU HEAT) et l'effet du CO₂ sur la valeur nutritionnelle des
> cultures (Myers et al., 2014).
>
> Attention particulière aux garde-fous de la section 6 du document : registre
> factuel et non anxiogène, aucun conseil médical, ne pas laisser croire que
> toute chaleur est mortelle (le propos porte sur le plafond, pas sur le
> quotidien), et souligner l'inégalité d'exposition.
>
> Ne présente jamais « 31 °C » comme un seuil universel : les chercheurs
> eux-mêmes disent qu'il n'existe pas un seuil unique.
>
> Placement suggéré : après « Points de bascule », avant « L'optimisme exigeant ».
> Propose-moi le plan et le texte français avant de coder.

---

## Session 5 — Audit bilinguisme

> Objectif : vérifier que toutes les sections ajoutées depuis la maquette
> existent en anglais.
>
> Parcours `index.html` et repère tout texte qui ne passe pas par le système de
> traduction — y compris les contenus interactifs : panneaux de timeline, notes
> du graphique, libellés de boutons, textes d'encadrés.
>
> Produis-moi d'abord la liste de ce qui manque, avant de traduire quoi que ce
> soit.

---

## Session 6 — Checklist qualité

> Objectif : passer `CHECKLIST-qualite.md` intégralement et me produire un
> rapport ligne par ligne : conforme / non conforme / non applicable, avec ce
> qu'il faudrait corriger.
>
> Ne corrige rien pour l'instant — je veux d'abord voir l'état des lieux complet
> pour décider des priorités.
>
> La ligne la plus importante : « un climatosceptique de bonne foi peut-il
> démonter une phrase ? ». Prends-la au sérieux et signale-moi les formulations
> attaquables.

---

## Session 7 — Section « Pourquoi ça ne bouge pas » (P1.3, contenu)

> Objectif : écrire la section qui démonte la machinerie de l'écart
> savoir-agir — par les intérêts, par un paramètre, par la procédure, puis la
> réponse d'Ostrom.
>
> Lis `docs/GENESE.md`, puis le bloc P1.3 de `docs/BACKLOG.md` avec sa section
> « Ce qui vaut pour tous les blocs issus des notes de novembre », puis
> `NOTES-politiques.md`, `NOTES-nordhaus.md` et `NOTES-cop31-ostrom.md`, lues
> ensemble.
>
> Avant d'écrire une ligne :
> 1. Va aux sources primaires que le bloc exige (Mahdavi & Ross 2026,
>    Stechemesser et al. 2024, conférence Nobel et réponse à Stern de Nordhaus,
>    conférence Nobel et textes climat d'Ostrom, versions de DICE pour les
>    taux). Dis-moi ce qui se confirme, ce qui bouge, et ce qui reste
>    inaccessible.
> 2. Vérifie le texte final adopté de la COP31 : le rapport du PNUE y est-il
>    cité ?
> 3. Propose-moi le plan de la section et le texte français complet.
>
> Pas de code tant que je n'ai pas validé le ton. Les garde-fous du bloc sont
> non négociables : décrire les mécanismes, ne jamais recommander une politique.

---

## Rappels valables pour toute session

- Les `NOTES-*.md` contiennent des **formulations de départ**, jamais du texte
  final. Elles doivent passer par ma voix.
- En cas de doute entre affirmer et nuancer : nuancer.
- Si une source te semble faible ou une affirmation fragile, dis-le-moi plutôt
  que de l'écrire quand même.
- Ne jamais inventer une référence ou un chiffre. Si une donnée manque, laisse
  un marqueur explicite plutôt qu'une valeur plausible.
