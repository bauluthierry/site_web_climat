# Backlog — Point de départ

Travaux restants, **ordonnés par impact**, pas en vrac. Chaque bloc est
autosuffisant : il peut être confié tel quel à une session de travail.

Règle de priorisation : ce qui met le site en contradiction avec son propre
cadre éditorial passe avant tout le reste. Un site qui prêche la rigueur des
données ne peut pas afficher longtemps des données illustratives.

Second critère, pour le contenu : **ce qui éclaire la thèse passe avant ce qui
l'illustre.** Expliquer pourquoi l'écart savoir-agir persiste, ou montrer qu'il
peut se refermer, vaut plus qu'un exemple de plus de ses conséquences.

**Ordre retenu le 15 novembre 2026 : lancer d'abord (P2), écrire ensuite (P1).**
Chaque nouvelle section rouvre une partie de `CHECKLIST-qualite.md` ; ajouter
du contenu avant le lancement repousse le lancement d'autant.

État au 15 novembre 2026 : **tout le P0 est fait**, ainsi que P1.1, P1.2 et la
section « corps humain » (voir « Fait », en bas). Les blocs P1.3 à P1.8 et le P3
nouveau viennent des treize notes versées le 14 novembre 2026 (commit `f55278d`).

---

## P0 — Dette qui contredit le cadre éditorial

Rien d'ouvert. Voir « Fait ».

---

## P1 — Contenu manquant

### Ce qui vaut pour tous les blocs issus des notes de novembre

