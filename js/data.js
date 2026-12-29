/* ============================================================
   Entrepierres au cœur — catalogue des archives
   Chaque entrée : cat (photo | bulletin | pv | presse),
   title, date, desc, link (optionnel), status ("en ligne" ou
   "à numériser"), tags pour la recherche.
   ============================================================ */

const ARCHIVES = [

  /* ---------- BULLETINS COMMUNAUX ---------- */
  {
    cat: "bulletin",
    title: "Entrepierres Infos n°113",
    date: "Mars 2026",
    status: "en ligne",
    desc: "Dernier « mot du maire » de Florence Cheilan (lettre de fin de mandat, citation de Jaurès), gratifoire de printemps du 15 mars, dossier sanitaire de l'eau du SIVU Salignac-Entrepierres, page d'histoire signée J.-P. Cling.",
    link: "documents/bulletins/EI113_mar2026.pdf",
    tags: "maire cheilan gratifoire eau histoire fin de mandat"
  },
  {
    cat: "bulletin",
    title: "L'Écho d'Entrepierres n°1",
    date: "Avril 2026",
    status: "en ligne",
    desc: "Premier numéro de la nouvelle mandature après l'élection municipale du 15 mars 2026.",
    link: "documents/bulletins/echo1_avr2026.pdf",
    tags: "élection municipale Alpe nouvelle équipe"
  },
  {
    cat: "bulletin",
    title: "L'Écho d'Entrepierres n°2",
    date: "Mai 2026",
    status: "en ligne",
    desc: "Bulletin communal — vie de la commune, équipements et actualités du printemps.",
    link: "documents/bulletins/echo2_mai2026.pdf",
    tags: "printemps équipements"
  },
  {
    cat: "bulletin",
    title: "L'Écho d'Entrepierres n°3",
    date: "Juillet 2026",
    status: "en ligne",
    desc: "Bulletin communal — actualités estivales, référence citée dans la synthèse d'archives du mandat 2020-2026.",
    link: "documents/bulletins/echo3_jul2026.pdf",
    tags: "été"
  },
  {
    cat: "bulletin",
    title: "L'Écho d'Entrepierres n°4",
    date: "Septembre 2026",
    status: "en ligne",
    desc: "Numéro essentiellement consacré à la page d'histoire — valorisation patrimoniale locale.",
    link: "documents/bulletins/echo4_sep2026.pdf",
    tags: "histoire patrimoine septembre"
  },
  {
    cat: "bulletin",
    title: "L'Écho d'Entrepierres n°5",
    date: "Novembre 2026",
    status: "en ligne",
    desc: "Bulletin communal — actualités de l'automne 2026 sous la nouvelle mandature.",
    link: "documents/bulletins/echo5_nov2026.pdf",
    tags: "automne novembre"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°60",
    date: "Juin 2020",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_60_juin_2020.pdf",
    tags: "bulletin ei 60 2020 juin mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°61",
    date: "Septembre 2020",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_61_septembre_2020.pdf",
    tags: "bulletin ei 61 2020 septembre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°62",
    date: "Octobre 2020",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_62_octobre_2020.pdf",
    tags: "bulletin ei 62 2020 octobre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°63",
    date: "Novembre 2020",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_63_novembre_2020.pdf",
    tags: "bulletin ei 63 2020 novembre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°64",
    date: "Décembre 2020",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_64_decembre_2020.pdf",
    tags: "bulletin ei 64 2020 decembre fin d'annee mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°65",
    date: "Janvier 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_65_janvier_2021.pdf",
    tags: "bulletin ei 65 2021 janvier mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°66",
    date: "Février 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_66_fevrier_2021.pdf",
    tags: "bulletin ei 66 2021 fevrier mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°67",
    date: "Mars 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_67_mars_2021.pdf",
    tags: "bulletin ei 67 2021 mars mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°68",
    date: "Avril 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_68_avril_2021_tirage.pdf",
    tags: "bulletin ei 68 2021 avril tirage mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°69",
    date: "Mai 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_69_mai_2021_site.pdf",
    tags: "bulletin ei 69 2021 mai mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°70",
    date: "Juin 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_70_juin_2021.pdf",
    tags: "bulletin ei 70 2021 juin mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°71",
    date: "Septembre 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_71_septembre_2021_impression.pdf",
    tags: "bulletin ei 71 2021 septembre impression mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°72",
    date: "Octobre 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_72_octobre_2021.pdf",
    tags: "bulletin ei 72 2021 octobre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°73",
    date: "Novembre 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_73_novembre_2021.pdf",
    tags: "bulletin ei 73 2021 novembre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°74",
    date: "Décembre 2021",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_74_decembre_2021.pdf",
    tags: "bulletin ei 74 2021 decembre fin d'annee mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°75",
    date: "Janvier 2022",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_75_janvier_2022_tirage.pdf",
    tags: "bulletin ei 75 2022 janvier tirage mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°76",
    date: "Février 2022",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_76_fevrier_2022.pdf",
    tags: "bulletin ei 76 2022 fevrier mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°77",
    date: "Mars 2022",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_77_mars_2022.pdf",
    tags: "bulletin ei 77 2022 mars mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°78",
    date: "Avril 2022",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_78_avril_2022.pdf",
    tags: "bulletin ei 78 2022 avril mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°79",
    date: "Juin 2022",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/n_79_juin_2022.pdf",
    tags: "bulletin ei 79 2022 juin mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°81",
    date: "Octobre 2022",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_81_octobre_2022.pdf",
    tags: "bulletin ei 81 2022 octobre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°83",
    date: "Décembre 2022",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/2022_ei_decembre.pdf",
    tags: "bulletin ei 83 2022 decembre fin d'annee mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info — janvier 2023",
    date: "Janvier 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/2023_ei_janvier.pdf",
    tags: "bulletin ei 2023 janvier voeux mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info — mars 2023",
    date: "Mars 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/ei_mars_2023.pdf",
    tags: "bulletin ei 2023 mars espace de loisirs mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°87",
    date: "Avril 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/ei_87_avril_2023.pdf",
    tags: "bulletin ei 87 2023 avril mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°89",
    date: "Juin 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_89_juin_2023.pdf",
    tags: "bulletin ei 89 2023 juin mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°90",
    date: "Septembre 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_90_septembre_2023.pdf",
    tags: "bulletin ei 90 2023 septembre rentree mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°91",
    date: "Octobre 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_91_octobre_2023.pdf",
    tags: "bulletin ei 91 2023 octobre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°92",
    date: "Novembre 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_92_novembre_2023.pdf",
    tags: "bulletin ei 92 2023 novembre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°93",
    date: "Décembre 2023",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_93_decembre_2023.pdf",
    tags: "bulletin ei 93 2023 decembre fin d'annee mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°94",
    date: "Janvier 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_94_janvier_2024.pdf",
    tags: "bulletin ei 94 2024 janvier mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°95",
    date: "Février 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_95_fevrier_2024.pdf",
    tags: "bulletin ei 95 2024 fevrier mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°96",
    date: "Mars-Avril 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_96_mars_avril_2024.pdf",
    tags: "bulletin ei 96 2024 mars avril mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°97",
    date: "Mai 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_97_mai_2024.pdf",
    tags: "bulletin ei 97 2024 mai mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°98",
    date: "Juin 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_98_juin_2024.pdf",
    tags: "bulletin ei 98 2024 juin mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°99",
    date: "Été-Automne 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_99.pdf",
    tags: "bulletin ei 99 2024 canicule rentree mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°100",
    date: "Novembre 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_n_100_novembre_2024.pdf",
    tags: "bulletin ei 100 2024 novembre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°101",
    date: "Décembre 2024",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_101_decembre_2024.pdf",
    tags: "bulletin ei 101 2024 decembre fin d'annee mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°102",
    date: "Janvier 2025",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_info_102_janvier_2025.pdf",
    tags: "bulletin ei 102 2025 janvier mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info — mars 2025",
    date: "Mars 2025",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/bulletin_infos_mars_2025.pdf",
    tags: "bulletin ei 2025 mars journee des femmes mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info — composition avril 2025",
    date: "Avril 2025",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/composition_pour_impression_avril_2025.pdf",
    tags: "bulletin ei 2025 avril composition impression mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°107",
    date: "Juin 2025",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_infos_n_107_juin_2025.pdf",
    tags: "bulletin ei 107 2025 juin mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°108",
    date: "Septembre 2025",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/entrepierres_infos_n_108_septembre_2025.pdf",
    tags: "bulletin ei 108 2025 septembre rentree mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°109",
    date: "Octobre 2025",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/109_octobre_2025.pdf",
    tags: "bulletin ei 109 2025 octobre mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°110",
    date: "Novembre-Décembre 2025",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/novembre_decembre_2025.pdf",
    tags: "bulletin ei 110 2025 novembre decembre fetes mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°111",
    date: "Janvier 2026",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/ei_entrepierres_janvier_2026.pdf",
    tags: "bulletin ei 111 2026 janvier voeux mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info n°112",
    date: "Février 2026",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/ei_n112_fevrier_2026.pdf",
    tags: "bulletin ei 112 2026 fevrier mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Entrepierres Info — rentrée de septembre",
    date: "Septembre (année n.d.)",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/site_ei_septembrecomposition2.pdf",
    tags: "bulletin ei rentree septembre composition mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Questionnaire public — aménagement de l'espace de loisirs",
    date: "2022-2025 (date n.d.)",
    status: "en ligne",
    desc: "Bulletin communal de la mandature 2020-2026 (série « Entrepierres Info »).",
    link: "documents/bulletins/q2.pdf",
    tags: "bulletin ei questionnaire consultation loisirs boulodrome espace de loisirs mandature cheilan"
  },
  {
    cat: "bulletin",
    title: "Série ancienne et trous de collection",
    date: "2020 – 2026",
    status: "à numériser",
    desc: "Manquent à l'appel : les n° 1 à 59 (avant 2020), puis les n° 80, 82, 84-86, 88 et 103-106. Si vous possédez l'un de ces numéros, il manque à l'archive !",
    link: null,
    tags: "série manquante trous collection 2020 2021 2022 2023 2024 2025"
  },

  /* ---------- PROCÈS-VERBAUX ---------- */
  {
    cat: "pv",
    title: "41 PV de conseil municipal — série complète 2020-2026",
    date: "2020 – 2026",
    status: "en ligne",
    desc: "Les procès-verbaux des séances du conseil municipal, publiés sur le site de la mairie. Source principale de la mémoire communale récente : budgets, subventions, marches publics, motions et vie démocratique du village.",
    link: "https://www.entrepierres.fr/votre-mairie-et-ses-services/vie-municipale/seances-du-conseil",
    tags: "conseil municipal délibérations 2020 2021 2022 2023 2024 2025 2026"
  },
  {
    cat: "pv",
    title: "Motion « TIAN » — territoire d'innovation, d'action et de networks",
    date: "Janvier 2021",
    status: "en ligne",
    desc: "Motion adoptée par le conseil (6 pour, 2 contre, 2 abstentions) engageant la commune dans une démarche d'innovation territoriale.",
    link: "https://www.entrepierres.fr/votre-mairie-et-ses-services/vie-municipale/seances-du-conseil",
    tags: "motion innovation 2021"
  },
  {
    cat: "pv",
    title: "Motion « électro-hypersensibilité », vote à bulletin secret",
    date: "Juin 2022",
    status: "en ligne",
    desc: "Séance marquée par un vote à bulletin secret sur la motion électro-hypersensibilité (6 pour / 1 contre) — trace d'une vie démocratique vive et parfois tendue.",
    link: "https://www.entrepierres.fr/votre-mairie-et-ses-services/vie-municipale/seances-du-conseil",
    tags: "motion vote secret 2022"
  },
  {
    cat: "pv",
    title: "Réponses aux courriers d'habitants",
    date: "Décembre 2022",
    status: "en ligne",
    desc: "Séance où le conseil intègre les réponses aux courriers des habitants aux PV publiés en ligne — démarche de transparence revendiquée.",
    link: "https://www.entrepierres.fr/votre-mairie-et-ses-services/vie-municipale/seances-du-conseil",
    tags: "transparence habitants courriers 2022"
  },
  {
    cat: "pv",
    title: "Création du poste de secrétaire général de mairie (cat. B)",
    date: "Juillet 2024",
    status: "en ligne",
    desc: "Professionnalisation de l'encadrement communal : emploi de secrétaire général catégorie B, 35 h — au même titre que la création d'un poste de secrétaire de mairie en juin 2022.",
    link: "https://www.entrepierres.fr/votre-mairie-et-ses-services/vie-municipale/seances-du-conseil",
    tags: "emplois RH professionnalisation 2024"
  },
  {
    cat: "pv",
    title: "Séance du 27 novembre 2025 — incendie de forêt et partie civile",
    date: "Novembre 2025",
    status: "en ligne",
    desc: "Séance présidée par la maire : autorisation de se constituer partie civile dans la procédure répressive liée à l'incendie de forêt du 13 juillet 2025 (lieu-dit La Colette / La Croix), convention avec l'avocat Charmasson.",
    link: "https://www.entrepierres.fr/votre-mairie-et-ses-services/vie-municipale/seances-du-conseil",
    tags: "incendie forêt partie civile procédure 2025"
  },

  /* ---------- COUPURES DE PRESSE ---------- */
  {
    cat: "presse",
    title: "La Provence — « Municipales 2026 : Florence Cheilan jette l'éponge car la violence subie est trop forte ! »",
    date: "20 janvier 2026",
    status: "en ligne",
    desc: "Première femme maire d'Entrepierres annonce ne pas se représenter ; évocation des violences verbales et physiques, des affiches anonymes et de la menace de mort liée à un permis de construire.",
    link: "http://www.laprovence.com/article/elections/17941071459631/municipales-2026-a-entrepierres-florence-cheilan-jette-l-eponge-car-la-violence-subie-est-trop-forte",
    tags: "élection municipale maire fin de mandat violences 2026"
  },
  {
    cat: "presse",
    title: "La Provence — « Gérer une commune rurale, c'est conduire un vieux tracteur dans des chemins boueux »",
    date: "23 janvier 2026",
    status: "en ligne",
    desc: "Discours d'adieux de la maire aux vœux : gratifoires, école, salle polyvalente, fierté d'être la première femme maire d'Entrepierres.",
    link: "https://www.laprovence.com/article/politique/12562998404804/gerer-une-commune-rurale-cest-conduire-un-vieux-tracteur-dans-des-chemins-boueux-pour-la-maire-dentrepierres",
    tags: "adieux vœux tracteur mandat 2026"
  },
  {
    cat: "presse",
    title: "La Provence — « Marc Gilotti (SE) devient le nouveau maire »",
    date: "16 mars 2026",
    status: "en ligne",
    desc: "Résultats des municipales 2026 : liste unique « Entrepierres Unis pour demain » à 100 % des exprimés ; gouvernance partagée avec Jean-Marc Alpe.",
    link: "https://www.laprovence.com/article/elections/15409452919621/resultats-municipales-2026-a-entrepierres-marc-gilotti-se-devient-le-nouveau-maire",
    tags: "résultats élections 2026 gilotti alpe"
  },
  {
    cat: "presse",
    title: "Dauphiné Libéré — reconstruction du pont de l'École sur le Riou du Jabron",
    date: "6 décembre 2020",
    status: "en ligne",
    desc: "Chantier structurant d'environ 800 000 €, l'un des grands projets d'investissement du mandat 2020-2026.",
    link: null,
    tags: "pont école jabron chantier investissement 2020"
  },
  {
    cat: "presse",
    title: "DNA.fr — résultats des élections municipales 2026 (commune 04075)",
    date: "Mars 2026",
    status: "en ligne",
    desc: "Participation 54,39 %, abstention 45,61 %, 12,90 % de votes blancs et 22,04 % de nuls sur 342 inscrits.",
    link: "https://www.dna.fr/elections/resultats?commune=04075",
    tags: "résultats participation abstention 2026"
  },

  /* ---------- VIEILLES PHOTOS (galeries en ligne) ---------- */
  {
    cat: "photo",
    title: "Album « Le village »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "11 photos d'Entrepierres vu de tous ses angles : défilé, pans de murs, clue et décor rocheux.",
    link: "photos.html#album-village",
    tags: "village perché photo entrepierres"
  },
  {
    cat: "photo",
    title: "Album « Mézien et sa vallée »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "20 photos du hameau de Mézien : fontaine,  vue sur la vallée du Jabron.",
    link: "photos.html#album-mezien",
    tags: "mézien hameau fontaine jabron photo"
  },
  {
    cat: "photo",
    title: "Album « La Montagne de Gâche et ses falaises »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "14 photos de la montagne Gâche et de ses falaises — lumière et pierre.",
    link: "photos.html#album-gache",
    tags: "gâche sous-gâche lieu-dit photo"
  },
  {
    cat: "photo",
    title: "Album « Le Crépon »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "10 photos de la singulière façade rocheuse du crépon, point de vue sur le plateau et sur la vallée du Vanson.",
    link: "photos.html#album-crepon",
    tags: "crépon roche formation photo"
  },
  {
    cat: "photo",
    title: "Album « Vallée : défilé, ponts, Jabron »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "8 photos : défilé de Pierre-Ecrite, pont de la Reine Jeanne, Riou du Jabron, col de Mézien.",
    link: "photos.html#album-vallee",
    tags: "défilé pierre-écrite pont reine jeanne jabron col photo"
  },
  {
    cat: "photo",
    title: "Album « Reliefs & sites »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "7 photos : Vaumuse, Rochers de Saint-Michel, montagne de la Baume, grotte du Trou de l'Argent.",
    link: "photos.html#album-relief",
    tags: "vaumuse saint-michel baume trou argent relief photo"
  },
  {
    cat: "photo",
    title: "Album « Vus d'en haut »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "3 photos aériennes d'Entrepierres, Mézien et La Colle vues depuis les airs.",
    link: "photos.html#album-avion",
    tags: "avion aérien vue dessus photo"
  },
  {
    cat: "photo",
    title: "Album « Terroir & vie du village »",
    date: "Collection contemporaine",
    status: "en ligne",
    desc: "2 photos de vie du village : baies et marché entrepierrois.",
    link: "photos.html#album-terroir",
    tags: "baies marché terroir photo"
  }
];