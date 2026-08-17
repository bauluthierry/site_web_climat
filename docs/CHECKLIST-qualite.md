# Checklist qualité — avant lancement officiel

À passer intégralement avant de considérer le site « lancé ». Chaque ligne est
vérifiable : soit c'est fait, soit ça ne l'est pas.

---

## A. Intégrité éditoriale (le plus important)

- [ ] Aucune donnée illustrative présentée comme réelle. Si une donnée est
      schématique, c'est écrit à côté.
- [ ] Chaque chiffre a une source identifiable.
- [ ] Chaque superlatif est **borné** par son échelle (« depuis les mesures
      directes », « depuis 1950 »), jamais nu.
- [ ] Distinction observé / projeté respectée : indicatif pour ce qui est mesuré,
      conditionnel pour ce qui est modélisé.
- [ ] Les études très récentes sont présentées comme telles (« une étude
      récente », pas « la science a établi »), sans leur prêter un consensus
      qu'elles n'ont pas encore.
- [ ] Aucune formule interdite : pas de « jamais vu en 1000 ans », pas
      d'analogies trompeuses (« hiver nucléaire »), pas de comptes de morts sortis
      de leur contexte.
- [ ] Les plaidoyers sont identifiés comme tels (ex. le texte WRI).
- [ ] Les solutions ne sont jamais présentées comme substituts à la réduction des
      émissions.
- [ ] Relecture « avocat du diable » : un climatosceptique de bonne foi peut-il
      démonter une phrase ? Si oui, c'est cette phrase qu'il faut corriger.

---

## B. Bilinguisme

- [ ] Toutes les sections existent en FR et EN.
- [ ] Le basculement de langue conserve la position dans la page.
- [ ] Les contenus interactifs (panneaux de la timeline, notes du graphique,
      libellés de boutons) basculent aussi.
- [ ] `lang` du document change avec la langue sélectionnée.
- [ ] Les métadonnées bibliographiques ne sont **pas** traduites (normal).
- [ ] Aucun texte codé en dur qui échapperait au système de traduction.

---

## C. Droits et attribution

- [ ] Chaque image a une licence vérifiée et documentée.
- [ ] Chaque crédit exigé est affiché **au point d'usage**.
- [ ] Aucune image sous licence commerciale (Shutterstock et assimilés) réutilisée
      sans licence.
- [ ] Citations de texte : courtes, attribuées (auteur, œuvre, année).
- [ ] Vidéos externes : liées, pas ré-hébergées.

---

## D. Accessibilité

- [ ] Contraste suffisant du texte sur le fond sombre (viser WCAG AA).
- [ ] Toutes les images ont un `alt` descriptif — décrivant ce que l'image
      montre, pas juste son titre.
- [ ] Les graphiques ont une alternative textuelle : ce que la courbe montre,
      en une phrase, pour qui ne peut pas la voir.
- [ ] Navigation au clavier possible (boutons, timeline, bascule de langue).
- [ ] `prefers-reduced-motion` respecté (starfield, animations, spirale).
- [ ] Hiérarchie de titres cohérente (un seul h1, pas de niveau sauté).
- [ ] Le rail de navigation a des libellés accessibles, pas seulement des points.

---

## E. Technique et performance

- [ ] Le site s'affiche correctement sur mobile (le parcours est long : vérifier
      le défilement, les graphiques, les tableaux comparatifs).
- [ ] Poids des images optimisé (formats modernes, dimensions adaptées).
- [ ] Aucune erreur en console.
- [ ] Aucun lien mort — vérifier tous les liens sortants.
- [ ] Le site fonctionne sans JavaScript pour le contenu essentiel, ou dégrade
      proprement.
- [ ] `<title>`, `<meta description>`, et une image de partage (Open Graph)
      corrects : c'est ce qui s'affichera quand quelqu'un partagera le lien.
- [ ] Favicon.

---

## F. Cohérence du parcours

- [ ] L'ordre des sections raconte bien le zoom avant (cosmos → intime).
- [ ] Aucune section ne casse le ton (ni alarmiste, ni promotionnelle).
- [ ] Les renvois croisés entre sections sont cohérents.
- [ ] La longueur totale reste tenable : un lecteur qui arrive doit sentir qu'il
      peut aller au bout. Si le parcours devient trop long, envisager un sommaire
      d'entrée ou un découpage en pages.
- [ ] La fin laisse le lecteur avec quelque chose à faire ou à penser, pas
      écrasé.

---

## G. Avant de rendre le dépôt public

- [ ] Aucune donnée personnelle, clé ou identifiant dans l'historique Git.
- [ ] `README.md` à jour (l'état décrit correspond à la réalité).
- [ ] Licence du projet définie (code et contenu peuvent différer — envisager
      MIT pour le code, Creative Commons pour le contenu).
- [ ] Les fichiers de notes internes (`NOTES-*.md`, `GENESE.md`) : décider s'ils
      restent dans le dépôt public. Argument pour : ils montrent la démarche, ce
      qui sert la thèse du site. Argument contre : ils contiennent des
      formulations de travail et des réserves internes.
