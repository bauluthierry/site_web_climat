# Notes de session — Accélération, métriques, et mises à jour

Complète et **corrige** les notes existantes. À lire avec `NOTES-2026-08-12.md`
(El Niño), `NOTES-corps-humain.md` et `NOTES-amoc.md`.

Trois apports : une étude majeure sur l'accélération du réchauffement, une
nuance méthodologique sur la mesure d'El Niño, et une meilleure référence pour la
section sur les limites physiologiques.

---

## 1. L'accélération du réchauffement — appui revu par les pairs

### Le résultat
> **Vérifié sur le texte intégral le 27 août 2026** (PDF libre accès, dépôt PIK).
> Une seule erreur au bout du compte : la date. Les chiffres de la première
> rédaction étaient bons ; c'est une vérification intermédiaire, faite sur le seul
> résumé, qui avait cru devoir les corriger — à tort. Le détail de cet aller-retour
> est conservé ci-dessous, parce qu'il porte la vraie subtilité de l'article.

Foster & Rahmstorf (*Geophysical Research Letters*, **6 mars 2026** — et non
août 2026 : cette date était celle de l'agrégateur) établissent que le rythme du
réchauffement de fond, une fois les fluctuations naturelles retirées, s'est accéléré,
et que la dernière décennie se réchauffe plus vite que n'importe quelle décennie
antérieure du relevé instrumental.

**Les deux chiffres de départ sont confirmés, et il faut savoir pourquoi.**
L'article publie bien **deux** estimations du rythme actuel, selon le modèle
statistique — et le piège serait de croire qu'il faut donner les deux à égalité.
Le tableau 1 les donne pour les cinq jeux de données :

| Jeu de données | Modèle quadratique | Modèle à point de rupture (PLF) | Rupture |
|---|---|---|---|
| NASA (GISTEMP) | 0,27 | **0,36** | avr. 2013 |
| NOAA | 0,27 | **0,36** | févr. 2013 |
| HadCRUT | 0,25 | **0,34** | janv. 2014 |
| Berkeley Earth | 0,25 | **0,36** | févr. 2014 |
| ERA5 | 0,29 | **0,42** | févr. 2014 |

*(°C par décennie ; erreurs types de 0,03 à 0,05 selon les cas.)*

**Les auteurs tranchent eux-mêmes entre les deux modèles**, et c'est le point à ne
pas manquer : ils écrivent que les deux estimations du rythme récent sont
« *incompatible* », que la régression sur fenêtre glissante de 10 ans s'accorde
nettement mieux avec le modèle à point de rupture, et donc que le modèle quadratique,
« *while a good choice to test for acceleration, is (in this case) a poor choice to
estimate the present warming rate* ».

→ **Le rythme actuel à citer est donc bien « environ 0,35 °C par décennie »** (0,34
à 0,36 pour quatre jeux sur cinq ; ERA5 seul monte à 0,42). Le 0,25-0,29 du modèle
quadratique ne doit pas être présenté comme une estimation concurrente du rythme
actuel : les auteurs l'écartent explicitement pour cet usage. Il sert à *tester*
l'accélération, pas à la *chiffrer*.

*(Le « environ 0,2 °C par décennie » est lui aussi dans l'article — dès
l'introduction : « *rising at an average rate of about 0.2°C/decade* » depuis les
années 1970. Il est donc citable comme point de comparaison.)*

**Ce qui rend le résultat solide — et c'est le point à exploiter :**
- Analyse de **cinq jeux de données majeurs** : GISTEMP (NASA), GlobalTemp (NOAA),
  HadCRUT5, Berkeley Earth, ERA5.
- Retrait explicite des fluctuations naturelles de court terme : **El Niño**
  (indice Niño 3.4), **éruptions volcaniques** (profondeur optique des aérosols) et
  **cycles solaires** (nombre de taches), pour isoler la tendance de fond.
- Sur les données **non ajustées**, l'accélération n'atteint pas le seuil de 95 % :
  c'est le retrait du bruit qui fait apparaître le résultat. Ce détail est le cœur de
  l'intérêt de l'article pour la section.
- Accélération confirmée avec **plus de 98 % de certitude statistique** ; point de
  rupture statistique daté de **février 2013 à février 2014** selon le jeu de
  données, avec **plus de 99 % de certitude** dans les cinq. *(L'article résume
  lui-même ce résultat par « depuis environ 2015 » dans son abrégé grand public et
  sa conclusion : les deux formulations coexistent chez les auteurs. Le « 2013-2015 »
  de la première rédaction de cette note n'était donc pas faux, juste flou. Préférer
  « au milieu des années 2010 » sur le site.)*
- L'analyse **inclut 2023 et 2024** (les deux années les plus chaudes mesurées), et
  les auteurs répondent frontalement à l'objection : l'ajustement **abaisse** la
  température de 2024 et légèrement celle de 2023, et en retirant purement et
  simplement ces deux années, NASA et NOAA restent significatives à 95 %. Ils
  concluent : « *the evidence is thus strong that the statistical significance of
  warming acceleration is not due to outlier years in 2023 and 2024* ».
- **Les données et le code R sont déposés sur Zenodo** (DOI 10.5281/zenodo.15608929
  pour le code, 10.5281/zenodo.15591644 pour les séries ajustées et brutes). Un
  lecteur peut refaire le calcul. Pour un site qui affiche ses données brutes sous
  son propre graphique, c'est un argument à mentionner.
- **La limite, énoncée par les auteurs eux-mêmes :** le retrait des trois facteurs est
  « *empirically based, but approximate and imperfect* », et « *it is possible that
  the effect of El Niño on the 2023 and 2024 temperature is not completely removed* ».
  À reprendre : c'est la réserve des auteurs, pas une faiblesse qu'on leur oppose.

### Pourquoi c'est de l'or pour la section « Signal contre bruit »
La méthode de l'étude **est exactement ce que la section enseigne** : retirer le
bruit (ENSO, volcans, solaire) pour faire apparaître le signal.

→ La section peut donc passer d'un cran :
- Version actuelle : « ne confondez pas le zigzag annuel avec la tendance ».
- Version enrichie : « et quand on retire proprement le zigzag, la tendance
  elle-même s'incurve vers le haut ». Ce n'est plus seulement « ça monte », c'est
  « ça monte de plus en plus vite ».
- Renforce le **motif du rythme** déjà porté par l'AMOC et le paléoclimat.

### Ce qui reste débattu (à tenir)
L'**existence** de l'accélération est désormais bien mieux établie.
Son **attribution** ne l'est pas : part respective du démasquage des aérosols
(règles sur le soufre maritime), de l'affaiblissement des puits de carbone, et
d'une sensibilité climatique plus élevée. Formuler en conséquence : dire que
l'accélération est mesurée, et que ses causes sont encore discutées.

**Bonne nouvelle : cette prudence se source sur l'article lui-même.** Les auteurs
écrivent qu'ils « *do not analyze the possible causes* », tout en rappelant qu'une
part d'accélération est attendue dans les scénarios standards du GIEC et que
l'hypothèse principale reste la baisse du refroidissement par les aérosols
(recul estimé de 0,1 à 0,3 W/m² depuis 2000-2011 ; forçage radiatif effectif
anthropique en hausse de 50 % depuis 2000, de 0,4 à 0,6 W/m² par décennie). Leur
formule exacte sur ce point est le modèle à suivre : une accélération pour cette
raison est « *likely but not settled* ». Le site n'a donc pas à s'inventer une
réserve : il reprend celle des auteurs.

**⚠ Ce que le site ne doit pas reprendre :** l'abrégé grand public et la conclusion
de l'article portent un jugement politique explicite — les efforts au titre de
l'Accord de Paris sont « *insufficient* », et « *stopping this trend is in our
hands* ». C'est le droit des auteurs. Ce n'est pas le registre du site, qui montre
l'écart entre savoir et agir sans le commenter. Prendre le résultat, laisser
l'exhortation.

### Référence — vérifiée sur Crossref et chez l'éditeur, 27 août 2026
Foster, G. & Rahmstorf, S. « Global Warming Has Accelerated Significantly. »
*Geophysical Research Letters* **53**(5), e2025GL118804 (6 mars 2026).
DOI : 10.1029/2025GL118804 — **libre accès, CC BY 4.0.**

⚠ **Ne pas confondre Foster et Forster.** L'auteur de cet article est **Grant
Foster** (*Geophysical Research Letters*). Le premier auteur du rapport IGCC cité
plus bas est **Piers Forster** (*Earth System Science Data*). Deux personnes, deux
articles, tous deux sur l'accélération : la confusion est facile et durable. Prévoir
deux identifiants nettement distincts au registre — `foster2026` et
`forster_igcc2026`, pas `foster2026` / `forster2026`.

⚠ **Ne pas citer l'article d'agrégation** (intelligentliving.co) qui a servi à
repérer l'étude : site de contenu à vocation SEO, illustrations générées, titre
plus catégorique que la science ne le permet (« Acceleration Confirmed »). Citer
l'étude primaire.

### Chiffres associés — sourcés sur le rapport primaire, 27 août 2026
Repérés via l'agrégateur, retrouvés dans le rapport **IGCC 2025** :

Forster, P. M., Walsh, T., Smith, C. et al. « Indicators of Global Climate Change
2025: annual update of key indicators of the state of the climate system and human
influence. » *Earth System Science Data* **18**(6), 3889-3933 (11 juin 2026).
DOI : 10.5194/essd-18-3889-2026 — **libre accès, CC BY 4.0.** Plus de 70 chercheurs,
56 institutions, 17 pays.

- Réchauffement d'origine humaine à **1,37 °C** par rapport à 1850-1900 en 2025.
  **Ne pas citer ce chiffre nu :** le rapport publie une fourchette d'évaluation de
  **1,1 à 1,7 °C**, et l'omettre donnerait une précision que les auteurs ne
  revendiquent pas.
- Rythme de **0,27 °C par décennie** sur 2016-2025 [0,2 à 0,4]. ⚠ Ce 0,27 est une
  coïncidence avec celui de Foster & Rahmstorf, pas le même chiffre : celui-ci est le
  réchauffement *d'origine humaine* estimé, celui-là le réchauffement *observé une
  fois le bruit retiré*. Les présenter côte à côte sans le dire créerait une fausse
  confirmation mutuelle.
- Budget carbone restant pour 1,5 °C (50 % de chances) : **130 Gt CO₂** au début de
  2026, soit un peu plus de 3 ans au rythme actuel de 42 Gt CO₂/an. *(Chiffre relevé
  sur le portail officiel du rapport, indicators.climate.copernicus.eu ; la section 9
  du texte intégral n'a pas encore été lue — à confirmer avant publication.)*

---

## 2. Hansen 2026 — la nuance sur la métrique d'El Niño

Source : James Hansen, Pushker Kharecha, Dylan Morgan & Jasen Vest,
« Super-Duper El Nino and the Bigger Problem », 21 août 2026.
Texte intégral (5 pages, figures et notes) :
<https://www.columbia.edu/~jeh1/mailings/2026/The.Bigger.Problem.2026.08.21.pdf>
Repris sur <https://jimehansen.substack.com/>.

> **Vérifié sur le texte intégral le 28 août 2026.** Le fond de cette section est
> exact ; trois précisions et un retrait s'imposent, tous consignés ci-dessous.
> **Conclusion de la vérification : ne pas mettre Hansen sur le site.** Voir le
> §2 bis en fin de section.

### La nuance méthodologique (excellente pour la section signal/bruit)
Hansen appelle « *our preferred metric* » l'**anomalie de chaleur des 300 premiers
mètres du Pacifique équatorial**, plutôt que l'indice Niño 3.4 classique, parce que
la température de peau de l'océan « *is affected more by global warming than the
300 m heat is* ».

⚠ **Nuance à ne pas perdre** : il n'écarte pas Niño 3.4 pour autant. Il écrit que
les deux jouent sur la force d'El Niño par des mécanismes différents — exhalation
de chaleur pour le contenu thermique, rétroaction de Bjerknes pour la température
de peau — et que « *both are relevant metrics* ». La première rédaction de cette
note opposait les deux mesures ; l'auteur, lui, les additionne.

→ C'est le même problème que la distinction ONI / RONI déjà notée dans
`NOTES-2026-08-12.md` §2d. Ici, un chercheur de premier plan l'explique et montre
les deux mesures.
→ **Leçon transposable :** un « record » dépend de l'instrument choisi. Le dire
sur le site est un gage de rigueur, pas un aveu de faiblesse.

### Le fait le plus frappant du texte
L'El Niño de **2023-24, qui a produit tous les records dont parle le site,
n'était qu'un El Niño *modéré*** sur cet indicateur. Celui de 2026 dépasse déjà
le super El Niño de 1997-98 — et son maximum est encore à plusieurs mois.

### Le cadrage de fond (aligné sur le site)
Le titre dit tout : le « bigger problem », ce n'est pas El Niño. Hansen soutient
que l'ampleur même de cet El Niño est probablement d'origine humaine, et que les
anomalies croissantes relèvent du réchauffement accéléré, pas de l'oscillation.
→ Cohérent avec le traitement anti-sensationnaliste déjà retenu pour El Niño.

### Autres éléments utilisables
- Température **terrestre** : +2,4 °C par rapport à 1880-1920 pendant l'El Niño
  de 2023-24 ; possiblement ~+2,7 °C en 2027. (La terre se réchauffe deux fois
  plus vite que l'océan — utile et peu connu.)
- ❌ **Les 25 000 décès en Europe : à retirer, pas à recouper.** Hansen ne les
  mesure pas et ne cite aucune source : il écrit « *numerous news reports today
  have the excess deaths in Europe this summer already over 25,000 and rising* ».
  C'est de la presse citée par un commentaire — deux crans de distance à la
  donnée. Inutilisable en l'état sur ce site.
- ℹ️ **Les chiffres de Kong dans ce texte ne sont pas de Hansen** : les 22 % et le
  « un mois de chaleur intolérable pour un milliard de personnes par degré » y sont
  explicitement attribués à Kong et al. 2026, que le site cite désormais
  directement. Hansen n'apporte rien de plus sur ce point.
- Fermeture d'espoir, très « sagienne », à citer : il reste faisable de changer
  cette situation et les perspectives des jeunes d'aujourd'hui.

### ⚠ Précautions de citation
- C'est un **Substack**, pas un article revu par les pairs (même si les figures
  et références le sont). Citer comme commentaire d'auteur, `type: commentary`.
- Hansen défend deux positions **réellement débattues** : accélération marquée
  (désormais appuyée par Foster & Rahmstorf) et **sensibilité climatique plus
  élevée que la meilleure estimation du GIEC** (toujours contestée) — « *climate
  sensitivity is significantly higher than the best estimate of IPCC* ».
- ⚠ **Divergence directe avec la source que le site utilise déjà.** Hansen écrit
  que l'accélération « *is well-established and its cause is known* », et l'impute
  au doublement du déséquilibre énergétique de la Terre. Foster & Rahmstorf, eux,
  écrivent qu'ils n'analysent pas les causes, et l'hypothèse des aérosols y est
  « probable mais pas établie ». Les deux textes ne disent pas la même chose sur
  le point le plus sensible. La section 07 suit Foster & Rahmstorf ; y ajouter
  Hansen ferait tenir au site deux discours contradictoires sur l'attribution.
- Formuler « Hansen soutient que… », jamais « la science établit que… ».
  D'autant plus important que Hansen est un **personnage du registre historique
  du site** (témoignage de 1988) : le lecteur doit voir qu'on ne lui accorde pas
  un traitement de faveur.

---

## 2 bis. Décision : Hansen n'entre pas sur le site

Vérification faite, il n'y a pas lieu de l'ajouter au registre. Quatre raisons,
dans l'ordre de poids :

1. **Ses deux affirmations les plus citables sont les deux plus contestées** — la
   sensibilité climatique supérieure à l'estimation du GIEC, et la cause de
   l'accélération présentée comme connue. Sur ce second point il **contredit
   frontalement** Foster & Rahmstorf, que la section 07 cite déjà pour le même
   phénomène.
2. **Ses chiffres les plus frappants ne sont pas les siens.** Les 22 % et le
   milliard par degré viennent de Kong et al., déjà cités directement.
3. **Le chiffre des 25 000 décès est de la presse citée sans référence.**
4. **Ce qui resterait — la nuance sur la métrique d'El Niño — est réel et
   intéressant**, mais demanderait tout l'appareil de précautions (auto-publié,
   positions contestées, « Hansen soutient que… ») pour une seule nuance de
   méthode. Le rapport entre le coût rédactionnel et l'apport ne le justifie pas.

**Contrainte technique qui tranche la question** : `renderSourcesView()` affiche
**toutes** les entrées du registre, y compris celles qui ne sont citées nulle
part — elles apparaissent alors sans numéro, avec un point. Ajouter `hansen2026`
sans le citer mettrait donc une référence orpheline dans la bibliographie du
site. Le registre ne doit contenir que ce que la page cite.

**Ce qui reste vrai malgré cette décision** : Hansen est un personnage du registre
historique (`hansen1988`, son témoignage au Sénat). Le lecteur doit pouvoir
constater qu'on ne lui fait pas de faveur — c'est précisément ce que cette
décision démontre, et c'est une bonne entrée pour le journal des corrections.

À rouvrir si un jour la section El Niño est développée : la nuance
« un record dépend de l'instrument choisi » y trouverait sa place.

---

## 3. Mise à jour de `NOTES-corps-humain.md` — meilleure référence

Hansen cite une étude qui **remplace avantageusement** une partie du matériau
actuel de la section sur les limites physiologiques :

**Kong, Q., Vecellio, D. J., Huber, M., Cottle, R. M., Wolf, S. T., Leach, O. K.,
Fisher, K. G., Bendavid, E. & Kenney, W. L.** « Exceeding human heat tolerance in a
warming, ageing world: a global projection modelling study. » *The Lancet Planetary
Health*, article 101494 (août 2026). DOI : 10.1016/j.lanplh.2026.101494
— **libre accès, CC BY 4.0.** *(Référence vérifiée sur Crossref le 27 août 2026 ;
volume et numéro pas encore attribués à cette date.)*

La liste d'auteurs confirme le point ci-dessous : **Vecellio, Kenney et Cottle** sont
les auteurs des travaux de chambre climatique déjà au registre du site
(`vecellio2022`, `vecellio2023`, `vecellio2024`). Ce n'est pas une équipe
concurrente — c'est la même équipe qui passe de la chambre à la projection.

**Pourquoi c'est meilleur :** même équipe que les travaux de chambre climatique
de Penn State (Vecellio), mais en **projection mondiale**, et avec la **dimension
de l'âge** — un facteur que les études précédentes négligeaient.

**Deux chiffres qui portent** — ✅ **vérifiés dans le texte intégral le
28 août 2026 : tous les deux exacts**, y compris la conversion « 180 heures ≈ un
mois », qui est celle des auteurs et non une reformulation de presse. Le détail
complet est désormais dans `NOTES-corps-humain.md` §2 bis, qui fait référence.
- Environ **22 % des personnes de plus de 60 ans** dans le monde sont déjà
  exposées à des niveaux de température dangereux **au moins un mois par an**, au
  niveau actuel d'environ +1,5 °C.
- **Chaque degré Celsius** de réchauffement supplémentaire ajoute **un mois de
  chaleur intolérable pour un milliard de personnes**.

⚠ Rappel du garde-fou non négociable de `NOTES-corps-humain.md`, qui s'applique
pleinement ici : ce sont des **projections de modèle**, à présenter comme telles, et
**jamais comme un seuil universel**. Le mot « intolérable » est celui d'un modèle
appliqué à des populations, pas une prédiction sur un lecteur.

**Ce que ça change dans la section :**
- Ajouter l'âge comme variable : la tolérance à la chaleur dépend de l'âge, et
  les études antérieures la sous-estimaient en l'ignorant.
- Renforce le garde-fou « souligner l'inégalité » déjà présent dans
  `NOTES-corps-humain.md` §6, et le documente : la climatisation peut atténuer en
  Europe, mais l'Asie du Sud, les pays du Golfe et l'Afrique cumulent forte
  exposition, pauvreté et faible accès au refroidissement.

---

## 4. Modifications concrètes à apporter aux documents existants

- `NOTES-2026-08-12.md` §2d (indices ONI/RONI) → enrichir avec la métrique
  « chaleur des 300 premiers mètres » de Hansen et l'exemple frappant de
  2023-24 comme El Niño seulement modéré.
- `NOTES-corps-humain.md` §2 → ajouter Kong et al. 2026 comme référence
  principale de projection, à côté des travaux de chambre climatique.
- `assets/data/sources.js` → ajouter les entrées. Métadonnées vérifiées le
  27 août 2026, prêtes à saisir : `foster2026` (article, open), `kong2026`
  (article, open), `forster_igcc2026` (report, open) et `hansen2026`
  (commentary — **pas `advocacy`**, la distinction est explicitement rappelée par
  `CLAUDE.md`). *(C'est bien `sources.js` qu'il faut modifier, pas `SPEC-sources.md`
  qui n'est que le cahier des charges.)*
- Section « Signal contre bruit » du site → enrichir du résultat Foster &
  Rahmstorf (voir §1 ci-dessus).

---

## 5. Une note de méthode à garder

Cette session a produit une **correction assumée** : la thèse de l'accélération,
que je présentais auparavant comme contestée, dispose désormais d'un appui
indépendant revu par les pairs. Il a fallu le dire plutôt que de laisser passer.

C'est exactement ce que le site défend : réviser quand la donnée change. À
envisager comme élément éditorial — une page ou une mention indiquant que les
affirmations du site sont datées et révisables, avec un journal des corrections.
Ce serait une manière très concrète de démontrer la méthode plutôt que de la
prêcher.

---

## À faire

*Mise à jour du 27 août 2026, après vérification des sources primaires.*

- [x] Vérifier Foster & Rahmstorf 2026 sur la source primaire — **fait** : date,
      titre, volume, taux et point de rupture corrigés au §1. Reste à lire le texte
      intégral avant rédaction (le résumé et les métadonnées ont suffi pour corriger).
- [x] Récupérer les chiffres IGCC 2026 — **fait** : référence complète et fourchette
      1,1-1,7 °C ajoutées au §1. Le budget de 130 Gt vient du portail officiel, pas
      encore du texte de la section 9.
- [x] Vérifier Kong et al. 2026 — **fait** : référence complète au §3.
- [x] Lire le texte intégral de Foster & Rahmstorf — **fait le 27 août 2026**
      (PDF libre accès du dépôt PIK). Le §1 est désormais adossé au tableau 1 et aux
      formulations exactes des auteurs, plus au résumé.
- [x] Lire le texte intégral de Kong et al. — **fait le 28 août 2026**. Les deux
      chiffres du §3 sont confirmés. Le matériau complet est passé dans
      `NOTES-corps-humain.md` §2 bis ; la section `s-body` est en ligne.
- [ ] Enrichir la section « Signal contre bruit » — **prochaine tâche de contenu.**
      Proposer plan et texte français avant toute implémentation.
- [x] Intégrer Kong et al. 2026 à la section corps humain — **fait le
      28 août 2026** (bloc « L'âge entre dans le calcul »).
- [x] `hansen2026` au registre — **tranché le 28 août 2026 : non.** Voir le
      §2 bis. Le registre ne doit porter que ce que la page cite.
- [x] `forster_igcc2026` — **fait le 28 août 2026**, et cité : `s-fork` porte
      désormais le 1,37 °C [1,1-1,7] et le budget de 130 Gt CO₂. Rangé en `article`
      et non en `report` : c'est une publication revue par les pairs dans *Earth
      System Science Data*. Les deux chiffres ont été vérifiés dans le PDF intégral
      (tableau 8 pour le budget ; « *would be exhausted in a little more than
      3 years if global CO₂ emissions remain at 2025 levels (42 GtCO₂ yr⁻¹)* »).
      La réserve des auteurs est reprise dans le texte : épuiser le budget ne
      revient pas à franchir 1,5 °C ce jour-là.
- [x] Le « journal des corrections » — **fait le 28 août 2026**. Bloc « Ce que
      nous avons corrigé » en tête de `s-sources`, objet `REVISIONS`, sept entrées
      d'amorce reprises de l'historique du dépôt et de ces sessions. Voir
      `CLAUDE.md`, section « Le journal des révisions », pour les règles d'usage.
- [x] Les 25 000 décès en Europe — **écartés**, et non « à recouper » : Hansen les
      attribue à des « numerous news reports » sans référence.
- [x] Vérifier le texte de Hansen — **fait le 28 août 2026** sur le PDF intégral.
