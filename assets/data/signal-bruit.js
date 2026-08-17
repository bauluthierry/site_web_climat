/* Donnees du graphique " Signal contre bruit " (section s-signal).
 *
 * Fichier de donnees fige et versionne : aucun appel reseau au chargement de la
 * page. Regenerer a la main une fois par an, depuis les URL du bloc meta, puis
 * mettre a jour le champ "downloaded" -- c est lui qui permet de reperer une
 * serie perimee.
 *
 * Format .js plutot que .json a dessein : le site doit rester ouvrable par un
 * simple double-clic sur index.html, or fetch() est bloque sur file:// (verifie
 * sous Chromium). Un <script src> passe, lui. Le contenu ci-dessous est du JSON
 * strict, a la structure prevue par docs/SPEC-donnees-signal-bruit.md.
 */
window.SIGNAL_BRUIT = {
  "meta": {
    "air": {
      "source": "NASA GISTEMP v4 — GISS Surface Temperature Analysis",
      "series": "Global land-ocean temperature index, moyenne annuelle (colonne J-D)",
      "url": "https://data.giss.nasa.gov/gistemp/tabledata_v4/GLB.Ts+dSST.csv",
      "page": "https://data.giss.nasa.gov/gistemp/",
      "baseline": "1951-1980",
      "unit": "°C",
      "uncertainty": null,
      "downloaded": "2026-08-15"
    },
    "ocean": {
      "source": "NOAA NCEI — World Ocean Heat Content 0-2000 m",
      "series": "Contenu thermique annuel, ocean mondial (colonne WO ; erreur type WOse)",
      "url": "https://www.ncei.noaa.gov/data/oceans/woa/DATA_ANALYSIS/3M_HEAT_CONTENT/DATA/basin/yearly/h22-w0-2000m.dat",
      "page": "https://www.ncei.noaa.gov/access/global-ocean-heat-content/",
      "baseline": "1955-2006 (climatologie WOA09, Levitus et al. 2012)",
      "unit": "10²² J",
      "uncertainty": "erreur type (1 sigma), champ ocean_se",
      "downloaded": "2026-08-15"
    },
    "window": {
      "from": 2005,
      "to": 2025,
      "note": "La serie annuelle NOAA 0-2000 m commence en 2005 : c'est elle qui borne la fenetre, pas un choix de cadrage. Seules des annees civiles completes sont incluses."
    }
  },
  "series": [
    {
      "year": 2005,
      "air": 0.68,
      "ocean": 10.171,
      "ocean_se": 0.835
    },
    {
      "year": 2006,
      "air": 0.64,
      "ocean": 12.638,
      "ocean_se": 0.327
    },
    {
      "year": 2007,
      "air": 0.66,
      "ocean": 12.394,
      "ocean_se": 0.434
    },
    {
      "year": 2008,
      "air": 0.54,
      "ocean": 13.257,
      "ocean_se": 0.519
    },
    {
      "year": 2009,
      "air": 0.66,
      "ocean": 13.431,
      "ocean_se": 0.636
    },
    {
      "year": 2010,
      "air": 0.73,
      "ocean": 14.537,
      "ocean_se": 0.527
    },
    {
      "year": 2011,
      "air": 0.61,
      "ocean": 15.394,
      "ocean_se": 0.507
    },
    {
      "year": 2012,
      "air": 0.65,
      "ocean": 16.187,
      "ocean_se": 0.473
    },
    {
      "year": 2013,
      "air": 0.68,
      "ocean": 18.65,
      "ocean_se": 1.059
    },
    {
      "year": 2014,
      "air": 0.75,
      "ocean": 20.11,
      "ocean_se": 0.589
    },
    {
      "year": 2015,
      "air": 0.9,
      "ocean": 22.401,
      "ocean_se": 0.385
    },
    {
      "year": 2016,
      "air": 1.01,
      "ocean": 20.799,
      "ocean_se": 0.832
    },
    {
      "year": 2017,
      "air": 0.92,
      "ocean": 23.589,
      "ocean_se": 0.563
    },
    {
      "year": 2018,
      "air": 0.85,
      "ocean": 24.059,
      "ocean_se": 0.828
    },
    {
      "year": 2019,
      "air": 0.98,
      "ocean": 25.436,
      "ocean_se": 0.287
    },
    {
      "year": 2020,
      "air": 1.01,
      "ocean": 25.525,
      "ocean_se": 0.924
    },
    {
      "year": 2021,
      "air": 0.85,
      "ocean": 27.28,
      "ocean_se": 0.368
    },
    {
      "year": 2022,
      "air": 0.89,
      "ocean": 28.192,
      "ocean_se": 0.25
    },
    {
      "year": 2023,
      "air": 1.17,
      "ocean": 29.22,
      "ocean_se": 0.546
    },
    {
      "year": 2024,
      "air": 1.28,
      "ocean": 30.316,
      "ocean_se": 0.189
    },
    {
      "year": 2025,
      "air": 1.19,
      "ocean": 32.533,
      "ocean_se": 0.267
    }
  ]
};
