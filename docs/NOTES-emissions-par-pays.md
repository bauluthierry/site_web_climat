# Notes + Spec — Émissions par pays : le cadrage décide de la conclusion

Matériau pour un **composant interactif** et pour la section « lire les données
honnêtement ». Même cadre éditorial que d'habitude.

**L'idée centrale :** il n'existe pas UNE bonne façon de classer les pays par
émissions. Total, par habitant et cumulé historique donnent **trois classements
différents du même monde**. Le choix du cadrage est déjà un acte politique — et
c'est exactement ce que le site enseigne, transposé sur un nouvel axe.

---

## 1. La source — bonne nouvelle sur la licence

**EDGAR** (Emissions Database for Global Atmospheric Research), Commission
européenne / JRC, en collaboration avec l'AIE.
→ **Même institution que le bulletin MARS** sur les rendements agricoles
(`NOTES-alimentation.md`). Cohérence de sourçage.

**Rapport 2026**, publié en septembre 2026 :
Crippa, M., Guizzardi, D., Pagani, F., Banja, M., Ciarlantini, S., Muntean, M.
et al., *GHG emissions of all world countries — 2026 Report*, Publications
Office of the European Union, Luxembourg, 2026. **doi:10.2760/7717504**,
JRC147815.
Site : https://edgar.jrc.ec.europa.eu/report_2026

### ⭐ Licence : CC BY 4.0
Le matériel de l'Union européenne est sous **Creative Commons Attribution 4.0
International**. Réutilisation autorisée à condition de **créditer la source** et
d'**indiquer les modifications**.

→ **On peut donc reconstruire nos propres graphiques à partir des données
brutes.** C'est la bonne approche.

**Attribution exigée (à reproduire telle quelle) :**
> ©European Union 2026, European Commission, Joint Research Centre (JRC), EDGAR
> (Emissions Database for Global Atmospheric Research) Community GHG database,
> comprising IEA-EDGAR CO2, EDGAR CH4, EDGAR N2O and EDGAR F-gases version
> EDGAR_2026_GHG (2026).

Plus une référence au site EDGAR_2026_GHG. Contact : JRC-EDGAR@ec.europa.eu

### ⚠ Ne pas réutiliser les images trouvées
Les deux treemaps repérés (partagés sur Reddit) sont d'**auteur inconnu** et de
**licence inconnue**. Ils utilisent des données EDGAR, mais ce sont des
productions tierces. → Reconstruire à partir des données sources.

---

## 2. Les trois cadrages (le cœur du composant)

### Cadrage A — Total par pays
Répond à : *qui émet le plus ?*
Ordres de grandeur 2025 (tCO₂eq) : Chine 16 G, États-Unis 6,02 G, Inde 4,51 G,
Russie 2,57 G, Indonésie 1,36 G, Brésil 1,31 G, Iran 1,12 G, Japon 1,06 G,
Saudi 845 M, Canada 765 M, Mexique 717 M, Corée du Sud 696 M, Allemagne 660 M.

### Cadrage B — Par habitant
Répond à : *qui émet le plus par personne ?*
Ordres de grandeur 2025 (t/personne) : Palau 68,1, Malouines 60,5, Qatar 54,8,
Koweït 38,5, Bahreïn 36,6, Mongolie 31,2, ÉAU 26,7, Oman 25,1, Brunei 24,4,
Trinité-et-Tobago 24,0, Nouvelle-Calédonie 22,6, Australie 21,5, **Canada 19,5**,
Turkménistan 19,4, Russie 18,1, **États-Unis 17,5**, Nouvelle-Zélande 14,7,
Corée du Sud 13,3, **Chine 11,1**, Japon 8,6, **Inde 3,1**.

### Cadrage C — Cumulé historique (⚠ MANQUANT dans les deux graphiques repérés)
Répond à : *qui a mis le carbone qui est là aujourd'hui ?*
**C'est le cadrage le plus important physiquement**, puisque le CO₂ persiste des
siècles. Le site l'établit déjà ailleurs (les ~45 % depuis 2000, le registre
historique).
→ Classe l'Europe et l'Amérique du Nord **en tête**.
→ **À trouver :** Global Carbon Project ou Our World in Data pour les séries
cumulées (EDGAR remonte à 1970 ; pour 1850+, le GCP est la référence).

**Trois cadrages, trois classements, une seule réalité.**

---

## 3. ⚠ Critique méthodologique du treemap par habitant (matériau pédagogique)

Le graphique par habitant repéré a un **vrai défaut**, et il vaut mieux
l'expliquer que l'imiter.

**Le problème :** la surface des rectangles est proportionnelle au **taux** par
habitant. Or un taux **ne s'additionne pas**. Un treemap encode normalement une
quantité dont les parts font un tout.

Le graphique l'admet lui-même, en petits caractères : *areas are not shares of
global emissions*.

**La conséquence visuelle :**
- **Palau** occupe une des plus grosses cases (68,1 t/personne) — pour environ
  **18 000 habitants** et une contribution mondiale **négligeable**.
- Idem **Malouines** (60,5), **Nouvelle-Calédonie** (22,6), **Curaçao** (9,0).
- Les micro-territoires dominent ce classement pour des raisons **structurelles** :
  raffineries, soutage maritime, aviation, tourisme — divisés par une population
  minuscule.

