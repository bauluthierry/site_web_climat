# Checklist qualité — avant lancement officiel

À passer intégralement avant de considérer le site « lancé ». Chaque ligne est
vérifiable : soit c'est fait, soit ça ne l'est pas.

---

## Second passage, 15 novembre 2026 — sur ce qui a changé depuis

Cinq commits de contenu ont suivi le passage du 28 août : la refonte de la clôture
après le rapport du PNUE (`4192697`), la fermeture du registre sur 2026 et ses
libellés de liens (`85edda0`), les coraux des Galápagos (`4766c0b`), la prévision
El Niño vérifiée (`e82abcf`), la cascade de l'anchois (`0a82894`). Seules les
lignes que ces changements touchent ont été repassées ; les autres tiennent.

**Ce qui passe, mesuré :**

- **Registre** — 72 entrées, toutes citées : zéro orpheline, en FR comme en EN.
  Aucune entrée en `a-verifier`, aucune mention « à vérifier » dans le texte.
- **Bilinguisme** — 246 clés utilisées dans le HTML, toutes présentes en `fr` et
  `en`. En EN : `lang="en"`, titre « Starting Point », aucune ligne française
  résiduelle détectée, les huit nouvelles clés rendues en anglais.
- **Libellés du registre** — « voir la vidéo » / « lire le document » selon
  `kind`, et leurs équivalents anglais : la correction de `85edda0` tient.
- **Renvois croisés nouveaux** — trois, vérifiés : l'El Niño « plus haut dans
  cette page » (depuis `s-body`), les 2,6 °C « qu'on lira en fin de page »
  (depuis `s-tipping`), le « bulletin européen » qui précède bien `b_fish2`.
- **Console** — aucun message au chargement.
- **Mobile, 375 px** — aucun défilement horizontal ; le même élément décoratif
  (`plate-beam`) déborde sans provoquer de défilement, comme le 28 août.
- **Titres** — un `h1`, 15 `h2`, 31 `h3`, 5 `h4`.
- **Liens** — 76 testés. Les 15 DOI sont enregistrés (vérifiés par l'API de
  doi.org ; le 403 vient des éditeurs, qui refusent les robots). Les pages GIEC
  s'ouvrent dans un vrai navigateur. **La page NOAA NCEI, en 503 le 28 août,
  répond de nouveau** : ce point ouvert est soldé.
- **Images** — aucune nouvelle ; CSS inchangée, donc contrastes inchangés.

**Arbitrages rendus par l'auteur le 15 novembre 2026** (points 1, 2, 5 et 6
ci-dessous) :

- **Point 1** — « selon le PNUE » : la clôture écrit désormais « le seuil de
  1,5 °C sera franchi, selon le Programme des Nations unies pour
  l'environnement ». La ligne 2026 du registre avait déjà le PNUE pour sujet ;
  elle reste telle quelle. Lecture de la COP31 en cours faite avant de trancher :
  la présidence de la conférence tient elle-même le dépassement pour acquis, et la
  contestation du rapport porte sur son admissibilité dans la décision finale, pas
  sur ses conclusions. Rien qui change la phrase ; le matériau va à P1.3.
- **Point 2** — « monospécifique » appliqué, en FR et en EN (« single-species »).
- Les deux corrections sont inscrites au journal des révisions (15 novembre 2026).
- **Point 5** — pas de sommaire pour l'instant. À reconsidérer quand les sections
  du P1 entreront.
- **Point 6** — les notes restent publiques. La petite-fille de l'auteur peut y
  figurer, et figurera sur le site, sans aucune autre information (ni prénom, ni
  âge, ni détail identifiant) ; aucune note n'en contient aujourd'hui.

Vérifié en navigateur après correction : nouvelles formulations rendues en FR et
en EN, neuf entrées au journal, zéro orpheline au registre, console vide.

