/* Registre de sources — appareil documentaire du site.
 *
 * Une entree par source, un identifiant stable et court. Une source citee dans
 * deux sections n'est saisie qu'une fois : c'est tout l'objet du fichier.
 *
 * Format .js et non .json, pour la meme raison que signal-bruit.js : fetch() est
 * bloque sur file:// et le site doit rester ouvrable par double-clic. Le contenu
 * ci-dessous est du JSON strict, a la structure prevue par docs/SPEC-sources.md.
 *
 * Champs :
 *   type    article | report | dataset | media | commentary | advocacy | book
 *           Le genre de la source, affiche au rendu : un commentary (commentaire
 *           scientifique) ou un advocacy (plaidoyer d organisation)
 *           n'a pas le meme statut qu'un article revu par les pairs.
 *   access  open | paywall | public-domain
 *   status  "a-verifier" tant que la reference est incomplete. Absent = verifiee.
 *   note    optionnelle, bilingue — quand le statut de la source merite une phrase.
 *
 * Les metadonnees bibliographiques (auteurs, titres, revues) ne se traduisent pas.
 * Seuls les champs `note` et les libelles d'interface sont bilingues.
 *
 * Metadonnees des articles rapatriees depuis Crossref le 17 aout 2026.
 */
window.SOURCES = {

  /* ---------- Articles revus par les pairs ---------- */

  zeebe2016: {
    type: "article", access: "paywall",
    authors: "Zeebe, R. E., Ridgwell, A. & Zachos, J. C.",
    title: "Anthropogenic carbon release rate unprecedented during the past 66 million years",
    publication: "Nature Geoscience", volume: "9", pages: "325-329", year: 2016,
    doi: "10.1038/ngeo2681",
    note: {
      fr: "Le pivot de la section paléoclimat. Version acceptée déposée en libre accès par l'auteur.",
      en: "The pivot of the palaeoclimate section. Accepted version posted open access by the author."
    }
  },
  stanley2016: {
    type: "article", access: "open",
    authors: "Stanley, S. M.",
    title: "Estimates of the magnitudes of major marine mass extinctions in earth history",
    publication: "Proceedings of the National Academy of Sciences", volume: "113", year: 2016,
    doi: "10.1073/pnas.1613094113",
    note: {
      fr: "Révise à la baisse l'ampleur de l'extinction fin-Permien : environ 81 % des espèces marines, et non les 90 à 96 % souvent cités.",
      en: "Revises the end-Permian extinction downward: about 81% of marine species, not the 90-96% often quoted."
    }
  },
  lyons2014: {
    type: "article", access: "paywall",
    authors: "Lyons, T. W., Reinhard, C. T. & Planavsky, N. J.",
    title: "The rise of oxygen in Earth's early ocean and atmosphere",
    publication: "Nature", volume: "506", pages: "307-315", year: 2014,
    doi: "10.1038/nature13068"
  },
  an2025: {
    type: "article", access: "open",
    authors: "An, Q., Liu, L., Staal, A., Yang, K., Cheng, Y., Liu, J. & Huang, G.",
    title: "Land Cover Changes Redistribute China's Water Resources Through Atmospheric Moisture Recycling",
    publication: "Earth's Future", volume: "13", issue: "10", year: 2025,
    doi: "10.1029/2024EF005565",
    note: {
      fr: "Couvre l'ensemble des changements d'usage des sols de 2001 à 2020, pas le seul reboisement des Trois-Nords.",
      en: "Covers all land use and cover change from 2001 to 2020, not the Three-North reforestation alone."
    }
  },
  xiao2020: {
    type: "article", access: "open",
    authors: "Xiao, Y., Xiao, Q. & Sun, X.",
    title: "Ecological Risks Arising from the Impact of Large-scale Afforestation on the Regional Water Supply Balance in Southwest China",
    publication: "Scientific Reports", volume: "10", year: 2020,
    doi: "10.1038/s41598-020-61108-w"
  },
  cao2011: {
    type: "article", access: "paywall",
    authors: "Cao, S., Sun, G., Zhang, Z., Chen, L., Feng, Q., Fu, B., McNulty, S., Shankman, D., Tang, J., Wang, Y. & Wei, X.",
    title: "Greening China Naturally",
    publication: "AMBIO", volume: "40", pages: "828-831", year: 2011,
    doi: "10.1007/s13280-011-0150-8"
  },
  vanwesten2026: {
    type: "article", access: "open",
    authors: "van Westen, R. M., Börner, R. & Dijkstra, H. A.",
    title: "Failure to track a stable AMOC state under rapid climate change",
    publication: "Nature Climate Change", year: 2026,
    doi: "10.1038/s41558-026-02730-w"
  },
  armstrongmckay2022: {
    type: "article", access: "paywall",
    authors: "Armstrong McKay, D. I., Staal, A., Abrams, J. F., Winkelmann, R., Sakschewski, B., Loriani, S., Fetzer, I., Cornell, S. E., Rockström, J. & Lenton, T. M.",
    title: "Exceeding 1.5°C global warming could trigger multiple climate tipping points",
    publication: "Science", volume: "377", year: 2022,
    doi: "10.1126/science.abn7950"
  },
  wmo_enso_2026_09: {
    type: "report", access: "open",
    authors: "Organisation m\u00e9t\u00e9orologique mondiale (OMM / WMO)",
    title: "El Ni\u00f1o/La Ni\u00f1a Update",
    publication: "World Meteorological Organization, Gen\u00e8ve", year: 2026,
    url: "https://public.wmo.int/publication-series/el-ninola-nina-updates",
    note: {
      fr: "Bulletin pr\u00e9sent\u00e9 en conf\u00e9rence de presse \u00e0 Gen\u00e8ve le 3 septembre 2026. Le num\u00e9ro lui-m\u00eame n'\u00e9tait pas encore en ligne \u00e0 la date de r\u00e9daction : les chiffres cit\u00e9s viennent de la couverture de cette conf\u00e9rence, r\u00e9f\u00e9renc\u00e9e s\u00e9par\u00e9ment.",
      en: "Update presented at a Geneva press conference on 3 September 2026. The issue itself was not yet online at the time of writing: the figures cited come from coverage of that conference, referenced separately."
    }
  },
  aljazeera_elnino2026: {
    type: "media", access: "open",
    authors: "Al Jazeera",
    title: "UN warns El Nino could be 'off the charts', strongest in decades",
    year: 2026,
    url: "https://www.aljazeera.com/news/2026/9/3/un-warns-el-nino-could-be-off-the-charts-strongest-in-decades",
    note: {
      fr: "Source des anomalies du Pacifique tropical (1,5 \u00b0C en moyenne mai-juillet ; 2,2 \u00e0 2,6 \u00b0C en relev\u00e9s hebdomadaires fin juillet \u2013 mi-ao\u00fbt) et de la citation de Celeste Saulo, rapport\u00e9es de la conf\u00e9rence de presse de l'OMM.",
      en: "Source of the tropical Pacific anomalies (1.5 \u00b0C on average May-July; 2.2 to 2.6 \u00b0C in weekly values from late July to mid-August) and of Celeste Saulo's quote, reported from the WMO press conference."
    }
  },
  cole2026: {
    type: "article", access: "paywall",
    authors: "Cole, J. E., Thompson, D. M., Dyez, K. A., Tripp, C. J., Tudhope, A. W., Lofverstrom, M., Stevenson, S., Okun, J. M., Lawman, A. E., Conroy, J. L., Overpeck, J. T., Jimenez, G. & Edwards, R. L.",
    title: "Recent strengthening of eastern Pacific ENSO in the last millennium paleorecord",
    publication: "Science", pages: "eady2660", year: 2026,
    doi: "10.1126/science.ady2660",
    note: {
      fr: "Le r\u00e9sum\u00e9 public \u00e9tablit la hausse de variabilit\u00e9 et son d\u00e9passement de la variabilit\u00e9 naturelle simul\u00e9e, mais ne porte aucun pourcentage : les 36 % et les 16 % viennent de la couverture de l'AFP et du Smithsonian, cit\u00e9e s\u00e9par\u00e9ment. L'article lui-m\u00eame est sous p\u00e9age.",
      en: "The public abstract establishes the rise in variability and that it exceeds simulated natural variability, but carries no percentages: the 36% and 16% figures come from the AFP and Smithsonian coverage, cited separately. The paper itself is paywalled."
    }
  },
  afp_coraux2026: {
    type: "media", access: "open",
    authors: "AFP",
    title: "Corals show El Nino intensifying as planet warms: study",
    year: 2026,
    url: "https://www.france24.com/en/live-news/20260827-corals-show-el-nino-intensifying-as-planet-warms-study",
    note: {
      fr: "D\u00e9p\u00eache du 27 ao\u00fbt 2026, source des pourcentages et des citations de Julia Cole. Le \u00ab meilleures que cinquante-cinquante \u00bb de Mark Cane vient de la couverture du Smithsonian Magazine, du m\u00eame jour.",
      en: "Wire story of 27 August 2026, source of the percentages and of Julia Cole's quotes. Mark Cane's \u201cbetter than 50-50\u201d comes from Smithsonian Magazine's coverage, the same day."
    }
  },
  xue2025: {
    type: "article", access: "open",
    authors: "Xue, A., Geng, X., Jin, F.-F., Shin, Y., Sung, M. & Kug, J.-S.",
    title: "Super El Niño events drive climate regime shifts with enhanced risks under global warming",
    publication: "Nature Communications", volume: "16", year: 2025,
    doi: "10.1038/s41467-025-66143-7"
  },
  foster2026: {
    type: "article", access: "open",
    authors: "Foster, G. & Rahmstorf, S.",
    title: "Global Warming Has Accelerated Significantly",
    publication: "Geophysical Research Letters", volume: "53", pages: "e2025GL118804", year: 2026,
    doi: "10.1029/2025GL118804",
    note: {
      fr: "Libre accès. Les séries ajustées et le code R permettant de refaire le calcul sont déposés sur Zenodo (10.5281/zenodo.15591644 et 10.5281/zenodo.15608929).",
      en: "Open access. The adjusted series and the R code needed to reproduce the calculation are deposited on Zenodo (10.5281/zenodo.15591644 and 10.5281/zenodo.15608929)."
    }
  },
  forster_igcc2026: {
    type: "article", access: "open",
    authors: "Forster, P. M., Walsh, T., Smith, C., Lamb, W. F., Lamboll, R., Cassou, C., Hauser, M., Hausfather, Z., Lee, J.-Y., Palmer, M. D., von Schuckmann, K., Slangen, A. B. A., Szopa, S., Trewin, B., Yun, J. et al.",
    title: "Indicators of Global Climate Change 2025: annual update of key indicators of the state of the climate system and human influence",
    publication: "Earth System Science Data", volume: "18", issue: "6", pages: "3889-3933", year: 2026,
    doi: "10.5194/essd-18-3889-2026",
    note: {
      fr: "Mise à jour annuelle revue par les pairs, produite par plus de 70 chercheurs de 56 institutions : rangée en article et non en rapport, parce qu'elle en est un. Le budget carbone de 130 Gt vient de son tableau 8 (probabilité d'évitement de 50 %, à partir du début 2026), et sa probabilité ne couvre que l'incertitude de la réponse immédiate de la Terre au CO₂. À ne pas confondre avec Foster & Rahmstorf : Forster et Foster sont deux auteurs différents.",
      en: "A peer-reviewed annual update produced by more than 70 researchers from 56 institutions: filed as an article rather than a report, because that is what it is. The 130 Gt carbon budget comes from its Table 8 (50% avoidance probability, from the start of 2026), and that probability covers only the uncertainty in the Earth's immediate response to CO₂. Not to be confused with Foster & Rahmstorf: Forster and Foster are two different authors."
    }
  },
  levitus2012: {
    type: "article", access: "paywall",
    authors: "Levitus, S., Antonov, J. I., Boyer, T. P., Baranova, O. K., Garcia, H. E., Locarnini, R. A., Mishonov, A. V., Reagan, J. R., Seidov, D., Yarosh, E. S. & Zweng, M. M.",
    title: "World ocean heat content and thermosteric sea level change (0–2000 m), 1955–2010",
    publication: "Geophysical Research Letters", volume: "39", year: 2012,
    doi: "10.1029/2012GL051106",
    note: {
      fr: "Définit la climatologie 1955-2006 qui sert de référence à la série de chaleur océanique du graphique.",
      en: "Defines the 1955-2006 climatology used as the baseline for the chart's ocean heat series."
    }
  },

  vecellio2022: {
    type: "article", access: "paywall",
    authors: "Vecellio, D. J., Wolf, S. T., Cottle, R. M. & Kenney, W. L.",
    title: "Evaluating the 35°C wet-bulb temperature adaptability threshold for young, healthy subjects (PSU HEAT Project)",
    publication: "Journal of Applied Physiology", volume: "132", issue: "2", pages: "340-345", year: 2022,
    doi: "10.1152/japplphysiol.00738.2021",
    note: {
      fr: "Premier test du seuil de 35 °C sur des sujets humains. Aucun ne l'a atteint ; la moyenne en ambiance humide s'établit à 30,55 °C. Les auteurs concluent qu'une valeur unique au bulbe humide ne peut pas décrire l'adaptabilité humaine dans tous les environnements — c'est leur résultat, pas une prudence ajoutée.",
      en: "First test of the 35 °C threshold on human subjects. None reached it; the mean in humid conditions is 30.55 °C. The authors conclude that a single wet-bulb value cannot describe human adaptability across environments — that is their finding, not an added caution."
    }
  },
  vecellio2023: {
    type: "article", access: "open",
    authors: "Vecellio, D. J., Kong, Q., Kenney, W. L. & Huber, M.",
    title: "Greatly enhanced risk to humans as a consequence of empirically determined lower moist heat stress tolerance",
    publication: "Proceedings of the National Academy of Sciences", volume: "120", issue: "42", year: 2023,
    doi: "10.1073/pnas.2305427120",
    note: {
      fr: "Projette les limites mesurées sur les climats futurs. Contenir le réchauffement sous 2 °C éliminerait presque l'exposition aux vagues de chaleur humide incompensables ; la hausse devient brutale à 3 °C.",
      en: "Projects the measured limits onto future climates. Holding warming under 2 °C would nearly eliminate exposure to uncompensable moist heatwaves; the rise becomes sharp at 3 °C."
    }
  },
  vecellio2024: {
    type: "commentary", access: "open",
    authors: "Vecellio, D. J., Huber, M. & Kenney, W. L.",
    title: "Why not 35°C? Reasons for reductions in limits of human thermal tolerance and their implications",
    publication: "Temperature", volume: "11", issue: "4", pages: "302-304", year: 2024,
    doi: "10.1080/23328940.2024.2399952",
    note: {
      fr: "Commentaire de la même équipe, pas une revue indépendante — bon point d'entrée, mais à lire comme tel. Texte intégral lisible sur PubMed Central.",
      en: "A commentary by the same team, not an independent review — a good entry point, but to be read as such. Full text readable on PubMed Central."
    }
  },
  kong2026: {
    type: "article", access: "open",
    authors: "Kong, Q., Vecellio, D. J., Huber, M., Cottle, R. M., Wolf, S. T., Leach, O. K., Fisher, K. G., Bendavid, E. & Kenney, W. L.",
    title: "Exceeding human heat tolerance in a warming, ageing world: a global projection modelling study",
    publication: "The Lancet Planetary Health", pages: "101494", year: 2026,
    doi: "10.1016/j.lanplh.2026.101494",
    note: {
      fr: "Prolonge les travaux de chambre climatique de la même équipe en projection mondiale, en y ajoutant l'âge. Les auteurs précisent que le scénario d'émissions SSP5-8.5 n'a servi qu'à maximiser le signal : leurs résultats sont organisés par paliers de réchauffement et ne dépendent donc pas de ce scénario. Données et carnets de calcul déposés sur Zenodo.",
      en: "Extends the same team's climate-chamber work into a global projection, adding age. The authors note that the SSP5-8.5 emission scenario served only to maximise the warming signal: their results are organised by warming level and so do not depend on that scenario. Data and analysis notebooks deposited on Zenodo."
    }
  },
  myers2014: {
    type: "article", access: "paywall",
    authors: "Myers, S. S., Zanobetti, A., Kloog, I., Huybers, P., Leakey, A. D. B., Bloom, A. J. et al.",
    title: "Increasing CO2 threatens human nutrition",
    publication: "Nature", volume: "510", issue: "7503", pages: "139-142", year: 2014,
    doi: "10.1038/nature13179",
    note: {
      fr: "Mesuré en plein champ. Les deux chiffres repris par le site — deux milliards de personnes carencées, 63 millions d'années de vie perdues par an — sont ceux du résumé. Correctif publié dans Nature 574, E14 (2019).",
      en: "Measured in open-field conditions. The two figures the site uses — two billion people deficient, 63 million life-years lost annually — are those of the abstract. Corrigendum in Nature 574, E14 (2019)."
    }
  },
  iffo2026: {
    type: "report", access: "open",
    authors: "IFFO \u2014 The Marine Ingredients Organisation",
    title: "IFFO's estimates for 2024's fishmeal and fish oil production",
    publication: "IFFO", year: 2026,
    url: "https://www.iffo.com/iffos-estimates-2024s-fishmeal-and-fish-oil-production",
    note: {
      fr: "Source du \u00ab environ un cinqui\u00e8me \u00bb : \u00ab in an average year, Peru accounts for roughly 20% of global fishmeal and fish oil production \u00bb. \u00c0 lire pour ce qu'elle est \u2014 l'organisation professionnelle du secteur, dont les statistiques viennent de ses propres adh\u00e9rents.",
      en: "Source of the \u201cabout a fifth\u201d: \u201cin an average year, Peru accounts for roughly 20% of global fishmeal and fish oil production\u201d. To be read for what it is \u2014 the sector's own trade body, whose statistics come from its members."
    }
  },
  wri_elnino2026: {
    type: "report", access: "open",
    authors: "World Resources Institute",
    title: "2026 Super El Ni\u00f1o Impacts, Explained",
    publication: "World Resources Institute", year: 2026,
    url: "https://www.wri.org/insights/super-el-nino-impacts-explained",
    note: {
      fr: "Rang\u00e9e en rapport et non en plaidoyer, contrairement \u00e0 la tribune de Dasgupta cit\u00e9e ailleurs : c'est une analyse, pas un argumentaire. Source de \u00ab la plus grande p\u00eacherie du monde \u00bb et du d\u00e9calage d'environ un an des impacts sur les incendies.",
      en: "Filed as a report rather than advocacy, unlike the Dasgupta op-ed cited elsewhere: this is analysis, not argument. Source of \u201cthe world's largest fishery\u201d and of the roughly one-year lag in wildfire impacts."
    }
  },
  aquaculturemag2026: {
    type: "media", access: "open",
    authors: "Aquaculture Magazine",
    title: "Peru's Anchovy Fishery Crisis: A Systemic Alert for the Global Industry",
    year: 2026,
    url: "https://aquaculturemag.com/2026/08/31/perus-anchovy-fishery-crisis-a-systemic-alert-for-the-global-industry/",
    note: {
      fr: "Source des chiffres de la saison 2026 : quota de 1 914 049 tonnes contre 3 millions en 2025, suspensions des 12 et 27 mai, 451 000 tonnes p\u00each\u00e9es au 27 mai, production mondiale de farine en recul de 28 % au premier trimestre. C'est l'IMARPE qui attribue les intrusions d'eaux chaudes au Ni\u00f1o c\u00f4tier.",
      en: "Source of the 2026 season figures: a 1,914,049-tonne quota against 3 million in 2025, the 12 and 27 May suspensions, 451,000 tonnes landed by 27 May, and global fishmeal output down 28% in the first quarter. It is IMARPE that attributes the warm-water intrusions to the coastal El Ni\u00f1o."
    }
  },
  larcombe2026: {
    type: "article", access: "open",
    authors: "Larcombe, A. N. & Bierwirth, P. N.",
    title: "Carbon dioxide overload, detected in human blood, suggests a potentially toxic atmosphere within 50 years",
    publication: "Air Quality, Atmosphere & Health", volume: "19", issue: "3", year: 2026,
    doi: "10.1007/s11869-026-01918-5",
    note: {
      fr: "Citée par le site comme source écartée, et non comme appui. Corrélation sur vingt ans sans causalité établie — les auteurs le reconnaissent — et objection physiologique lourde. Elle figure ici parce qu'elle irait dans le sens du site : le tri doit s'appliquer aussi à ce qui nous arrange.",
      en: "Cited by the site as a source set aside, not as support. A twenty-year correlation with no established causality — the authors acknowledge this — and a heavy physiological objection. It appears here because it would support the site's case: the filter must apply to what suits us too."
    }
  },

  patterson1956: {
    type: "article", access: "paywall",
    authors: "Patterson, C.",
    title: "Age of meteorites and the earth",
    publication: "Geochimica et Cosmochimica Acta", volume: "10", issue: "4", pages: "230-237", year: 1956,
    doi: "10.1016/0016-7037(56)90036-9",
    note: {
      fr: "La mesure qui fixe l'âge de la Terre à 4,55 milliards d'années, par datation plomb-plomb de météorites. La valeur admise aujourd'hui, 4,54, tient dans sa barre d'incertitude.",
      en: "The measurement that fixed Earth's age at 4.55 billion years, by lead-lead dating of meteorites. Today's accepted value, 4.54, sits inside its error bar."
    }
  },
  burbidge1957: {
    type: "article", access: "paywall",
    authors: "Burbidge, E. M., Burbidge, G. R., Fowler, W. A. & Hoyle, F.",
    title: "Synthesis of the Elements in Stars",
    publication: "Reviews of Modern Physics", volume: "29", issue: "4", pages: "547-650", year: 1957,
    doi: "10.1103/RevModPhys.29.547",
    note: {
      fr: "L'article fondateur de la nucléosynthèse stellaire — d'où viennent le carbone, l'oxygène et le fer dont nous sommes faits.",
      en: "The founding paper of stellar nucleosynthesis — where the carbon, oxygen and iron we are made of come from."
    }
  },
  canup2001: {
    type: "article", access: "paywall",
    authors: "Canup, R. M. & Asphaug, E.",
    title: "Origin of the Moon in a giant impact near the end of the Earth's formation",
    publication: "Nature", volume: "412", issue: "6848", pages: "708-712", year: 2001,
    doi: "10.1038/35089010",
    note: {
      fr: "La simulation de référence de l'impact géant qui a formé la Lune.",
      en: "The reference simulation of the giant impact that formed the Moon."
    }
  },
  walker2009: {
    type: "article", access: "paywall",
    authors: "Walker, M., Johnsen, S., Rasmussen, S. O., Popp, T., Steffensen, J.-P., Gibbard, P. et al.",
    title: "Formal definition and dating of the GSSP (Global Stratotype Section and Point) for the base of the Holocene using the Greenland NGRIP ice core, and selected auxiliary records",
    publication: "Journal of Quaternary Science", volume: "24", issue: "1", pages: "3-17", year: 2009,
    doi: "10.1002/jqs.1227",
    note: {
      fr: "La définition officielle du début de l'Holocène : 11 700 ans avant l'an 2000, datée dans la glace du Groenland. C'est de là que vient le « onze mille ans ».",
      en: "The official definition of the start of the Holocene: 11,700 years before AD 2000, dated in Greenland ice. This is where the \"eleven thousand years\" comes from."
    }
  },
  marcott2013: {
    type: "article", access: "paywall",
    authors: "Marcott, S. A., Shakun, J. D., Clark, P. U. & Mix, A. C.",
    title: "A Reconstruction of Regional and Global Temperature for the Past 11,300 Years",
    publication: "Science", volume: "339", issue: "6124", pages: "1198-1201", year: 2013,
    doi: "10.1126/science.1228026",
    note: {
      fr: "La reconstruction d'où vient la « fenêtre stable ». Les auteurs précisent eux-mêmes que la toute fin de leur série, au XXe siècle, n'est pas robuste : le site ne s'appuie que sur la partie holocène, pas sur cette fin-là.",
      en: "The reconstruction the \"stable window\" comes from. The authors themselves note that the very end of their series, in the 20th century, is not robust: the site relies on the Holocene portion only, not on that tail."
    }
  },
  steffen2015: {
    type: "article", access: "open",
    authors: "Steffen, W., Broadgate, W., Deutsch, L., Gaffney, O. & Ludwig, C.",
    title: "The trajectory of the Anthropocene: The Great Acceleration",
    publication: "The Anthropocene Review", volume: "2", issue: "1", pages: "81-98", year: 2015,
    doi: "10.1177/2053019614564785",
    note: {
      fr: "L'article qui établit et nomme la Grande Accélération : douze courbes socio-économiques et douze courbes du système Terre, toutes redressées vers 1950.",
      en: "The paper that establishes and names the Great Acceleration: twelve socio-economic curves and twelve Earth-system curves, all bending upward around 1950."
    }
  },

  famiglietti2011: {
    type: "article", access: "paywall",
    authors: "Famiglietti, J. S., Lo, M., Ho, S. L., Bethune, J., Anderson, K. J., Syed, T. H., Swenson, S. C., de Linage, C. R. & Rodell, M.",
    title: "Satellites measure recent rates of groundwater depletion in California's Central Valley",
    publication: "Geophysical Research Letters", volume: "38", issue: "3", year: 2011,
    doi: "10.1029/2010GL046442",
    note: {
      fr: "La mesure primaire derrière la comparaison avec le lac Mead : 30,9 km³ perdus d'octobre 2003 à mars 2010, pour les bassins du Sacramento et du San Joaquin. Le lac Mead fait environ 32 km³ — d'où « près de l'équivalent », et non une fois et demie.",
      en: "The primary measurement behind the Lake Mead comparison: 30.9 km³ lost from October 2003 to March 2010, for the Sacramento and San Joaquin basins. Lake Mead holds about 32 km³ — hence « close to the equivalent », not one and a half times."
    }
  },
  abidin2011: {
    type: "article", access: "paywall",
    authors: "Abidin, H. Z., Andreas, H., Gumilar, I., Fukuda, Y., Pohan, Y. E. & Deguchi, T.",
    title: "Land subsidence of Jakarta (Indonesia) and its relation with urban development",
    publication: "Natural Hazards", volume: "59", issue: "3", pages: "1753-1771", year: 2011,
    doi: "10.1007/s11069-011-9866-9",
    note: {
      fr: "Nivellement, GPS et InSAR sur Jakarta de 1974 à 2010 : 3 à 10 cm par an en général, jusqu'à 20-28 cm par an localement. C'est de là que viennent les 2,4 mètres cumulés entre 1982 et 1997 aux endroits les plus touchés.",
      en: "Levelling, GPS and InSAR over Jakarta from 1974 to 2010: 3 to 10 cm per year typically, up to 20-28 cm per year locally. This is the source of the 2.4 metres accumulated between 1982 and 1997 at the worst-affected sites."
    }
  },

  neukom2019: {
    type: "article", access: "paywall",
    authors: "Neukom, R., Steiger, N., Gómez-Navarro, J. J., Wang, J. & Werner, J. P.",
    title: "No evidence for globally coherent warm and cold periods over the preindustrial Common Era",
    publication: "Nature", volume: "571", issue: "7766", pages: "550-554", year: 2019,
    doi: "10.1038/s41586-019-1401-2",
    note: {
      fr: "L'article qui répond à l'objection médiévale. Sur deux mille ans, aucun épisode chaud ou froid n'a été mondialement synchrone : le minimum du Petit Âge glaciaire se répartit du quinzième au dix-neuvième siècle selon les régions. La période la plus chaude, elle, tombe au vingtième siècle pour plus de 98 % de la surface du globe.",
      en: "The paper that answers the medieval objection. Over two thousand years, no warm or cold episode was globally synchronous: the coldest point of the Little Ice Age is spread from the fifteenth to the nineteenth century depending on the region. The warmest period, by contrast, falls in the twentieth century for more than 98% of the globe's surface."
    }
  },
  pages2k2019: {
    type: "article", access: "paywall",
    authors: "PAGES 2k Consortium",
    title: "Consistent multidecadal variability in global temperature reconstructions and simulations over the Common Era",
    publication: "Nature Geoscience", volume: "12", pages: "643-649", year: 2019,
    doi: "10.1038/s41561-019-0400-0",
    note: {
      fr: "Le pendant du précédent, utile contre l'attaque d'un cran en dessous — celle qui vise les reconstructions elles-mêmes. Reconstructions et simulations s'accordent sur la variabilité multidécennale de l'ère commune.",
      en: "The companion paper, useful against the objection one level down — the one that targets the reconstructions themselves. Reconstructions and simulations agree on multidecadal variability over the Common Era."
    }
  },

  supran2023: {
    type: "article", access: "paywall",
    authors: "Supran, G., Rahmstorf, S. & Oreskes, N.",
    title: "Assessing ExxonMobil's global warming projections",
    publication: "Science", volume: "379", issue: "6628", pages: "eabk0063", year: 2023,
    doi: "10.1126/science.abk0063",
    note: {
      fr: "Compare les projections internes d'ExxonMobil, de la fin des années 1970 à 2003, à celles des laboratoires universitaires et publics de la même époque. C'est la seule pièce du site où l'écart entre savoir et agir se lit à l'intérieur d'une organisation, sur la base des mêmes chiffres, plutôt que de se déduire.",
      en: "Compares ExxonMobil's internal projections, from the late 1970s to 2003, with those of academic and government laboratories of the same period. It is the one item on this site where the gap between knowing and acting can be read inside a single organisation, working from the same numbers, rather than inferred."
    }
  },

  /* ---------- Rapports et institutions ---------- */

  noaa_cpc_enso: {
    type: "report", access: "open",
    authors: "NOAA Climate Prediction Center",
    title: "ENSO Diagnostic Discussion",
    publication: "National Oceanic and Atmospheric Administration", year: 2026,
    url: "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/ensodisc.shtml",
    note: {
      fr: "Bulletin mensuel. Les valeurs citées par le site sont celles du 13 août 2026 : indice Niño 3.4 à +1,4 °C en juillet, plus de 90 % de probabilité d'un événement très fort à l'hiver 2026-2027, 69 % de dépasser +2,5 °C d'octobre à décembre. Le lien pointe vers le bulletin en cours, révisé chaque mois : il aura donc changé quand vous le lirez.",
      en: "Monthly bulletin. The values the site cites are those of 13 August 2026: Niño 3.4 at +1.4 °C in July, better than 90% probability of a very strong event in the 2026-2027 winter, 69% of exceeding +2.5 °C from October to December. The link points to the current bulletin, revised monthly: it will have changed by the time you read it."
    }
  },

  jrc_mars_2026_07: {
    type: "report", access: "open",
    authors: "Commission européenne, Joint Research Centre",
    title: "JRC MARS Bulletin — Crop monitoring in Europe, July 2026",
    publication: "Vol. 34 No 6", year: 2026,
    doi: "10.2760/5926801",
    url: "https://joint-research-centre.ec.europa.eu/jrc-news-and-updates/heatwaves-impact-summer-and-winter-crops-2026-07-27_en",
    note: {
      fr: "Le bulletin de juillet, cité à côté de celui d'août : une saison isolée serait de la météo, c'est la suite des bulletins qui documente une dégradation. Système officiel de suivi des cultures de l'Union, publié chaque mois.",
      en: "The July bulletin, cited alongside the August one: a single season would be weather; it is the succession of bulletins that documents a deterioration. The EU's official monthly crop monitoring system."
    }
  },
  jrc_mars_2026_08: {
    type: "report", access: "open",
    authors: "Commission européenne, Joint Research Centre",
    title: "JRC MARS Bulletin — Crop monitoring in Europe, August 2026",
    publication: "Vol. 34 No 7", year: 2026,
    doi: "10.2760/8251836",
    url: "https://joint-research-centre.ec.europa.eu/jrc-news-and-updates/exceptionally-dry-and-hot-weather-threatens-summer-crops-2026-08-24_en",
    note: {
      fr: "Le bulletin ne rattache pas ces pertes au changement climatique : il rapporte une météo et des rendements. Le site s'en tient à ce qu'il dit. Le « jusqu'à 14 % » est le pire cas des cultures d'été, pas une moyenne, et les céréales d'hiver y sont autour de leur moyenne quinquennale.",
      en: "The bulletin does not attribute these losses to climate change: it reports weather and yields. The site keeps to what it says. The \"up to 14%\" is the worst case for summer crops, not an average, and winter cereals are around their five-year average in it."
    }
  },
  unep_overshoot2026: {
    type: "report", access: "open",
    authors: "Programme des Nations unies pour l'environnement (PNUE / UNEP)",
    title: "Limiting Overshoot: Navigating exceedance of 1.5°C and pathways towards return",
    publication: "UN Environment Programme, Nairobi", year: 2026,
    url: "https://wedocs.unep.org/items/156d074c-ab1d-4833-acf8-6343589ede9b",
    note: {
      fr: "Premier rapport du PNUE consacré au dépassement de 1,5 °C, publié le 2 septembre 2026 ; 139 pages. Il cite Forster et al. 2026 pour le réchauffement d'origine humaine et Foster & Rahmstorf 2026 pour l'accélération — les deux articles que ce site cite par ailleurs, et qu'il prend soin de distinguer. Les fourchettes accompagnant 1,8 °C (1,7-2,2) et 2,6 °C (1,9-3,6) sont les siennes.",
      en: "UNEP's first report devoted to exceeding 1.5 °C, published 2 September 2026; 139 pages. It cites Forster et al. 2026 for human-induced warming and Foster & Rahmstorf 2026 for the acceleration — the two papers this site cites elsewhere, and which it is careful to keep apart. The ranges accompanying 1.8 °C (1.7-2.2) and 2.6 °C (1.9-3.6) are its own."
    }
  },
  ipcc_sr15: {
    type: "report", access: "open",
    authors: "GIEC / IPCC",
    title: "Global Warming of 1.5 °C — Special Report",
    publication: "Intergovernmental Panel on Climate Change", year: 2018,
    doi: "10.1017/9781009157940",
    url: "https://www.ipcc.ch/sr15/",
    note: {
      fr: "Le rapport spécial qui compare point par point un monde à +1,5 °C et un monde à +2 °C. Publié en 2018 ; le DOI renvoie à l'édition imprimée Cambridge University Press de 2022.",
      en: "The special report comparing a +1.5 °C world with a +2 °C world point by point. Published in 2018; the DOI points to the 2022 Cambridge University Press printed edition."
    }
  },
  ipcc_ar6_syr: {
    type: "report", access: "open",
    authors: "GIEC / IPCC",
    title: "Climate Change 2023: Synthesis Report — Sixth Assessment Report",
    publication: "Intergovernmental Panel on Climate Change", year: 2023,
    doi: "10.59327/IPCC/AR6-9789291691647",
    url: "https://www.ipcc.ch/report/ar6/syr/",
    note: {
      fr: "La synthèse des trois groupes de travail. C'est de là que vient l'écart entre les futurs décrit en conclusion — et le rappel qu'il se joue sur des choix, pas sur une fatalité.",
      en: "The synthesis of the three working groups. This is where the gap between futures described in the conclusion comes from — and the reminder that it turns on choices, not on fate."
    }
  },

  ipcc_ar6_wg1_ch2: {
    type: "report", access: "open",
    authors: "GIEC / IPCC",
    title: "Sixth Assessment Report, Working Group I — Chapter 2: Changing State of the Climate System",
    publication: "Intergovernmental Panel on Climate Change", year: 2021,
    url: "https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-2/",
    note: {
      fr: "Synthèse de référence pour le paléoclimat, le Dryas récent et le forçage orbital.",
      en: "Reference synthesis for palaeoclimate, the Younger Dryas and orbital forcing."
    }
  },
  unep_sofn2026: {
    type: "report", access: "open",
    authors: "UNEP",
    title: "State of Finance for Nature 2026",
    publication: "United Nations Environment Programme", year: 2026,
    url: "https://www.unep.org/resources/state-finance-nature-2026",
    note: {
      fr: "Source du rapport de 1 à 30 : environ 7 300 milliards de dollars vers des activités qui dégradent la nature en 2023, contre environ 220 milliards vers les solutions fondées sur la nature.",
      en: "Source of the 1-to-30 ratio: about US$7.3 trillion to nature-negative activities in 2023, against about US$220 billion to nature-based solutions."
    }
  },
  gca_nature2026: {
    type: "report", access: "open",
    authors: "Global Center on Adaptation",
    title: "Investing in Nature — Pathways to Scale Investments in Nature-based Solutions for Climate Adaptation",
    year: 2026,
    url: "https://gca.org/news/new-report-shows-investing-in-nature-can-deliver-up-to-eight-dollars-in-benefits-for-every-dollar-spent-on-climate-adaptation/",
    note: {
      fr: "Donne un rapport bénéfice-coût de 2 à 8 pour des projets bien conçus — un intervalle, pas un plafond à citer seul.",
      en: "Gives a benefit-cost ratio of 2 to 8 for well-designed projects — a range, not a ceiling to quote on its own."
    }
  },
  edf_rex2025: {
    type: "report", access: "open",
    authors: "EDF",
    title: "Après l'épisode des méduses en août 2025 : retour d'expérience et actions renforcées à Gravelines",
    year: 2026,
    url: "https://www.edf.fr/apres-l-episode-des-meduses-en-aout-2025-retour-d-experience-et-actions-renforcees-a-gravelines",
    note: {
      fr: "Publié le 29 juin 2026, six semaines avant que l'épisode ne se reproduise. L'exploitant documente lui-même le précédent et les parades prises.",
      en: "Published 29 June 2026, six weeks before the episode recurred. The operator documents the precedent and the measures taken."
    }
  },

  usgs_pp437h: {
    type: "report", access: "open",
    authors: "Poland, J. F., Lofgren, B. E., Ireland, R. L. & Pugh, R. G.",
    title: "Land Subsidence in the San Joaquin Valley, California, as of 1972 — Professional Paper 437-H",
    publication: "U.S. Geological Survey", year: 1975,
    url: "https://pubs.usgs.gov/publication/pp437H",
    note: {
      fr: "L'étude primaire de l'affaissement de la vallée de San Joaquin, par l'équipe qui l'a mesuré au nivellement, borne par borne. Ireland, à qui l'USGS crédite la photographie de la section, en est coauteur avec Poland, qui y figure.",
      en: "The primary study of San Joaquin Valley subsidence, by the team that measured it by levelling, benchmark by benchmark. Ireland, to whom the USGS credits the photograph used in this section, is a co-author alongside Poland, who appears in it."
    }
  },
  nasa_nisar_mexico2026: {
    type: "report", access: "open",
    authors: "NASA",
    title: "US-Indian Space Mission Maps Extreme Subsidence in Mexico City",
    publication: "National Aeronautics and Space Administration", year: 2026,
    url: "https://www.nasa.gov/missions/nisar/us-indian-space-mission-maps-extreme-subsidence-in-mexico-city/",
    note: {
      fr: "Communiqué du 29 avril 2026, source primaire du « plus de 2 cm par mois » : mesures préliminaires de NISAR entre octobre 2025 et janvier 2026, en saison sèche. La NASA écrit « quelque 20 millions » d'habitants pour l'agglomération, là où la presse retient 22 millions.",
      en: "Release of 29 April 2026, the primary source for « more than 2 cm per month »: preliminary NISAR measurements between October 2025 and January 2026, in the dry season. NASA writes « some 20 million » people for the metropolitan area, where the press uses 22 million."
    }
  },
  jpl_grace_ca2009: {
    type: "report", access: "open",
    authors: "NASA Jet Propulsion Laboratory",
    title: "NASA Data Reveal Major Groundwater Loss in California",
    publication: "NASA/JPL-Caltech", year: 2009,
    url: "https://www.jpl.nasa.gov/news/nasa-data-reveal-major-groundwater-loss-in-california/",
    note: {
      fr: "Le communiqué qui a fait connaître la comparaison. Sa formulation exacte est « presque de quoi remplir le lac Mead », et elle porte sur la Central Valley et la Sierra Nevada réunies — deux précisions que le site avait perdues.",
      en: "The release that made the comparison known. Its exact wording is « nearly enough water combined to fill Lake Mead », and it covers the Central Valley and the Sierra Nevada together — two details the site had lost."
    }
  },

  charney1979: {
    type: "report", access: "open",
    authors: "Ad Hoc Study Group on Carbon Dioxide and Climate (Charney, J. G., chair) — National Research Council",
    title: "Carbon Dioxide and Climate: A Scientific Assessment",
    publication: "National Academy of Sciences", year: 1979,
    doi: "10.17226/12181",
    note: {
      fr: "Le rapport Charney, où la question scientifique se referme onze ans avant la date politique. Sa formulation exacte : le réchauffement le plus probable pour un doublement du CO₂ est « proche de 3 °C, avec une erreur probable de 1,5 °C ». Quarante-cinq ans plus tard, l'AR6 retient 3 °C, avec une plage probable de 2,5 à 4 °C : la fourchette s'est resserrée, son centre n'a pas bougé.",
      en: "The Charney Report, where the scientific question closes eleven years before the political date. Its exact wording: the most probable warming for a doubling of CO₂ is “near 3°C with a probable error of ±1.5°C”. Forty-five years later, AR6 gives 3 °C with a likely range of 2.5 to 4 °C: the range narrowed, its centre did not move."
    }
  },

  /* ---------- Jeux de donnees ---------- */

  noaa_gml_growth: {
    type: "dataset", access: "open",
    authors: "NOAA Global Monitoring Laboratory",
    title: "Trends in Atmospheric Carbon Dioxide — annual mean growth rate, Mauna Loa",
    url: "https://gml.noaa.gov/ccgg/trends/gr.html",
    note: {
      fr: "Le « +2,6 ppm/an » de la section sur les points de bascule est la moyenne des taux annuels publiés ici pour 2015 à 2025 : 2,95 · 3,03 · 1,90 · 2,85 · 2,49 · 2,30 · 2,35 · 1,84 · 3,32 · 3,33 · 2,23, soit 2,60.",
      en: "The \"+2.6 ppm/yr\" in the tipping points section is the mean of the annual rates published here for 2015 to 2025: 2.95 · 3.03 · 1.90 · 2.85 · 2.49 · 2.30 · 2.35 · 1.84 · 3.32 · 3.33 · 2.23, giving 2.60."
    }
  },

  gistemp: {
    type: "dataset", access: "open",
    authors: "NASA Goddard Institute for Space Studies",
    title: "GISTEMP v4 — GISS Surface Temperature Analysis",
    url: "https://data.giss.nasa.gov/gistemp/",
    note: {
      fr: "Série air du graphique signal/bruit, et donnée source de la spirale climatique. Anomalies par rapport à la moyenne 1951-1980.",
      en: "Air series of the signal/noise chart, and the data behind the climate spiral. Anomalies relative to the 1951-1980 mean."
    }
  },
  noaa_ohc: {
    type: "dataset", access: "open",
    authors: "NOAA National Centers for Environmental Information",
    title: "World Ocean Heat Content 0-2000 m, annual series",
    url: "https://www.ncei.noaa.gov/access/global-ocean-heat-content/",
    note: {
      fr: "Série océan du graphique signal/bruit, erreur type comprise. La série annuelle commence en 2005 : c'est elle qui borne la fenêtre du graphique.",
      en: "Ocean series of the signal/noise chart, standard error included. The annual series starts in 2005, which is what bounds the chart's window."
    }
  },
  nasa_grace: {
    type: "dataset", access: "open",
    authors: "NASA / JPL-Caltech",
    title: "GRACE and GRACE-FO — Gravity Recovery and Climate Experiment",
    url: "https://grace.jpl.nasa.gov/",
    note: {
      fr: "Permet de peser les nappes phréatiques depuis l'orbite.",
      en: "Makes it possible to weigh aquifers from orbit."
    }
  },
  nisar: {
    type: "dataset", access: "open",
    authors: "NASA / ISRO",
    title: "NISAR — NASA-ISRO Synthetic Aperture Radar",
    url: "https://nisar.jpl.nasa.gov/",
    note: {
      fr: "Mesure l'affaissement du sol, notamment celui de Mexico.",
      en: "Measures land subsidence, including Mexico City's."
    }
  },

  /* ---------- Plaidoyers et presse ---------- */

  carbonbrief_elnino2026: {
    type: "media", access: "open",
    authors: "McSweeney, R. & Dunne, D.",
    title: "Explainer: How the 'super El Niño' will reshape the world's weather",
    publication: "Carbon Brief", year: 2026,
    url: "https://interactive.carbonbrief.org/el-nino-explainer/index.html",
    note: {
      fr: "Explication visuelle du mécanisme d'ENSO — alizés, remontée d'eau froide, rétroaction — que cette page ne détaille pas. Journalisme scientifique, pas un article revu par les pairs : le genre compte, même quand la qualité est là. Publié le 18 août 2026 sous licence Creative Commons. Le record de 2015-2016 à +2,75 °C vient de là.",
      en: "A visual explanation of the ENSO mechanism — trade winds, cold upwelling, feedback — which this page does not spell out. Science journalism, not a peer-reviewed paper: genre matters even when the quality is there. Published 18 August 2026 under a Creative Commons licence. The 2015-2016 record of +2.75 °C comes from here."
    }
  },

  wri_dasgupta2026: {
    type: "advocacy", access: "open",
    authors: "Dasgupta, A.",
    title: "The Best Defense Against 'Natural' Disasters Is Nature Itself",
    publication: "World Resources Institute — Insights / Commentary", year: 2026,
    url: "https://www.wri.org/insights/restoring-nature-fights-wildfires-heat-floods",
    note: {
      fr: "Texte de plaidoyer signé par le PDG d'une organisation qui promeut ces solutions. Le fond est sourcé, mais le genre reste un argumentaire — et le site le dit au point d'usage.",
      en: "An advocacy piece by the CEO of an organisation that promotes these solutions. The substance is sourced, but the genre is argument — and the site says so at the point of use."
    }
  },
  afp_2026_08_11: {
    type: "media", access: "open",
    authors: "AFP",
    title: "Entre méduses et canicules, l'été 2026 met le parc nucléaire d'EDF à l'épreuve",
    year: 2026,
    url: "https://www.connaissancedesenergies.org/afp/entre-meduses-et-canicules-lete-2026-met-le-parc-nucleaire-dedf-a-lepreuve-260811",
    note: {
      fr: "Les taux d'indisponibilité pour cause climatique ne sont pas une statistique officielle : ils sont calculés par l'AFP à partir des données qu'EDF publie réacteur par réacteur depuis 2015.",
      en: "Climate-driven unavailability rates are not an official statistic: AFP computes them from the reactor-by-reactor data EDF has published since 2015."
    }
  },
  franceinfo_2026_08_12: {
    type: "media", access: "open",
    authors: "franceinfo",
    title: "Nouveau record d'indisponibilité du parc nucléaire français, avec 20,4 % de puissance manquante",
    year: 2026,
    url: "https://www.franceinfo.fr/environnement/energie/nucleaire/nouveau-record-d-indisponibilite-du-parc-nucleaire-francais-avec-20-4-de-puissance-manquante-mercredi_8144486.html"
  },
  rotwkg1912: {
    type: "media", access: "public-domain",
    authors: "Rodney and Otamatea Times, Waitemata and Kaipara Gazette",
    title: "Coal Consumption Affecting Climate",
    year: 1912,
    url: "https://paperspast.natlib.govt.nz/newspapers/ROTWKG19120814.2.56.5",
    note: {
      fr: "Fac-similé du 14 août 1912, archives de la Bibliothèque nationale de Nouvelle-Zélande. Le texte reprend une note parue dans Popular Mechanics en mars 1912.",
      en: "Facsimile of 14 August 1912, National Library of New Zealand archives. The text follows a note published in Popular Mechanics in March 1912."
    }
  },

  little2009: {
    type: "media", access: "paywall",
    authors: "Little, J. B.",
    title: "The Ogallala Aquifer: Saving a Vital U.S. Water Source",
    publication: "Scientific American", year: 2009,
    url: "https://www.scientificamerican.com/article/the-ogallala-aquifer/",
    note: {
      fr: "Journalisme de magazine, pas un article revu par les pairs — le genre compte. C'est la source des deux chiffres de l'Ogallala : au moins un cinquième de la récolte agricole annuelle des États-Unis, et un déficit de pompage égal au débit du Colorado dès 1975.",
      en: "Magazine journalism, not a peer-reviewed paper — genre matters. It is the source of both Ogallala figures: at least one fifth of the annual US agricultural harvest, and an overdraft equal to the flow of the Colorado River by 1975."
    }
  },

  /* ---------- Sources historiques ---------- */

  foote1856: {
    type: "article", access: "public-domain",
    authors: "Foote, E.",
    title: "Circumstances Affecting the Heat of the Sun's Rays",
    publication: "The American Journal of Science and Arts", volume: "XXII", pages: "382-383", year: 1856,
    url: "https://publicdomainreview.org/collection/first-paper-to-link-co2-and-global-warming-by-eunice-foote-1856/"
  },
  arrhenius1896: {
    type: "article", access: "public-domain",
    authors: "Arrhenius, S.",
    title: "On the Influence of Carbonic Acid in the Air upon the Temperature of the Ground",
    publication: "The London, Edinburgh, and Dublin Philosophical Magazine and Journal of Science",
    volume: "41", pages: "237-276", year: 1896,
    url: "https://en.wikisource.org/wiki/On_the_Influence_of_Carbonic_Acid_in_the_Air_upon_the_Temperature_of_the_Ground"
  },
  hansen1988: {
    type: "report", access: "open",
    authors: "Hansen, J. E.",
    title: "Statement before the U.S. Senate Committee on Energy and Natural Resources, 23 June 1988",
    year: 1988,
    url: "https://pulitzercenter.org/sites/default/files/june_23_1988_senate_hearing_1.pdf"
  },
  sagan1985: {
    type: "media", access: "open",
    authors: "Sagan, C.",
    title: { fr: "Témoignage devant le Congrès des États-Unis sur l'effet de serre",
             en: "Testimony before the U.S. Congress on the greenhouse effect" },
    year: 1985,
    url: "https://youtu.be/Wp-WiNXH6hI"
  },
  sagan1994: {
    type: "book", access: "paywall",
    authors: "Sagan, C.",
    title: "Pale Blue Dot: A Vision of the Human Future in Space",
    publication: "Random House", year: 1994,
    note: {
      fr: "Deux extraits courts et attribués ouvrent le site. Citation d'usage normal, pas de reproduction du passage intégral.",
      en: "Two short, attributed excerpts open the site. Normal quotation, not a reproduction of the full passage."
    }
  },
  eratosthene: {
    type: "media", access: "open",
    authors: "Sagan, C. — Cosmos",
    title: { fr: "Ératosthène mesure la circonférence de la Terre",
             en: "Eratosthenes measures Earth's circumference" },
    year: 1980,
    url: "https://youtu.be/G8cbIWMv0rI"
  },

  arrhenius1908: {
    type: "book", access: "public-domain",
    authors: "Arrhenius, S.",
    title: "Worlds in the Making: The Evolution of the Universe",
    publication: "Harper & Brothers, New York (trad. H. Borns)", year: 1908,
    url: "https://www.gutenberg.org/ebooks/69022",
    note: {
      fr: "Le livre où Arrhenius espère « des âges au climat plus égal et meilleur […] au bénéfice d'une humanité qui se multiplie rapidement ». Il figure au registre parce qu'il affaiblit la thèse du site plutôt qu'il ne l'appuie : l'homme cité comme sachant attendait une amélioration. Texte intégral dans le domaine public.",
      en: "The book in which Arrhenius hopes for “ages with more equable and better climates […] for the benefit of rapidly propagating mankind”. It is in the registry because it weakens the site's case rather than supporting it: the man cited as knowing expected an improvement. Full text in the public domain."
    }
  },

  /* ---------- Sources visuelles ----------
     Rappel : chaque visuel porte aussi son credit au point d'usage, dans le
     figcaption. Le registre ne remplace pas cette obligation, il la double. */

  usgs_poland: {
    type: "media", access: "public-domain",
    authors: "Ireland, R. L. — U.S. Geological Survey",
    title: "Land Subsidence in the San Joaquin Valley",
    url: "https://www.usgs.gov/media/images/land-subsidence-san-joaquin-valley",
    note: {
      fr: "Domaine public. Environ 9 mètres d'affaissement en une vie humaine, vallée de San Joaquin. L'USGS crédite cette photographie à deux personnes : à Richard Ireland sur la page liée ici, à Joseph F. Poland sur une autre (« Location of maximum land subsidence in the United States »). Nous retenons Ireland, plus vraisemblable : Poland est l'homme qui pose dans l'image.",
      en: "Public domain. About 9 metres of subsidence within a human lifetime, San Joaquin Valley. The USGS credits this photograph to two people: to Richard Ireland on the page linked here, to Joseph F. Poland on another (“Location of maximum land subsidence in the United States”). We keep Ireland, the more plausible: Poland is the man posing in the image."
    }
  },
  nasa_svs_spiral: {
    type: "media", access: "public-domain",
    authors: "SubbaRao, M. (NASA/GSFC) & Hawkins, E. (NCAS, University of Reading)",
    title: "NASA Climate Spiral, 1880-present",
    publication: "NASA Scientific Visualization Studio",
    url: "https://svs.gsfc.nasa.gov/5190/",
    note: {
      fr: "Domaine public. Construite à partir de GISTEMP v4, mise à jour chaque mois.",
      en: "Public domain. Built from GISTEMP v4, updated monthly."
    }
  },
  wikimedia_cosmic_calendar: {
    type: "media", access: "open",
    authors: "Efbrazil",
    title: "Cosmic Calendar (extended by 'The Final Second')",
    publication: "Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Cosmic_Calendar_(extended_by_%22The_Final_Second%22).png",
    note: {
      fr: "Licence CC BY-SA 3.0 — le crédit et la licence doivent rester affichés au point d'usage.",
      en: "CC BY-SA 3.0 — credit and licence must remain displayed at the point of use."
    }
  },
  hawkins_spirals: {
    type: "media", access: "open",
    authors: "Hawkins, E.",
    title: "Climate spirals",
    publication: "University of Reading",
    url: "https://ed-hawkins.github.io/climate-visuals/spirals.html"
  }
};