- **Des sources sont dites « déjà au registre » sans y être.** Les notes
  l'affirment du Planetary Health Check 2026, de State of the Climate 2025 (AMS)
  et des 23 ZJ de Carbon Brief. Le registre ne contient aucun des trois (de
  Carbon Brief, seulement l'explicatif El Niño, `carbonbrief_elnino2026`).
  Vérifier dans `assets/data/sources.js` avant chaque citation.
- **Hansen 2026 est écarté** depuis le 28 août 2026, et le journal des révisions
  le dit. `NOTES-ocean.md` §3d et §9 le citent comme « déjà au registre » : il ne
  rentre pas par cette porte.
- **Collision d'identifiant :** `steffen2015` désigne déjà la Grande
  Accélération. Les limites planétaires (Steffen et al. 2015, *Science*)
  demandent un autre identifiant, par exemple `steffen2015_pb`.
- **« La section accélération » des notes** = le bloc Foster & Rahmstorf dans
  `s-signal`, pas `s-accel` (qui traite de la Grande Accélération de 1950).
- **Les notes sur les centres de données**, auxquelles renvoient `NOTES-politiques.md`
  et `NOTES-nordhaus.md` pour le « verrouillage physique », **n'existent pas**
  dans `docs/`. Ne pas écrire ce renvoi sans matériau.
- **Insérer une section** oblige à renuméroter les `eyebrow` suivants, à ajouter
  l'entrée au `.rail` (avec sa clé `I18N` `rail_*`), et à mettre à jour la liste
  des sections de `CLAUDE.md`.

### P1.3 · Section « Pourquoi ça ne bouge pas » (nouvelle)
Le site documente l'écart entre savoir et agir (le registre, de Foote au PNUE)
mais n'en démonte jamais la machinerie. Trois notes fournissent ce « pourquoi »,
et forment ensemble un catalogue de mécanismes du blocage :
- **par les intérêts** — les subventions aux carburants fossiles : environ
  130 tentatives de réforme chez les 21 plus gros subventionneurs (2016-2023),
  70 % effondrées en moins d'un an, plus de 90 % en trois ans. Le mécanisme :
  un coût visible tous les jours contre un bénéfice diffus et futur.
  → `NOTES-politiques.md`
- **par un paramètre** — le taux d'actualisation de DICE (4,25 %) contre celui
  de Stern (1,4 %) : même physique, seize fois d'écart sur ce qu'il est
  rationnel de dépenser. Un choix éthique exprimé comme un résultat technique.
  → `NOTES-nordhaus.md`
- **par la procédure** — la règle du consensus à la COP31 (plus de 160 points à
  l'ordre du jour, n'importe quelle partie peut bloquer). Pas de complot : une
  règle de décision. → `NOTES-cop31-ostrom.md` §1-4
- **puis la réponse : Ostrom.** La tragédie des communs de Hardin découle de ses
  prémisses, pas d'une loi ; Ostrom a observé des communs qui tiennent depuis des
  siècles, et plaidé une gouvernance polycentrique pour le climat.
  → `NOTES-cop31-ostrom.md` §5

**Placement :** entre « Le corps » (`s-body`) et « L'optimisme exigeant »
(`s-nature`). Une seule insertion, en fin de page : `s-nature` passe à 14,
`s-fork` à 15. La section prépare `s-nature` — la polycentricité d'Ostrom
rejoint les cas locaux qui y figurent déjà.

**À lire avant d'écrire (sources primaires) :** l'éditorial de Mahdavi & Ross
(*Science* 393, 845, 2026 — payant, connu seulement par Mongabay) ; Stechemesser
et al. 2024 (le pendant positif : ce qui a marché) ; la conférence Nobel de
Nordhaus (2018) et sa réponse à Stern (*JEL*, 2007) ; la conférence Nobel
d'Ostrom (2009) et ses deux textes sur le climat (2009, 2010). Les chiffres de
Nordhaus viennent d'un article critique (PERI, UMass, 2018, auteurs à vérifier) :
les recouper sur les versions de DICE, dont les paramètres ont changé.

**Garde-fous (non négociables, repris des trois notes) :**
- Section la plus exposée du site : **décrire les mécanismes, ne jamais
  recommander une politique.** La tarification carbone est un sujet partisan au
  Canada ; la laisser de côté dans un premier temps.
- Mahdavi & Ross est un **éditorial** : type `commentary`, pas `article`.
- **La nuance de Kuehl (IISD) est obligatoire :** protéger les ménages d'une
  flambée des prix peut se justifier ; la critique vise l'aide universelle et
  sans horizon. Ne jamais écrire que les électeurs sont irrationnels.
- **Ne pas faire de Nordhaus un méchant.** Il a fondé le champ et plaidé pour une
  taxe carbone toute sa vie. Sa mort (30 octobre 2026) n'est pas une accroche :
  une mention de ses dates suffit. Décrire le désaccord avec Stern, ne pas
  l'arbitrer, ni suggérer que l'actualisation est illégitime en soi.
- **Ne pas vendre Ostrom comme une consolation :** ses cas sont de petite
  échelle ; c'est « une indication d'où regarder », pas une preuve.
- Ne pas traiter « maintenir 1,5 °C à portée » comme de l'hypocrisie : c'est un
  nœud juridique (l'institution ne peut pas renier son texte fondateur).
- La grille « régime climatique contre les huit principes d'Ostrom » est une
  **interprétation personnelle** : l'étiqueter comme telle, ou citer une
  littérature qui fait l'exercice. Ne jamais l'attribuer à Ostrom.
- Aucun chiffre du communiqué COP31 ne va sur le site sans sa source primaire
  (AIE, IRENA, décision de Bakou). La baisse « ~4 °C → 2,6 °C » n'est attribuée
  à aucune cause unique sans source.
- « Communs / commons », « polycentrique / polycentric » : termes techniques, ne
  pas les paraphraser en EN.

**Décision de l'auteur (15 novembre 2026) :** la petite-fille figure dans le
texte (Nordhaus §5), comme « ma petite-fille » et rien de plus : ni prénom, ni âge,
ni aucun détail qui permette de l'identifier.

**Matériau COP31 à reprendre une fois la conférence close (20 novembre 2026) :**
la COP elle-même donne la meilleure illustration du mécanisme « par la
procédure ». Le président de la COP31, le ministre turc Murat Kurum, a ouvert la
conférence en disant qu'il est clair, au-delà de tout doute raisonnable, que le
monde dépassera 1,5 °C (AP, 9 novembre 2026). Dans le même temps, selon Climate
Home News (14 novembre 2026, sources anonymes), le groupe arabe mené par l'Arabie
saoudite a contesté la rigueur du rapport du PNUE sur le dépassement — au motif
qu'il ne serait pas revu par les pairs — pour le tenir hors de la décision
politique finale ; ses auteurs répondent que la relecture a suivi la pratique du
GIEC, à l'examen par les gouvernements près. Le savoir n'est donc pas contesté
sur le fond, mais sur son admissibilité dans le texte. Garde-fous : l'objection
saoudienne n'est connue que par des sources anonymes, la rapporter comme telle ;
attendre le texte final adopté, qui seul dira si le rapport y est cité ; ne rien
en tirer pour `f_igcc`, qui reste attribuée au PNUE.
Sources : <https://www.pbs.org/newshour/science/cop31-climate-summit-begins-after-disastrous-year-of-extreme-weather>,
<https://www.climatechangenews.com/2026/11/14/scientists-defend-un-overshoot-report-after-saudi-led-push-to-sideline-it-at-cop31/>.

**Fait quand :** la section existe en FR + EN, numérotée et dans le `.rail` ;
chacun des mécanismes cite sa source primaire lue ; la nuance de Kuehl et la
limite d'échelle d'Ostrom figurent dans le texte ; les sections suivantes sont
renumérotées et `CLAUDE.md` mis à jour.

### P1.4 · Le registre : « les économistes aussi » (ligne au `LEDGER`)
Toutes les lignes du registre sont des physiciens et des climatologues. Nordhaus
modélisait le problème dès les années 1970 : le savoir avait déjà traversé vers
la discipline qui conseille les gouvernements. Une ligne, et la thèse gagne une
discipline. → `NOTES-nordhaus.md` §6
**Garde-fous :** dater la ligne par une publication de Nordhaus des années 1970,
lue et vérifiée — pas par sa biographie. Aucune mention de son décès. Le champ
`kind` de l'entrée vaut `"read"`.
**Fait quand :** la ligne figure dans `LEDGER` en FR + EN, avec sa référence
complète au registre et le bon libellé de lien.

### P1.5 · Montréal et l'ozone dans « L'optimisme exigeant »
Le Planetary Health Check 2026 signale deux limites sur neuf qui s'améliorent,
dont l'ozone stratosphérique. C'est le Protocole de Montréal : la seule fois où
un problème planétaire a été identifié, négocié, traité, et sa guérison
mesurée. Sur un site dont la thèse est l'écart savoir-agir, c'est **la preuve
que l'écart peut se refermer**. → `NOTES-ocean.md` §7
**Garde-fous :** dire pourquoi ce n'est pas transposable tel quel au carbone
(peu de substances, peu de producteurs, des substituts, pas d'enjeu au cœur de
l'économie) — une preuve de principe, pas un modèle. Sourcer la guérison de
l'ozone auprès de l'évaluation scientifique OMM/PNUE, pas d'un communiqué. La
citation de Rockström (« nous avons les connaissances, la capacité et les
solutions… ») n'entre qu'avec sa source exacte.
**Fait quand :** le cas figure dans `s-nature` en FR + EN, avec sa limite de
transposition dans le texte et sa source primaire au registre.

### P1.6 · Le signal par un second chemin (compléments de `s-signal`)
Deux sources solides renforcent la distinction signal/bruit, sans insertion de
section :
- **OSR10** (Copernicus, 30 septembre 2026, revu par les pairs dans *State of
  the Planet*) : neuvième année consécutive de record de chaleur océanique ;
  rythme de réchauffement de l'océan doublé en vingt ans.
  → `NOTES-copernicus-osr10.md` §3a
- **OMM** (*Bulletin* vol. 75 n° 2, 6 novembre 2026) : déséquilibre énergétique
  de la Terre d'environ 0,9 W/m², soit environ 0,4 % de l'énergie solaire
  absorbée ; plus de 90 % de l'excédent va à l'océan. Seule la chaleur
  océanique donne la valeur absolue du déséquilibre.
  → `NOTES-wmo-eei.md` §1-4
- **La convergence :** Foster & Rahmstorf (températures de surface,
  statistique) et l'OMM (énergie accumulée, comptabilité) n'ont aucun instrument
  en commun et concluent tous deux à une accélération.

**Garde-fous :**
- **Le creux de 2016 reste visible et nommé.** « Neuf records consécutifs »
  désigne 2017-2025 et lui est compatible ; la phrase de la note selon laquelle
  l'océan « n'a pas reculé une seule fois » ne l'est pas. Ne pas l'écrire.
- Donner l'incertitude avec le 0,9 W/m² (0,2 à 0,45 W/m² selon la méthode).
- Le ~14,5 ZJ/an de la note est une dérivation, pas une donnée de l'OMM : ne pas
  l'utiliser sans le recouper sur NOAA/NCEI ou Cheng et al.
- Pas de comparaison en bombes atomiques. 39 ou 40 fois l'énergie humaine,
  « produite » ou « consommée » : vérifier dans l'OSR10 avant d'en écrire une.
- La baisse d'albédo n'a pas d'attribution réglée (nuages, surface, aérosols) ;
  la synthèse de l'OMM n'est pas une découverte.
- Les deux erreurs listées en `NOTES-wmo-eei.md` §6 ont été commises en
  conversation, jamais publiées : **elles n'entrent pas au journal des
  révisions**, qui ne porte que les corrections d'affirmations de la page.

**Fait quand :** les deux apports figurent dans `s-signal` en FR + EN, chacun
avec sa citation `[[cite:id]]` ; `osr10` et `wmo_eei2026` sont au registre avec
leur référence complète (DOI de l'OSR10 compris) ; le creux de 2016 est toujours
mentionné.

### P1.7 · Deux encadrés de méthode, prêts sans nouveau chiffre
- **Le « partly » qui disparaît** (`s-signal`). Le même résultat sur la
  cryosphère, 12-13 novembre 2026, à trois étages : l'article (*Science*,
  « accelerating and **partly** irreversible loss »), les communiqués (PIK, SRC),
  un agrégateur (« There May Be No Going Back »). Le qualificatif qui porte la
  nuance est celui qui s'évapore. → `NOTES-cryosphere-sos.md` §2
- **2,6 °C, deux lectures** (`s-fork`). Le même chiffre est un progrès face aux
  ~4 °C d'avant Paris et un échec face au 1,5 °C. La base de référence est
  l'argument. `s-fork` affiche déjà ≈ 2,6 °C. → `NOTES-cop31-ostrom.md` §2

**Garde-fous :** montrer chaque étage sans accuser personne (le communiqué fait
son métier, l'agrégateur amplifie sans inventer) ; vérifier que la formule
« partly irreversible » figure bien dans l'article ou son résumé publié, pas
seulement dans un communiqué ; Gizmodo entre au registre en type `media`,
explicitement comme pièce de l'encadré. Les deux lectures du 2,6 °C sont
présentées comme également honnêtes. `s-fork` a été refondue le 4 septembre :
la remarque de la note sur un cadrage « +1,5 / +3 °C périmé » est déjà soldée.
**Fait quand :** les deux encadrés existent en FR + EN, avec leurs sources au
registre, sans aucun chiffre sur l'ampleur du dépassement cryosphérique.

### P1.8 · Section océan « Ce qui a encaissé les coups » (nouvelle)
L'océan est le personnage caché de presque toutes les sections (le signal, El
Niño, l'AMOC, Gravelines, l'anchois, les coraux) et n'a pas de section à lui. Il
absorbe plus de 90 % de l'excédent de chaleur et environ un quart du CO₂ émis :
tout ce que nous avons vécu correspond à la part qu'il n'a pas absorbée.
→ `NOTES-ocean.md` (thèse), `NOTES-copernicus-osr10.md` (chiffres : niveau de la
mer, acidité +17 % depuis 1985, trois épisodes de blanchiment 21 % → 68,2 % →
84,4 %, Arctique), `NOTES-wmo-eei.md` (répartition de l'énergie).
**Placement :** après « L'eau » (`s-water`), option A de la note. Renumérote six
sections (09 → 14 deviennent 10 → 15 ; 16 si P1.3 est fait avant).
**Pourquoi en dernier :** elle illustre plus qu'elle n'explique, coûte la plus
grosse renumérotation, et P1.6 en tire déjà le meilleur sans insertion.
**Avant d'écrire :** rapatrier le rapport complet du Planetary Health Check 2026
(pas le communiqué) ; retrouver la référence de l'étude ETH Zurich (*Nature
Climate Change*) sur le puits de carbone de 2023 ; sourcer les 90 % et ~25 %
auprès du GIEC ; vérifier chaque chiffre dans l'OSR10 (deux écarts déjà repérés :
39 ou 40 fois ; 0,32 ou 0,41 °C/décennie en Méditerranée). **À vérifier :**
l'annonce de l'acidification comme septième limite franchie pourrait dater du
Planetary Health Check **2025** et non de 2026.
**Garde-fous (`NOTES-ocean.md` §5, `NOTES-copernicus-osr10.md` §4) :** ne jamais
écrire que l'océan « sature » ou « est plein » ; le creux d'absorption de 2023
est une année, pas une tendance ; ne pas fondre chaleur, carbone et oxygène en
un seul « l'océan va mal » ; « transgressée » ne veut pas dire « effondrée » ; le
cadre des limites planétaires est un cadre d'évaluation discuté, pas une mesure
physique ; la hausse des blanchiments depuis 1998 doit mentionner l'amélioration
de la détection ; chaque chiffre avec sa fenêtre temporelle. Le Daily Mail et
IBTimes ont servi au repérage : **ne pas les citer**.
**Fait quand :** la section existe en FR + EN, numérotée et dans le `.rail`,
sources primaires au registre, renvois depuis les sections qu'elle relie ;
`CLAUDE.md` mis à jour.

---

## P2 — Qualité et robustesse (avant lancement)

### P2.1 · Repasser la checklist qualité sur ce qui a changé
`CHECKLIST-qualite.md` a été passée intégralement le 28 août 2026 (commit
`762bfd3`). Cinq commits de contenu ont suivi : refonte de la clôture après le
rapport du PNUE, registre fermé sur 2026, coraux des Galápagos, prévision El Niño
vérifiée, cascade de l'anchois. **Repasser les lignes que ces changements
touchent** — sources, bilinguisme, conditionnel/indicatif, registre sans
orpheline — puis retirer `<meta name="robots" content="noindex">`.
**Fait quand :** chaque ligne concernée porte le résultat de son nouveau
contrôle, daté.
**État au 15 novembre 2026 :** repassée — voir « Second passage » en tête de la
checklist. Tout ce qui se mesure passe, et les quatre décisions de l'auteur sont
prises le jour même : « selon le PNUE » dans la clôture, « monospécifique » pour
la pêcherie (les deux inscrits au journal des révisions), pas de sommaire pour
l'instant, notes maintenues publiques. Restent deux points à suivre (le pic
d'El Niño à repasser au passé, le lien Gutenberg à retester), qui ne bloquent pas
le lancement. **P2.1 est soldé.** `noindex` retiré le 28 novembre 2026, après
P2.2 et P2.3 : le site est lancé.

### P2.2 · Droits d'images
Vérifier la licence de chaque visuel. Rappel : les photos de l'article WRI sont
créditées Shutterstock — **ne pas réutiliser**. Chercher des équivalents libres
pour Medellín et Kigali si des visuels sont ajoutés.
**Fait quand :** chaque image a une licence vérifiée et un crédit affiché.
**État au 15 novembre 2026 :** licences vérifiées sur les pages d'origine — voir
« P2.2 et P2.3 » dans la checklist. Les trois images sont réutilisables et
créditées au point d'usage. La question d'attribution de la photo de
l'affaissement est tranchée le 28 novembre 2026 : on lie la page qui crédite
Ireland et on signale que l'USGS crédite aussi Poland. **Soldé.**

### P2.3 · Citation de Sagan en ouverture
Les extraits de *Pale Blue Dot* sont courts et attribués, ce qui est l'usage
normal. Vérifier tout de même la longueur totale citée et garder l'attribution
visible (auteur, œuvre, année). En cas de doute, réduire plutôt qu'étendre.
**État au 15 novembre 2026 :** 18 mots en anglais, en deux fragments, sur un
passage de plusieurs paragraphes ; attribution visible et liée au registre. La
longueur tient. La version française est notre traduction, signalée « trad.
libre » depuis le 28 novembre 2026. **Soldé.**

---

## P3 — Évolutions souhaitables (pas urgentes)

### P3.1 · Méthane : la détection ne vaut que par la règle
La boucle de la toute première discussion du projet (GENESE §3-4) se referme :
la Californie oblige à réparer les fuites des sites d'enfouissement détectées
par satellite, la Commission européenne envisage de reporter d'un an les
dispositions sur les importations de son règlement méthane. Même technologie,
deux directions : la technologie n'est pas le facteur limitant.
→ `NOTES-methane-ghgsat.md`, `NOTES-reactions.md` §2
**Point à trancher d'abord :** le site n'a **aucune section méthane** — le mot
n'apparaît pas dans la page. Ce n'est donc pas un complément mais une place à
trouver : encadré dans la section de P1.3 (le plus économique), ou section à
part.
**Pourquoi P3 :** chiffres de flotte GHGSat datant probablement de la COP30
(novembre 2025) et incohérents entre eux (12 ou 16 satellites) ; report européen
« à l'étude », pas adopté ; règle californienne (CARB) et rapport GHGSat sur les
sites d'enfouissement à retrouver à la source.
**Garde-fous :** « la Commission envisage », jamais « l'UE a reporté », tant que
ce n'est pas acté ; documents GHGSat étiquetés matériel d'entreprise ; présenter
les deux lectures du résultat sur les sites d'enfouissement sans trancher ; ni
« héros du méthane » ni « greenwashing » ; la sécurité énergétique est un vrai
conflit d'objectifs, pas un prétexte.
**Fait quand :** le contraste Californie / Europe figure sur le site en FR + EN,
chaque fait vérifié et daté à sa source primaire.

### P3.2 · Bruce Power, troisième cas de `s-infra`
Février 2025, centrale Bruce (Ontario) : des millions d'aloses attirées par le
rejet thermique de la centrale submergent les prises d'eau, un réacteur arrêté.
Cas canadien, sourcé par plus de 1 200 pages de documents réglementaires, et
motif nouveau : l'infrastructure fabrique les conditions de sa propre
vulnérabilité. → `NOTES-bruce-power.md`
**Garde-fous :** « à l'intersection d'un climat qui change et d'un écosystème
artificiel créé par l'installation », jamais « à cause du changement
climatique » ; garder « aucun risque pour la sécurité publique » (CCSN) ; citer
la Saugeen Ojibway Nation, ne pas parler à sa place ; lire le rapport
environnemental 2025 de Bruce Power pour donner la version de l'exploitant.
Images Inspired Planet : licence non vérifiée, ne pas les utiliser en l'état.
**Fait quand :** le cas figure dans `s-infra` en FR + EN, avec CBC et le rapport
de l'exploitant au registre.

### P3.3 · El Niño : l'Atlantique calme et Polo (bloqué par une date)
Une saison atlantique record de calme pendant le plus fort El Niño : une
prédiction vérifiée, qui sera retournée contre la science. Polo, troisième
intensification la plus rapide du Pacifique est : le motif de la vitesse
appliqué aux cyclones. → `NOTES-atlantique-calme.md`, `NOTES-polo-intensification.md`
**Bloqué jusqu'à :** la fin de la saison atlantique (30 novembre 2026) et son
bilan NHC — les chiffres de la note datent de la mi-septembre, la saison a pu
changer depuis ; le rapport post-événement du NHC sur Polo, pour figer ses
chiffres.
**Garde-fous :** une cause, deux symptômes — jamais « l'Atlantique calme annonce
des records dans le Pacifique » ; deux causes dans l'Atlantique (cisaillement et
poussière saharienne) ; la direction a été prédite, pas l'amplitude ; Polo est
resté au large, ne pas en faire une catastrophe ; aucune attribution de Polo au
réchauffement sans étude d'attribution ; sourcer la tendance à l'intensification
rapide dans la littérature avant d'écrire.
**Correction à faire au passage :** `NOTES-2026-08-12.md` §2d présente le RONI
comme une nuance ; c'est devenu l'indice standard (`NOTES-atlantique-calme.md` §7).
**Fait quand :** les deux cas figurent dans le bloc ENSO de `s-tipping` en
FR + EN, chiffres pris aux sources NHC/NOAA.

### P3.4 · Composant « émissions par pays »
Total, par habitant, cumulé : trois classements du même monde (EDGAR 2026,
CC BY 4.0). Le Canada, à 19,5 t/habitant, passe devant les États-Unis : le genre
de chiffre qu'un site québécois a intérêt à afficher lui-même.
→ `NOTES-emissions-par-pays.md` §4, qui sert de spec.
**Session de plomberie,** à ne pas mélanger avec une session de contenu.
**Prérequis :** la série cumulée depuis 1850 (Global Carbon Project) n'est pas
encore sourcée ; vérifier le périmètre (avec ou sans usage des terres) de la
série EDGAR retenue.
**Garde-fous :** barres triées, pas de treemap pour un taux ; filtre des
territoires de moins d'un million d'habitants activé par défaut sur l'onglet
par habitant ; données figées en `.js` avec bloc `meta`, comme
`signal-bruit.js` ; attribution EDGAR reproduite telle quelle ; nuance québécoise
seulement si elle est sourcée, et jamais comme échappatoire.
**Fait quand :** les trois onglets fonctionnent en FR + EN, hors ligne, avec
l'attribution et la note de périmètre sous le composant.

### P3.5 · La cryosphère chiffrée (bloqué par l'accès à l'article)
Su et al., *Science*, 12 novembre 2026 : les quatre variables de la cryosphère
hors de l'espace de fonctionnement sûr. L'encadré de méthode est en P1.7 ; ce
bloc-ci porte le reste. → `NOTES-cryosphere-sos.md`
**Bloqué :** aucun communiqué ne donne de seuil ni de valeur. Sans l'article,
le site ne peut dire que *qu'*il y a dépassement, pas de combien. Obtenir le
texte (accès institutionnel, ou tiré à part demandé à l'auteur — démarche de
l'auteur du site).
**Garde-fous :** aucune quantité sans l'article, et aucun chiffre de cryosphère
pris ailleurs pour combler ; garder le « partly » ; une limite planétaire est un
jugement de précaution, ni une mesure ni un arbitraire (parallèle avec le taux
d'actualisation de P1.3) ; citer la critique académique du cadre avec des
références ; « perte engagée » n'est pas « perte survenue » ; pas d'attribution
des inondations au Népal sans étude ; carbone suie : distinguer l'effet de dépôt
sur la glace (robuste) du forçage global (incertain).
**Fait quand :** l'article est lu et la section (ou le complément) écrite en
FR + EN, chaque quantité citée à l'article.

### P3.6 · « Pendant ce temps » — la réponse sociale (bloqué par une décision)
Six semaines de 2026 : *Science* juge les subventions fossiles « la pire
politique énergétique », 45 000 à 60 000 personnes demandent la même chose à
Bruxelles, la Commission envisage de reporter son règlement méthane. La thèse en
direct. → `NOTES-reactions.md`
**Décision à prendre d'abord :** le périmètre. Une section « Europe », nommée
honnêtement, ou une section « monde » qui couvre aussi contentieux, Sud,
mouvements autochtones et contre-mobilisations (§6.6, §7).
**Garde-fous (§6, à lire avant d'écrire) :** décrire, ne pas appeler ;
étiqueter Aimen Horch comme responsable politique partisan ; toujours les deux
estimations de foule ; la taille d'une foule ne mesure aucune légitimité ;
report méthane au conditionnel ; inclure l'opposition aux mesures climatiques.
**Fait quand :** le périmètre est tranché, puis la section écrite en FR + EN
avec ses sources primaires (communiqué de la Climate Coalition, document de la
Commission).

### Autres évolutions
- Spirale de Hawkins recodée en natif (animée depuis les données GISTEMP) plutôt
  qu'en lien sortant. Version interactive du site plutôt qu'un renvoi.
- Autres spirales de Hawkins (CO₂, glace de mer arctique) pour d'autres sections.
- Schéma simple du « tapis roulant » AMOC (chercher un visuel NASA/NOAA libre).
- Sections évoquées mais non écrites : paradoxe de Fermi & équation de Drake ;
  bibliothèque d'Alexandrie et la fragilité du savoir.
- Renvois croisés entre sections (l'eau ↔ le reboisement chinois ; l'AMOC ↔ le
  paléoclimat).
- Encadrés de méthode candidats pour `s-signal`, à choisir avec parcimonie pour
  ne pas surcharger la section : « une légende exacte ne suffit pas » (treemap
  par habitant, `NOTES-emissions-par-pays.md` §3) ; 45 000 contre 60 000
  (`NOTES-reactions.md` §3) ; le RONI comme signal/bruit appliqué à l'indice
  (`NOTES-atlantique-calme.md` §7).
- L'érosion du monitorage (fin de Libera vers 2032, budget de la CCNUCC, océan
  profond peu observé) comme atteinte au principe n° 4 d'Ostrom
  (`NOTES-cop31-ostrom.md` §8, `NOTES-wmo-eei.md` §7) — chaque fait budgétaire à
  vérifier avant d'en faire un motif.

---

## Fait

- **P0.1** · Vraies données du graphique signal/bruit — GISTEMP v4 et NOAA NCEI
  0-2000 m, 2005-2025, dans `assets/data/signal-bruit.js`.
- **P0.2** · Références « à vérifier » — toutes soldées ; plus aucune mention
  « à vérifier » dans `index.html`.
- **P0.3** · Audit du bilinguisme — parcours EN complet.
- **P1.1** · Section paléoclimat (`s-paleo`).
- **P1.2** · Registre de sources unifié (`assets/data/sources.js`, section
  `s-sources`).
- Section « corps humain » (`s-body`), hors backlog à l'origine.
- Journal des révisions (`REVISIONS`, dans `s-sources`).

---

## Notes de méthode pour toute session

- Les formulations dans les fichiers `NOTES-*.md` sont des **points de départ**,
  pas du texte final. Elles doivent passer par la voix de l'auteur.
- Toute affirmation nouvelle suit le cadre de `GENESE.md` : bornée, attribuée,
  distinction observé/projeté (indicatif vs conditionnel).
- En cas de doute entre « affirmer » et « nuancer », nuancer. Un fait grave bien
  borné est plus solide qu'un superlatif.