**P2.2 et P2.3 (droits d'images, citations de Sagan), vérifiés le même jour :**

- **Calendrier cosmique** — Wikimedia Commons, Efbrazil, CC BY-SA 3.0 Unported,
  confirmé sur la page du fichier. Les deux fichiers du dépôt (960 × 836 et
  1920 × 1671) sont des rendus réduits servis par Commons, dont l'original fait
  4 048 × 3 524 : aucune modification de notre part. Le `figcaption` affiche
  auteur, lien vers le fichier et lien vers la licence. Conforme.
- **Spirale** — NASA SVS 5190. La page demande le crédit « NASA's Scientific
  Visualization Studio » ; la FAQ du SVS met tout son contenu au domaine public
  « sauf mention contraire », l'exception nommée étant la musique de certaines
  vidéos, absente ici. Aucune mention contraire pour la contribution d'Ed
  Hawkins. Le `figcaption` crédite le SVS et les deux visualiseurs. Conforme.
- **Photo de l'affaissement** — domaine public, confirmé (« Public Domain »).
  **Mais l'attribution est contradictoire chez l'USGS même.** La page que nous
  lions donne pour photographe « Dr. Joseph F. Poland », qui est aussi l'homme
  photographié ; une autre page USGS
  (<https://www.usgs.gov/media/images/land-subsidence-san-joaquin-valley>,
  même poteau, « July 1977 (approx.) ») écrit « Photograph by Richard Ireland,
  U.S. Geological Survey ». Le crédit Ireland, posé le 18 août (`b9badd8`), vient
  de cette seconde page : il est plus vraisemblable (Poland pose dans l'image)
  mais le lecteur qui clique trouve Poland. Non tranché : soit lier la seconde
  page, soit dire dans la note du registre que l'USGS crédite les deux.
  **Tranché le 28 novembre 2026 (auteur) : les deux.** Le `figcaption` et le
  registre lient désormais la page qui crédite Ireland, et la note du registre
  dit que l'USGS crédite les deux. Inscrit au journal des révisions.
- **Plaque Voyager** — dessinée en CSS, aucune image importée : rien à vérifier.
- **Sagan** — deux fragments, 18 mots en anglais, attribués (auteur, œuvre,
  année) et liés au registre. La longueur tient. **Point ouvert :** la provenance
  de la version française n'est écrite nulle part. Si c'est la traduction publiée
  du livre, son traducteur et son édition doivent être cités ; si c'est la
  nôtre, l'attribution devrait le dire (« trad. libre »).
  **Tranché le 28 novembre 2026 (auteur) : c'est la nôtre.** L'attribution
  française porte maintenant « extraits, trad. libre ».

**Ce qui reste ouvert ou demande un arbitrage :**

1. **Le futur à l'indicatif de la clôture** (A, observé/projeté). `f_igcc` écrit
   « le seuil de 1,5 °C sera franchi », et la dernière ligne du registre le porte
   aussi. C'est une projection, et la règle du site veut le conditionnel — mais
   la phrase l'attribue aussitôt au PNUE, qui le tient pour « largement
   inévitable », et c'est la chute voulue du registre. **Arbitrage de l'auteur :**
   garder, ou écrire « sera franchi, selon le PNUE ».
2. **Un superlatif à resserrer** (A). « la plus grande pêcherie du monde »
   (`b_fish`) est sourcé (WRI) mais nu ; la formule exacte est « la plus grande
   pêcherie monospécifique du monde ». Correction proposée, non appliquée.
3. **Une phrase qui va périmer** (A). « Le pic, lui, reste devant » (`t_enso_p`)
   était vrai en septembre ; la fenêtre d'octobre-décembre est en cours. À
   repasser à l'indicatif passé une fois le pic relevé par la NOAA, sans doute en
   janvier 2027. Le bulletin OMM du 3 septembre, « pas encore en ligne » selon sa
   note au registre, l'est peut-être désormais : il remplacerait alors la source
   secondaire (Al Jazeera).
4. **Un lien refusé** (E). Gutenberg (`arrhenius1908`) renvoie 403, aux outils
   comme dans un vrai navigateur, alors que la page répondait le 28 août. Le
   blocage semble viser le réseau, pas l'URL. À retester depuis un autre réseau
   avant de conclure.
5. **La longueur du parcours** (F) — **l'arbitrage s'alourdit.** Environ
   15 500 mots en FR (13 900 le 28 août), dont 4 800 pour l'appareil documentaire,
   et 83 500 px de défilement sur mobile (73 000). Le backlog prévoit en plus deux
   sections nouvelles. Décision éditoriale toujours non tranchée.
6. **Les notes internes dans le dépôt public** (G) — **l'arbitrage s'alourdit
   aussi.** Les treize notes de novembre y sont entrées le 14 novembre, et
   certaines touchent à la vie privée de l'auteur (`NOTES-nordhaus.md` §5, sur sa
   petite-fille ; le backlog reprend la question). Décision toujours non
   tranchée, et plus urgente.
7. **README périmé** (G) — il annonçait 64 entrées, « tout le contenu prévu
   écrit », trois chaînes en conditionnelles et le 503 de la NOAA. Corrigé le
   15 novembre 2026.

**Retrait de `noindex` : après deux arbitrages.** Les droits sont vérifiés ;
restent l'attribution de la photo USGS et la provenance de la traduction de
Sagan. Les points 3 et 4 ci-dessous sont à suivre et ne bloquent pas le
lancement.

---

## Passage du 28 août 2026

**Les 43 lignes ont été passées.** Chacune porte ci-dessous le résultat de son
contrôle, après la flèche. Quatre correctifs en sont sortis, tous appliqués le
jour même :

1. `og:url` manquait et `og:image` était en chemin relatif — la carte de partage
   était donc muette pour la plupart des robots. Les deux sont désormais absolus.
2. Les trois images tiraient leur `alt` du script : le texte français est
   maintenant aussi en dur dans le HTML, comme tout autre texte visible du site.
3. Une projection de population était à l'indicatif (« doit doubler ») ; corrigée
   au conditionnel.
4. Le `README.md` décrivait un état périmé — 48 entrées au registre au lieu de 64,
   et trois chantiers annoncés comme restants alors qu'ils étaient soldés.

**Trois points restent ouverts, dont un seul demande un arbitrage :**

- **La longueur du parcours** (F) — environ 13 900 mots, une heure de lecture,
  73 000 px de défilement sur mobile. La checklist prévoit d'envisager ici un
  sommaire d'entrée ou un découpage. **Décision éditoriale à prendre.**
- **Le sort des notes internes** (G) — `NOTES-*.md` et `GENESE.md` sont publics par
  défaut, sans que ce choix ait jamais été tranché explicitement.
- **Un lien source en 503** (E) — panne côté NOAA, pas une erreur du site. À
  retester avant lancement.

Le poids des images (E) est un écart assumé et documenté, pas un point ouvert :
recompresser le calendrier cosmique produirait une œuvre dérivée soumise au
partage à l'identique.

---

## A. Intégrité éditoriale (le plus important)

- [x] Aucune donnée illustrative présentée comme réelle. Si une donnée est
      schématique, c'est écrit à côté.
      → Le seul graphique utilise de vraies séries (GISTEMP, NOAA NCEI), et son bloc méthode est construit depuis le `meta` du fichier de données : il ne peut pas diverger de ce qui est tracé.
- [x] Chaque chiffre a une source identifiable.
      → 64 entrées au registre, toutes citées — vérifié : zéro entrée orpheline. Chaque section porte sa liste en pied.
- [x] Chaque superlatif est **borné** par son échelle (« depuis les mesures
      directes », « depuis 1950 »), jamais nu.
      → 35 occurrences relevées automatiquement, toutes bornées ou rhétoriques. Deux sont bornées dans le texte lui-même : « le record depuis 2015, pas un record de tous les temps » et « depuis les mesures directes ».
- [x] Distinction observé / projeté respectée : indicatif pour ce qui est mesuré,
      conditionnel pour ce qui est modélisé.
      → Contrôle automatique des horizons futurs sans marqueur conditionnel : un seul écart trouvé, « doit doubler » corrigé en « devrait doubler ». Le journal des révisions garde trace d'un écart plus ancien, sur El Niño.
- [x] Les études très récentes sont présentées comme telles (« une étude
      récente », pas « la science a établi »), sans leur prêter un consensus
      qu'elles n'ont pas encore.
      → Aucune occurrence de « la science a établi », « il est prouvé » ou équivalent. Foster & Rahmstorf et Kong et al. sont attribués nommément, avec les réserves de leurs auteurs.
- [x] Aucune formule interdite : pas de « jamais vu en 1000 ans », pas
      d'analogies trompeuses (« hiver nucléaire »), pas de comptes de morts sortis
      de leur contexte.
      → Zéro exclamation. Six occurrences du registre catastrophiste, toutes dans des passages qui le refusent ou qui emploient « effondrement » au sens technique de l'AMOC. Aucun compte de morts : les 25 000 décès en Europe ont été écartés faute de source primaire.
- [x] Les plaidoyers sont identifiés comme tels (ex. le texte WRI).
      → `wri_dasgupta2026` est le seul `advocacy` du registre et s'affiche « plaidoyer ». `commentary` et `advocacy` sont distincts depuis le 18 août 2026.
- [x] Les solutions ne sont jamais présentées comme substituts à la réduction des
      émissions.
      → La section `s-nature` le dit explicitement : « jamais un substitut, sous peine de devenir un alibi plutôt qu'une obligation ».
- [x] Relecture « avocat du diable » : un climatosceptique de bonne foi peut-il
      démonter une phrase ? Si oui, c'est cette phrase qu'il faut corriger.
      → Faite le 18 août 2026, section par section ; cinq corrections en sont sorties, dont quatre figurent au journal des révisions. Les objections les plus fortes sont hébergées par le site lui-même — l'Optimum médiéval, le PETM, « on ne savait pas encore assez ».

---

## B. Bilinguisme

- [x] Toutes les sections existent en FR et EN.
      → 227 clés utilisées dans le HTML, toutes présentes en `fr` et `en` — aucune orpheline.
- [x] Le basculement de langue conserve la position dans la page.
      → Vérifié à 6 000 px de défilement : écart de 125 px sur une page de 51 000, dû au texte anglais plus court. Le lecteur reste dans la même section.
- [x] Les contenus interactifs (panneaux de la timeline, notes du graphique,
      libellés de boutons) basculent aussi.
      → Timeline, registre, notes du graphique, bloc méthode, journal des révisions et libellés de boutons basculent tous — vérifié dans le navigateur.
- [x] `lang` du document change avec la langue sélectionnée.
      → `document.documentElement.lang` passe de `fr` à `en`, et `document.title` de « Point de départ » à « Starting Point ».
- [x] Les métadonnées bibliographiques ne sont **pas** traduites (normal).
      → Voulu et documenté : seuls les champs `note` et les libellés d'interface suivent la langue.
- [x] Aucun texte codé en dur qui échapperait au système de traduction.
      → Le seul texte non traduit par `I18N` est le bloc `<noscript>`, écrit en dur dans les deux langues — le script n'y tourne pas, c'est la seule solution.

---

## C. Droits et attribution

- [x] Chaque image a une licence vérifiée et documentée.
      → Trois images : calendrier cosmique (CC BY-SA 3.0, Efbrazil/Wikimedia), photo Poland (domaine public, USGS), spirale (NASA SVS). Licences vérifiées et documentées.
- [x] Chaque crédit exigé est affiché **au point d'usage**.
      → Les trois `figcaption` portent leur crédit, lien de licence compris pour le calendrier. Le registre les double sans les remplacer.
- [x] Aucune image sous licence commerciale (Shutterstock et assimilés) réutilisée
      sans licence.
      → Aucune. Les trois visuels sont en licence libre ou dans le domaine public.
- [x] Citations de texte : courtes, attribuées (auteur, œuvre, année).
      → Les extraits de Sagan portent auteur, œuvre et année. Reste P2.3 du backlog : relire leur longueur au regard du droit de citation.
- [x] Vidéos externes : liées, pas ré-hébergées.
      → Une seule vidéo, celle d'Ératosthène, en lien sortant depuis le registre.

---

## D. Accessibilité

- [x] Contraste suffisant du texte sur le fond sombre (viser WCAG AA).
      → 43 combinaisons couleur/fond mesurées avec composition alpha correcte : toutes au niveau AA. La marge est mince — la plus faible est à 4,56 pour un seuil de 4,5.
- [x] Toutes les images ont un `alt` descriptif — décrivant ce que l'image
      montre, pas juste son titre.
      → Oui, et depuis le 28 août 2026 le texte français est aussi en dur dans le HTML : l'`alt` ne dépend plus du script, conformément à la convention de repli du projet.
- [x] Les graphiques ont une alternative textuelle : ce que la courbe montre,
      en une phrase, pour qui ne peut pas la voir.
      → `sn_chart_alt` décrit en une phrase ce que montrent les deux courbes, creux de 2016 compris.
- [x] Navigation au clavier possible (boutons, timeline, bascule de langue).
      → 184 éléments focalisables, tous avec un nom accessible. La lightbox déplace le focus à l'ouverture et le rend à l'élément d'origine à la fermeture ; Échap ferme.
- [x] `prefers-reduced-motion` respecté (starfield, animations, spirale).
      → Deux blocs de règles, dont un universel `*` qui neutralise animations et transitions.
- [x] Hiérarchie de titres cohérente (un seul h1, pas de niveau sauté).
      → Un seul `h1`, puis 15 `h2`, 24 `h3`, 5 `h4` — aucun niveau sauté.
- [x] Le rail de navigation a des libellés accessibles, pas seulement des points.
      → 16 liens, tous avec `aria-label` et `data-label`.

---

## E. Technique et performance

- [x] Le site s'affiche correctement sur mobile (le parcours est long : vérifier
      le défilement, les graphiques, les tableaux comparatifs).
      → Testé à 375 px : aucun défilement horizontal, rail masqué, un seul élément décoratif déborde sans provoquer de défilement.
