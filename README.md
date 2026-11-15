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

En ligne sur GitHub Pages — <https://bauluthierry.github.io/site_web_climat/> — mais
délibérément tenu **hors des moteurs de recherche** par une balise `noindex`, tant que
`docs/CHECKLIST-qualite.md` n'est pas soldée. Le lien fonctionne pour qui
le reçoit ; le site ne se trouve pas par une recherche. Une seule page autonome, bilingue (FR/EN),
quatorze sections numérotées allant du point bleu pâle aux futurs possibles, plus
l'appareil documentaire complet.

Le graphique « signal contre bruit » affiche de vraies séries sourcées (NASA
GISTEMP v4 pour l'air, NOAA NCEI 0-2000 m pour l'océan, années civiles 2005-2025),
et toute la bibliographie vit dans un registre unifié — `assets/data/sources.js`,
72 entrées, chacune avec son genre et son statut d'accès. Chaque section liste ses
sources en pied ; la section « Sources » les regroupe par genre et porte, en tête,
le **journal des révisions** : la liste datée de ce que la page a dû corriger.

Le contenu prévu à l'origine est écrit. Treize notes de session versées le
14 novembre 2026 en apportent de nouveau ; elles sont au backlog
(`docs/BACKLOG.md`, P1.3 à P1.8 et P3), à écrire **après** le lancement.

Restent **deux dettes techniques** connues et documentées dans `CLAUDE.md` : deux
chaînes bilingues encore en conditionnelles dans le JS, et le formatage français
des nombres traité au cas par cas.

### État de `docs/CHECKLIST-qualite.md` au 15 novembre 2026

Passée intégralement le 28 août, puis repassée le 15 novembre sur ce qui a changé
depuis. Registre, bilinguisme, console, affichage mobile et liens sont conformes ;
la panne NOAA du 28 août est résolue. Avant de retirer `noindex`, restent des
décisions de l'auteur :

- **Le futur à l'indicatif de la clôture** — « le seuil de 1,5 °C sera franchi »,
  attribué au PNUE. Garder, ou ajouter « selon le PNUE ».
- **Un superlatif à resserrer** — « la plus grande pêcherie du monde », à préciser
  en « monospécifique ».
- **La longueur du parcours** — environ 15 500 mots et 83 500 pixels de défilement
  sur mobile. La checklist prévoit d'envisager un sommaire d'entrée ou un découpage
  en pages. Décision éditoriale, non tranchée.
- **Les notes internes dans le dépôt public** — dont certaines touchent à la vie
  privée de l'auteur. Non tranché.

Le poids des images (3,3 Mo, non optimisés) reste un arbitrage assumé : le
calendrier cosmique est en CC BY-SA 3.0, et le recompresser produirait une œuvre
dérivée soumise au partage à l'identique.

## Structure

- `index.html` — le site (autonome, aucune dépendance, aucune étape de build)
- `/assets/` — images sourcées (calendrier cosmique, subsidence USGS, spirale NASA)
- `/assets/data/` — séries figées et versionnées, et le registre de sources
- `LICENSE` / `LICENSE-CONTENT.md` — MIT pour le code, CC BY 4.0 pour le contenu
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

## Déploiement

GitHub Pages, servi depuis `master` à la racine. Un `git push` sur `master` redéploie ;
le build prend une trentaine de secondes.

`netlify.toml` est resté dans le dépôt d'un choix d'hébergement antérieur et **n'est pas
appliqué** : les trois en-têtes de sécurité qu'il déclare sont absents de la réponse
réellement servie. Referrer-Policy a été reposée depuis la page ; X-Frame-Options et
X-Content-Type-Options demanderaient un hébergeur qui émette des en-têtes.

Pour lever le retrait des moteurs de recherche le jour du lancement : supprimer la ligne
`<meta name="robots" content="noindex">` dans `index.html`.

## Licence

- **Le code** — balisage, styles et scripts — est sous licence **MIT**. Voir `LICENSE`.
- **Le contenu éditorial** — les textes du site, les notes du registre, la
  documentation de `docs/` — est sous **CC BY 4.0**. Voir `LICENSE-CONTENT.md`.

Ces deux licences ne couvrent pas les éléments de tiers que le site rassemble, et
qui gardent chacun leur régime : le calendrier cosmique d'Efbrazil est en
CC BY-SA 3.0 (partage à l'identique, image non modifiée), la photographie de
Poland et la spirale de la NASA sont dans le domaine public, les séries GISTEMP et
NOAA sont des données publiques fédérales américaines, et les extraits de *Pale
Blue Dot* relèvent du droit de citation. `LICENSE-CONTENT.md` détaille chaque cas
et explique pourquoi les fichiers d'image sont conservés tels quels plutôt
qu'optimisés.
