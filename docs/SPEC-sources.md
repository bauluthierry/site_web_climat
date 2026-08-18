# Spec — Registre de sources et système de citations

Objectif : rendre chaque affirmation vérifiable en un clic, et rendre visible
l'appareil documentaire dans son ensemble. Sur un site dont la thèse est que
« le savoir existait », la traçabilité n'est pas un détail de forme : c'est la
démonstration du propos.

---

## 1. Problème actuel

Les sources apparaissent en prose, en fin de section. Conséquences :
- On ne sait pas **quelle** affirmation vient de **quelle** source.
- Impossible de voir l'ensemble des sources du site.
- Pas de lien direct vers le DOI / la page officielle depuis le texte.
- Une source utilisée dans deux sections est ressaisie deux fois (risque de
  divergence).

---

## 2. Modèle de données

Un fichier unique : `assets/data/sources.json`. Une entrée par source, avec un
identifiant stable et court.

```json
{
  "zeebe2016": {
    "type": "article",
    "authors": "Zeebe, R. E., Ridgwell, A. & Zachos, J. C.",
    "title": "Anthropogenic carbon release rate unprecedented during the past 66 million years",
    "publication": "Nature Geoscience",
    "volume": "9",
    "pages": "325-329",
    "year": 2016,
    "doi": "10.1038/ngeo2681",
    "url": "https://www.nature.com/articles/ngeo2681",
    "access": "paywall",
    "note": { "fr": "…", "en": "…" }
  }
}
```

Champs :
- `type` : `article` | `report` | `dataset` | `media` | `commentary` |
  `advocacy` | `book`.
  Le type sert à signaler le **genre** de la source — un `commentary` n'a pas le
  même statut qu'un `article` revu par les pairs. Le rendu doit le montrer.

  *Précision apportée à l'usage (18 août 2026) :* la spec prenait le plaidoyer
  WRI comme exemple de `commentary`, ce qui plaçait dans un même genre deux
  choses différentes — un commentaire scientifique signé par les chercheurs
  eux-mêmes (Vecellio et al. 2024, revue *Temperature*) et l'argumentaire d'une
  organisation qui promeut ce dont elle parle (WRI). Le premier reste
  `commentary`, rendu « commentaire » ; le second devient `advocacy`, rendu
  « plaidoyer ». Le libellé français disait « plaidoyer » pour les deux, quand
  l'anglais disait « commentary » : les deux langues ne portaient donc pas le
  même jugement sur la même source.
- `access` : `open` | `paywall` | `public-domain`. Utile au lecteur.
- `note` : optionnelle, bilingue — une phrase de contexte quand le statut de la
  source mérite d'être précisé.

---

## 3. Citation dans le texte

Une balise légère dans le contenu, résolue au rendu :

```html
Les émissions actuelles sont environ dix fois plus rapides
<span class="cite" data-src="zeebe2016"></span>
```

Rendu : un marqueur discret (numéro ou symbole) qui, au survol/clic, affiche
auteurs + titre + année + lien, et renvoie à l'entrée du registre.

Règles :
- **Une affirmation chiffrée = une citation.** Pas de chiffre orphelin.
- Une source peut être citée plusieurs fois ; elle n'apparaît qu'une fois dans
  le registre.
- Le marqueur doit rester discret : la sobriété visuelle du site prime. Pas de
  crochets bruyants au milieu des phrases.

---

## 4. Page / section « Sources »

Une vue listant toutes les entrées, groupées par section du site ou par type,
avec :
- la référence complète,
- le lien (DOI en priorité),
- le statut d'accès (ouvert / payant / domaine public),
- pour les visuels : la licence et le crédit exact exigé.

Accessible depuis le rail de navigation ou le pied de page.

---

## 5. Cas particuliers à traiter

**Sources visuelles.** Photo de Poland (USGS, domaine public), spirale de Hawkins
(NASA SVS / University of Reading), cartes GRACE (NASA/JPL-Caltech). Chacune doit
porter son crédit **au point d'usage**, pas seulement dans le registre.

**Sources en attente de vérification.** Tant qu'une référence n'est pas complète
(ex. l'étude *Earth's Future* 2026), l'entrée porte un champ
`"status": "à vérifier"` et le rendu l'affiche comme telle. Mieux vaut afficher
l'incertitude que de la masquer — c'est déjà la pratique du site, il s'agit de la
systématiser.

**Sources secondaires.** Si une affirmation provient de la presse plutôt que de
l'étude primaire, le dire (`type: media`) et viser le remplacement par la source
primaire.

---

## 6. Bilinguisme

Les métadonnées bibliographiques (auteurs, titre, revue) **ne se traduisent pas**.
Seuls les champs `note` et les libellés d'interface (« Sources », « accès libre »,
« à vérifier ») sont bilingues.

---

## 7. Critère de « fait »

Chaque chiffre et chaque affirmation attribuée du site pointe vers une entrée du
registre ; la page Sources existe en FR et EN ; les crédits visuels apparaissent
au point d'usage ; et aucune source n'est saisie deux fois.