- [x] Poids des images optimisé (formats modernes, dimensions adaptées).
      → **Écart assumé.** 3,3 Mo au total, dont 2,3 Mo pour la grande version du calendrier, chargée seulement au clic ; 980 Ko suffisent à parcourir la page. Recompresser produirait une œuvre dérivée soumise au partage à l'identique (CC BY-SA 3.0).
- [x] Aucune erreur en console.
      → Aucun message au chargement, ni en français ni en anglais.
- [x] Aucun lien mort — vérifier tous les liens sortants.
      → 64 liens testés. 63 répondent. **Un seul échec, côté serveur** : la page NOAA NCEI du contenu thermique renvoie un 503 « maintenance downtime or capacity problems », confirmé dans un vrai navigateur. L'URL est la bonne. À retester avant lancement.
- [x] Le site fonctionne sans JavaScript pour le contenu essentiel, ou dégrade
      proprement.
      → Dégrade proprement : `.reveal` est forcé visible et un bloc `<noscript>` bilingue annonce précisément ce qui manquera (graphique, frises, registre, sources, bascule de langue). Le texte narratif, lui, reste lisible.
- [x] `<title>`, `<meta description>`, et une image de partage (Open Graph)
      corrects : c'est ce qui s'affichera quand quelqu'un partagera le lien.
      → Complétés le 28 août 2026 : `og:url` manquait et `og:image` était en chemin relatif, que la plupart des robots ne résolvent pas. Les deux sont désormais absolus — et à changer ensemble si le site déménage.
