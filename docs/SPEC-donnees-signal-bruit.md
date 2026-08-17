# Spec — Données réelles du graphique « Signal contre bruit »

Objectif : remplacer les valeurs illustratives de la section 06 par de vraies
séries, avec une transparence méthodologique complète. C'est la section qui
enseigne la lecture honnête des données ; elle doit être exemplaire.

---

## 1. Ce que le graphique doit démontrer

Une seule idée, visuellement : **l'air oscille, l'océan monte.**

- Série « bruit » = anomalie de **température de l'air en surface**, moyenne
  annuelle mondiale. Doit visiblement zigzaguer (années El Niño chaudes, années
  La Niña plus fraîches), sans que la tendance disparaisse.
- Série « signal » = **contenu thermique de l'océan** (Ocean Heat Content, OHC),
  0-2000 m. Doit monter de façon quasi monotone, sans zigzag.

Le contraste EST le message. Si les deux séries se ressemblent visuellement,
c'est que le choix de séries ou d'échelle est mauvais.

---

## 2. Sources à utiliser

**Air (bruit) — au choix, une seule, citée explicitement :**
- Copernicus / ERA5 — anomalie de température de surface mondiale annuelle.
- NASA GISTEMP v4 — alternative, bien documentée, données ouvertes.
- NOAA NCEI Global Surface Temperature — alternative.

**Océan (signal) :**
- NOAA NCEI / NODC — Ocean Heat Content 0-2000 m, séries annuelles (en zettajoules
  ou en 10²² J).

Contrainte : préférer une source qui publie une série annuelle stable et
téléchargeable, avec une période de référence documentée.

---

## 3. Exigences méthodologiques (non négociables)

1. **Période de référence explicite et affichée.** Une anomalie n'a aucun sens
   sans sa base. Indiquer sous le graphique, ex. : « anomalie par rapport à la
   moyenne 1991-2020 » — et utiliser la même logique pour les deux séries, ou
   expliquer pourquoi elles diffèrent.
2. **Deux axes distincts.** Les unités ne sont pas comparables (°C vs
   zettajoules). Soit deux axes Y étiquetés, soit deux graphiques superposés.
   **Ne jamais** normaliser les deux courbes sur une échelle commune sans le dire :
   ce serait fabriquer le contraste au lieu de le montrer.
3. **Période affichée.** Assez longue pour que le contraste soit lisible —
   suggestion : 1960 à aujourd'hui, ou 1980 à aujourd'hui. Justifier le choix.
4. **Dernière année incomplète.** Si l'année en cours est partielle, la marquer
   comme telle (trait pointillé, note) ou l'exclure.
5. **Incertitude.** Si la source publie des barres d'incertitude, les représenter
   ou au moins le mentionner. Ne pas donner l'illusion d'une précision absolue.

---

## 4. Implémentation technique

**Approche recommandée :** données figées dans un fichier local, pas d'appel API
au chargement.
- Format : un fichier `assets/data/signal-bruit.json` (ou `.csv`) versionné dans
  le dépôt.
- Structure suggérée :
  ```json
  {
    "meta": {
      "air":   { "source": "...", "url": "...", "baseline": "1991-2020",
                 "unit": "°C", "downloaded": "AAAA-MM-JJ" },
      "ocean": { "source": "...", "url": "...", "baseline": "...",
                 "unit": "ZJ", "downloaded": "AAAA-MM-JJ" }
    },
    "series": [
      { "year": 1980, "air": 0.00, "ocean": 0.0 }
    ]
  }
  ```
- Le champ `downloaded` est important : il permet de savoir quand les données ont
  été rapatriées et de repérer une série périmée.

**Pourquoi pas d'API live :** dépendance externe, risque de panne, latence, et
surtout impossibilité de garantir que le graphique montre ce qu'on a vérifié.
Une mise à jour manuelle annuelle est plus honnête et plus robuste.

---

## 5. Rendu

- Conserver les trois boutons existants (Les deux / Le bruit / Le signal).
- Sous le graphique, remplacer l'avertissement actuel par un bloc méthode :
  source de chaque série, période de référence, date de téléchargement, lien vers
  la donnée brute.
- Le texte des notes explicatives (déjà présent, un par vue) est bon — l'ajuster
  aux vraies données si nécessaire.

---

## 6. Critère de « fait »

Le graphique affiche des séries réelles ; la période de référence est visible ;
chaque série est attribuée avec un lien ; la date de rapatriement est indiquée ;
et l'avertissement « échelle illustrative » a disparu.

---

## 7. Piège à éviter

Ne pas choisir la fenêtre temporelle ou l'échelle pour maximiser l'effet visuel.
Le contraste air/océan est réel : il n'a pas besoin d'être aidé. Si un choix de
cadrage rend le message plus spectaculaire, c'est le signe qu'il faut le
justifier explicitement — ou l'abandonner.
