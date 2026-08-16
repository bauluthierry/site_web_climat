# Point de départ

Un site de vulgarisation scientifique, dans l'esprit du *pale blue dot* de Carl Sagan :
présenter la Terre, son évolution et l'empreinte humaine (l'Anthropocène) avec des faits
sourcés, sans biais ni dramatisation.

## Principe éditorial

- Chaque affirmation s'appuie sur une source vérifiable.
- Aucune dramatisation ; distinction constante entre le **signal** de fond et le **bruit** annuel.
- Fil conducteur : le savoir a précédé l'action de plus d'un siècle. Le blocage n'a jamais
  été un manque de savoir, mais l'écart entre savoir et agir.

## État

Maquette / preuve de concept. Bilingue (FR/EN). Une seule page autonome pour l'instant.

## Structure

- `index.html` — la maquette (autonome, aucune dépendance, aucune étape de build)
- `/assets/` — images sourcées (calendrier cosmique, subsidence USGS, spirale NASA)

## À faire

- [x] Brancher les vraies séries de données sourcées sur le graphique signal/bruit
      (NASA GISTEMP v4 pour l'air, NOAA NCEI 0-2000 m pour l'océan, 2005-2025)
- [x] Ajouter les sources cliquables aux autres lignes du registre
      (1856, 1896, 1912, 1988 — les six lignes ont désormais un lien)
- [ ] Retravailler les textes dans la voix de l'auteur
- [ ] Sections envisagées : paradoxe de Fermi & équation de Drake, bibliothèque d'Alexandrie
      et la fragilité du savoir

## Développement

Site statique : ouvrir `index.html` dans un navigateur suffit.
Aucune installation requise.

## Licence

À définir avant le lancement public.