- [x] Favicon.
      → Le point bleu pâle, en SVG inline dans une `data:` URI — aucun fichier ni requête supplémentaire.

---

## F. Cohérence du parcours

- [x] L'ordre des sections raconte bien le zoom avant (cosmos → intime).
      → Cosmos, Terre, paléoclimat, Holocène, calendrier, accélération, registre, données, eau, bascules, infrastructures, spirale, corps, nature, futurs. Le resserrement est continu.
- [x] Aucune section ne casse le ton (ni alarmiste, ni promotionnelle).
      → Aucune injonction au lecteur, aucune exclamation, aucun appel à l'action. Les recommandations des auteurs cités — plans canicule, Accord de Paris — sont délibérément laissées de côté.
- [x] Les renvois croisés entre sections sont cohérents.
      → Sept renvois vérifiés un par un : chacun désigne une section qui existe et dit bien ce qu'on lui fait dire.
- [x] La longueur totale reste tenable : un lecteur qui arrive doit sentir qu'il
      peut aller au bout. Si le parcours devient trop long, envisager un sommaire
      d'entrée ou un découpage en pages.
      → **Le seul point qui demande un arbitrage.** Environ 13 900 mots, une heure de lecture, 73 000 px de défilement sur mobile — dont 3 950 mots pour l'appareil documentaire. La checklist prévoit ici d'envisager un sommaire d'entrée ou un découpage en pages. Décision éditoriale, non tranchée.
