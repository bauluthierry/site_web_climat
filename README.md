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

Pas encore lancé publiquement. Une seule page autonome, bilingue (FR/EN),
treize sections allant du point bleu pâle aux futurs possibles.

Le graphique « signal contre bruit » affiche de vraies séries sourcées (NASA
GISTEMP v4 pour l'air, NOAA NCEI 0-2000 m pour l'océan, 2005-2025), et les six
lignes du registre savoir/action pointent vers leur source. Restent en chantier :
la vérification de trois références encore incomplètes, deux sections écrites
mais pas rédigées (paléoclimat, corps humain), et le registre de sources unifié.

`docs/CHECKLIST-qualite.md` doit être passée intégralement avant tout lancement.

## Structure

- `index.html` — le site (autonome, aucune dépendance, aucune étape de build)
- `/assets/` — images sourcées (calendrier cosmique, subsidence USGS, spirale NASA)
- `/docs/` — la documentation du projet :
  - `GENESE.md` — note de fondation, cadre éditorial
  - `BACKLOG.md` — **les travaux restants, par ordre de priorité (point d'entrée)**
  - `SPEC-*.md` — cahiers des charges techniques (données du graphique, registre de sources)
  - `NOTES-*.md` — matériau sourcé de session, pas du texte final
  - `CHECKLIST-qualite.md` — contrôle avant lancement public
  - `PROMPTS-claude-code.md` — prompts de travail, une tâche par session

## À faire

Voir `docs/BACKLOG.md`, qui tient la liste priorisée et fait foi.

## Développement

Site statique : ouvrir `index.html` dans un navigateur suffit.
Aucune installation requise.

## Licence

À définir avant le lancement public.
