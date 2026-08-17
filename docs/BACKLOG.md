# Backlog — Point de départ

Travaux restants, **ordonnés par impact**, pas en vrac. Chaque bloc est
autosuffisant : il peut être confié tel quel à une session de travail.

Règle de priorisation : ce qui met le site en contradiction avec son propre
cadre éditorial passe avant tout le reste. Un site qui prêche la rigueur des
données ne peut pas afficher longtemps des données illustratives.

---

## P0 — Dette qui contredit le cadre éditorial

### P0.1 · Brancher les vraies données du graphique signal/bruit
Le graphique de la section 06 utilise des valeurs inventées. C'est la section
qui enseigne la lecture honnête des données. Contradiction directe.
→ Voir `SPEC-donnees-signal-bruit.md` pour la spec complète.
**Fait quand :** le graphique affiche des séries réelles, avec période de
référence explicite et source citée sous le graphique.

### P0.2 · Vérifier les références marquées « à vérifier »
Trois dettes documentaires actuellement affichées sur le site public :
- Étude 2026 sur la redistribution des pluies en Chine (*Earth's Future*) —
  titre + auteurs + DOI exacts. Actuellement citée via presse secondaire.
- Chiffres nucléaire été 2026 (déficit 15,6 %, incidents Gravelines) — recouper
  contre EDF / RTE / presse primaire.
- Ratios 1:8 et 1:30 (solutions fondées sur la nature) — attribuer aux rapports
  primaires (UNEP *State of Finance for Nature*, Global Center on Adaptation).
**Fait quand :** chaque note « à vérifier » est remplacée par une référence
complète, ou la phrase est retirée.

### P0.3 · Audit du bilinguisme
Vérifier que **toutes** les sections ajoutées depuis la maquette existent en
anglais. Un bouton EN qui livre une page à moitié française est pire que pas de
bouton du tout.
**Fait quand :** un parcours complet en EN ne laisse aucun texte français.

---

## P1 — Contenu manquant

### P1.1 · Section paléoclimat (nouvelle)
Le site saute de la formation de la Terre à l'Holocène. Il manque l'histoire des
climats passés : ce qui les a déclenchés, leur durée, et comment la vie les a
subis — et parfois causés.
→ Voir `NOTES-paleoclimat.md` pour le matériau complet et l'angle.
**Placement :** entre « Origine » et « Onze mille ans de calme ».
**Fait quand :** la section existe en FR + EN, avec ses sources.

### P1.2 · Registre de sources unifié
Les sources sont actuellement en prose, en fin de section. Ça marche, mais ça ne
permet ni de vérifier facilement, ni de voir l'appareil documentaire d'ensemble.
→ Voir `SPEC-sources.md`.
**Fait quand :** chaque affirmation sourcée pointe vers une entrée du registre,
et une page/section « Sources » liste tout.

---

## P2 — Qualité et robustesse

### P2.1 · Passage de la checklist qualité
→ Voir `CHECKLIST-qualite.md`. À faire avant tout lancement « officiel ».

### P2.2 · Droits d'images
Vérifier la licence de chaque visuel. Rappel : les photos de l'article WRI sont
créditées Shutterstock — **ne pas réutiliser**. Chercher des équivalents libres
pour Medellín et Kigali si des visuels sont ajoutés.
**Fait quand :** chaque image a une licence vérifiée et un crédit affiché.

### P2.3 · Citation de Sagan en ouverture
Les extraits de *Pale Blue Dot* sont courts et attribués, ce qui est l'usage
normal. Vérifier tout de même la longueur totale citée et garder l'attribution
visible (auteur, œuvre, année). En cas de doute, réduire plutôt qu'étendre.

---

## P3 — Évolutions souhaitables (pas urgentes)

- Spirale de Hawkins recodée en natif (animée depuis les données GISTEMP) plutôt
  qu'en lien sortant. Version interactive du site plutôt qu'un renvoi.
- Autres spirales de Hawkins (CO₂, glace de mer arctique) pour d'autres sections.
- Schéma simple du « tapis roulant » AMOC (chercher un visuel NASA/NOAA libre).
- Sections évoquées mais non écrites : paradoxe de Fermi & équation de Drake ;
  bibliothèque d'Alexandrie et la fragilité du savoir.
- Renvois croisés entre sections (l'eau ↔ le reboisement chinois ; l'AMOC ↔ le
  paléoclimat).

---

## Notes de méthode pour toute session

- Les formulations dans les fichiers `NOTES-*.md` sont des **points de départ**,
  pas du texte final. Elles doivent passer par la voix de l'auteur.
- Toute affirmation nouvelle suit le cadre de `GENESE.md` : bornée, attribuée,
  distinction observé/projeté (indicatif vs conditionnel).
- En cas de doute entre « affirmer » et « nuancer », nuancer. Un fait grave bien
  borné est plus solide qu'un superlatif.