- [x] La fin laisse le lecteur avec quelque chose à faire ou à penser, pas
      écrasé.
      → `s-fork` se termine sur « c'est là que commence tout le reste », après avoir chiffré l'écart entre les futurs — pas sur un pronostic.

---

## G. Avant de rendre le dépôt public

- [x] Aucune donnée personnelle, clé ou identifiant dans l'historique Git.
      → Historique complet passé au crible : aucune clé, aucun jeton, aucun mot de passe. Le seul e-mail est celui de l'auteur comme signataire des commits, ce qui est normal.
- [x] `README.md` à jour (l'état décrit correspond à la réalité).
      → Il ne l'était pas : il annonçait 48 entrées au registre au lieu de 64 et listait trois chantiers soldés depuis. Remis à jour le 28 août 2026, avec l'état de cette checklist.
- [x] Licence du projet définie (code et contenu peuvent différer — envisager
      MIT pour le code, Creative Commons pour le contenu).
      → MIT pour le code (`LICENSE`), CC BY 4.0 pour le contenu (`LICENSE-CONTENT.md`), tranché le 18 août 2026.
- [x] Les fichiers de notes internes (`NOTES-*.md`, `GENESE.md`) : décider s'ils
      restent dans le dépôt public. Argument pour : ils montrent la démarche, ce
      qui sert la thèse du site. Argument contre : ils contiennent des
      formulations de travail et des réserves internes.
      → **Non tranché.** Les `NOTES-*.md` et `GENESE.md` sont dans le dépôt public depuis l'origine. Ils montrent la démarche, ce qui sert la thèse ; ils contiennent aussi des formulations de travail et des réserves internes. Décision à prendre explicitement plutôt que par défaut.