**Pourquoi c'est un excellent cas pour le site :** un graphique **techniquement
honnête dans sa légende**, mais qui crée quand même une **impression fausse**.
C'est le contraire exact de la spirale de Hawkins, qui est visuellement fidèle à
la donnée.
→ Encadré possible : « une légende exacte ne suffit pas à rendre un graphique
honnête ».

---

## 4. Spec du composant interactif

### Principe
**Trois onglets sur les mêmes pays.** Le lecteur bascule et voit les classements
se réorganiser. La démonstration se fait seule, sans argumentation.

- Onglet 1 : **Total** (tCO₂eq, 2025)
- Onglet 2 : **Par habitant** (t/personne, 2025)
- Onglet 3 : **Cumulé** (depuis 1850, source à ajouter)

### Exigences
1. **Forme visuelle :** préférer des **barres horizontales triées** au treemap.
   Plus lisible, comparaison directe, pas de distorsion de surface. Un treemap
   reste acceptable pour le total (les parts font un tout), **pas** pour le taux
   par habitant.
2. **Filtre population :** case à cocher pour **exclure les territoires de moins
   d'un million d'habitants**, activée par défaut sur l'onglet « par habitant ».
   Bouton pour les réafficher + note expliquant pourquoi ils faussent la lecture.
3. **Surlignage persistant :** permettre d'épingler 2-3 pays qui restent mis en
   évidence quand on change d'onglet. C'est là que la démonstration devient
   frappante — voir la Chine et le Canada changer de place.
4. **Données figées et versionnées**, comme pour le graphique signal/bruit
   (voir `SPEC-donnees-signal-bruit.md`) : fichier local, pas d'appel API, avec
   date de rapatriement dans les métadonnées.
5. **Attribution affichée** sous le composant (texte du §1).
6. **Note méthodologique** : EDGAR exclut l'usage des terres et la foresterie
   dans les graphiques repérés — vérifier ce que contient la série utilisée et
   le dire. Ça change les classements (Brésil, Indonésie notamment).
7. **Bilingue**, comme le reste du site.

### Format de données suggéré
```json
{
  "meta": {
    "source": "EDGAR_2026_GHG (European Commission, JRC)",
    "url": "https://edgar.jrc.ec.europa.eu/report_2026",
    "doi": "10.2760/7717504",
    "licence": "CC BY 4.0",
    "scope": "hors usage des terres et foresterie",
    "downloaded": "AAAA-MM-JJ"
  },
  "countries": [
    { "iso": "CAN", "name_fr": "Canada", "name_en": "Canada",
      "total_2025": 765000000, "per_capita_2025": 19.5,
      "population": 0, "cumulative_since_1850": 0 }
  ]
}
```

---

## 5. Note éditoriale — afficher le Canada

Le **Canada est à 19,5 t/personne, au-dessus des États-Unis (17,5)**.

→ C'est le genre de chiffre qu'un site québécois a **intérêt à afficher
lui-même** plutôt que de le laisser découvrir ailleurs. Ça démontre concrètement
qu'on ne choisit pas ses cadrages par confort — ce qui est précisément la thèse
méthodologique du site.

→ Nuance possible si elle est sourcée : le Québec est nettement sous la moyenne
canadienne (hydroélectricité). **Mais** ne l'ajouter que si c'est sourcé, et sans
que ça serve d'échappatoire — sinon on fait exactement ce qu'on reproche aux
autres : choisir l'échelle qui arrange.

---

## 6. Références

- **EDGAR 2026 Report** : https://edgar.jrc.ec.europa.eu/report_2026
  doi:10.2760/7717504, JRC147815. **Licence CC BY 4.0.**
- EDGAR Country Profiles (outil de consultation) :
  https://edgar.jrc.ec.europa.eu/country_profile
- Jeu de données 2025 (pour comparaison / séries) :
  https://data.jrc.ec.europa.eu/dataset/d8e966b3-ff36-4b40-a365-f1776cf603d4
- Méthodologie EDGAR Fast-Track : Crippa et al., *Scientific Data* (2025).
  https://www.nature.com/articles/s41597-025-04806-2
- **Pour le cadrage cumulé (à ajouter)** : Global Carbon Project / Our World in
  Data — séries d'émissions cumulées depuis 1850. **À sourcer.**

---

## À faire

- [ ] Télécharger les données EDGAR 2026 (xlsx) depuis le site officiel.
- [ ] Trouver et sourcer les données d'émissions cumulées depuis 1850 (GCP/OWID).
- [ ] Vérifier le périmètre exact de la série utilisée (avec/sans usage des
      terres) et l'indiquer sous le composant.
- [ ] Construire le composant à trois onglets (§4).
- [ ] Ajouter l'attribution CC BY 4.0 exacte sous le composant.
- [ ] Créer l'encadré « une légende exacte ne suffit pas » (§3).
- [ ] Ajouter au registre de sources : `edgar2026` (type `dataset`).
- [ ] Version EN.

---

*Ce composant fait pour la géographie des émissions ce que le graphique
signal/bruit fait pour les séries temporelles : il montre qu'une même donnée
soutient plusieurs récits, et que choisir le cadrage, c'est déjà choisir la
conclusion. La différence entre informer et convaincre se joue là.*
