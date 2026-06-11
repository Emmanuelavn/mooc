import { Formation } from '@/lib/types'

export const MOOC_DPO: Formation = {
  id: 'dpo-rgpd-mooc-v1',
  titre: 'Devenir DPO au Bénin',
  sousTitre: 'Délégué à la Protection des Données Personnelles',
  couleur: 'purple',
  emoji: '🛡️',
  guide: {
    emoji: '⚖️',
    nom: 'ASIN',
    role: 'Agence des Systèmes d\'Information et du Numérique',
  },
  seuil: 70,
  badges: ['Certifié DPO', 'RGPD & Loi Malan'],
  publie: true,
  createdAt: 1749000000000,
  updatedAt: 1749000000000,

  slides: [

    // ─── MODULE 0 — Bienvenue ───────────────────────────────────────────────

    {
      id: 'd01',
      type: 'hero',
      titre: 'Devenir DPO au Bénin',
      accent: 'purple',
      heroHighlight: 'Protection des données personnelles',
      heroDesc: '6 modules · 5 à 6 heures · Aucun prérequis · Cadre juridique béninois + RGPD',
      guideBub: 'Bienvenue dans ce parcours DPO ! Vous apprendrez à protéger les données personnelles selon le droit béninois et européen.',
    },

    {
      id: 'd02',
      type: 'bullets',
      titre: 'Ce que couvre ce MOOC',
      accent: 'purple',
      introTxt: 'Six modules pour maîtriser le métier de Délégué à la Protection des Données au Bénin.',
      guideBub: 'Lisez bien chaque module — ils se construisent les uns sur les autres.',
      items: [
        { em: '📜', texte: '<b>Fondamentaux</b> — Pourquoi la protection des données et quels textes la encadrent' },
        { em: '⚖️', texte: '<b>Cadre juridique</b> — Loi Malan du Bénin + RGPD européen, principes et obligations' },
        { em: '🧑‍⚖️', texte: '<b>Rôle du DPO</b> — Missions, independence, positionnement dans l\'organisation' },
        { em: '🔐', texte: '<b>Traitement des données</b> — Base légale, consentement, minimisation, durée' },
        { em: '📋', texte: '<b>Droits des personnes</b> — Accès, rectification, effacement, portabilité' },
        { em: '🚨', texte: '<b>Incidents et transferts</b> — Violations, notification, transferts internationaux' },
      ],
    },

    {
      id: 'd03',
      type: 'flipcard',
      titre: 'Glossaire — Les sigles essentiels',
      accent: 'purple',
      introTxt: 'Cliquez sur chaque carte pour découvrir la définition complète.',
      guideBub: 'Ces sigles reviennent tout au long du MOOC. Maîtrisez-les !',
      items: [
        { em: '🛡️', recto: 'DPO', verso: 'Data Protection Officer — Délégué à la Protection des Données' },
        { em: '🇪🇺', recto: 'RGPD', verso: 'Règlement Général sur la Protection des Données (UE 2016/679)' },
        { em: '🇧🇯', recto: 'Loi Malan', verso: 'Loi n°2017-20 du 20 avril 2018 sur la protection des données au Bénin' },
        { em: '📋', recto: 'APDP', verso: 'Autorité Publique de Protection des Données à caractère personnel (Bénin)' },
        { em: '🔒', recto: 'PDC', verso: 'Politique de Confidentialité — document décrivant comment les données sont traitées' },
        { em: '📊', recto: 'RGPD', verso: 'Registre des traitements — document obligatoire listant tous les traitements' },
        { em: '⚖️', recto: 'AIPD', verso: 'Analyse d\'Impact sur la Protection des Données — outil d\'évaluation des risques' },
        { em: '🔑', recto: 'CBD', verso: 'Convention de Bâle sur les Données — norme de sécurité des données' },
      ],
    },

    {
      id: 'd04',
      type: 'quiz',
      titre: 'Quiz d\'entrée — Module 0',
      accent: 'purple',
      question: 'Le DPO est aussi connu sous quel sigle anglais ?',
      points: 10,
      reponses: [
        { texte: 'DPO — Data Protection Officer', correct: true, feedback: 'Exact ! Le DPO (Data Protection Officer) est le responsable de la protection des données personnelles. En France et au Bénin, on l\'appelle aussi Délégué à la Protection des Données.' },
        { texte: 'CISO — Chief Information Security Officer', correct: false, feedback: 'Non. Le CISO est le responsable de la sécurité des systèmes d\'information. Ce n\'est pas le même rôle que le DPO, même s\'ils collaborent.' },
        { texte: 'CPO — Chief Privacy Officer', correct: false, feedback: 'C\'est un titre similaire utilisé dans certaines entreprises anglo-saxonnes, mais le sigle officiel du RGPD et de la Loi Malan est DPO.' },
      ],
    },

    // ─── MODULE 1 — Pourquoi protéger les données ? ────────────────────────

    {
      id: 'd05',
      type: 'hero',
      titre: 'Module 1 — Pourquoi protéger les données ?',
      accent: 'purple',
      heroHighlight: 'Enjeux éthiques, juridiques et économiques',
      heroDesc: 'Contexte mondial · Histoire de la vie privée · Risques pour les personnes · Enjeux au Bénin',
      guideBub: 'La protection des données n\'est pas une option — c\'est une obligation légale et éthique.',
    },

    {
      id: 'd06',
      type: 'bullets',
      titre: 'Les risques liés au traitement des données',
      accent: 'purple',
      introTxt: 'Les données personnelles mal protégées exposent les personnes et les organisations à des risques sérieux.',
      guideBub: 'Ces risques justifient l\'existence du DPO et des lois de protection.',
      items: [
        { em: '🔓', texte: '<b>Vol d\'identité</b> — Utilisation frauduleuse des données personnelles (nom, CNI, téléphone)' },
        { em: '📢', texte: '<b>Spam et hameçonnage</b> — Utilisation des données pour cibler les victimes (smishing, vishing)' },
        { em: '💰', texte: '<b>Discrimination</b> — Usage abusif de données sensibles (santé, ethnicité, opinions politiques)' },
        { em: '📉', texte: '<b>Atteinte à la réputation</b> — Publication de données intimes ou compromises en ligne' },
        { em: '🏦', texte: '<b>Pertes financières</b> — Fraudes bancaires, usurpation de comptes, chantage' },
        { em: '🔒', texte: '<b>Perte de contrôle</b> — Les personnes ne savent plus qui utilise leurs données ni comment' },
      ],
    },

    {
      id: 'd07',
      type: 'accordion',
      titre: 'L\'évolution historique de la vie privée',
      accent: 'purple',
      introTxt: 'De la Déclaration des droits de l\'Homme aux lois modernes, un parcours de 250 ans.',
      guideBub: 'Le droit à la vie privée est un droit fondamental. Comprenez son évolution.',
      items: [
        {
          em: '📜',
          titre: '1789 — Déclaration des Droits de l\'Homme et du Citoyen',
          contenu: 'Article 2 : « Le but de toute association politique est la conservation des droits naturels et imprescriptibles de l\'homme. Ces droits sont la liberté, la propriété, la sûreté et la résistance à l\'oppression. » La vie privée est protégée par la sûreté.',
        },
        {
          em: '🇪🇺',
          titre: '1995 — Directive européenne 95/46/CE',
          contenu: 'Première directive européenne sur la protection des données. Elle impose aux États membres de légiférer sur la protection des données personnelles. La France adopte la loi Informatique et Libertés en 1978, révisée en 2004.',
        },
        {
          em: '🌍',
          titre: '2016 — RGPD (Règlement Général sur la Protection des Données)',
          contenu: 'Le RGPD entre en vigueur le 25 mai 2018. C\'est un règlement européen directement applicable dans tous les États membres. Il renforce les droits des personnes et harmonise les règles au niveau européen.',
        },
        {
          em: '🇧🇯',
          titre: '2018 — Loi Malan du Bénin',
          contenu: 'La Loi n°2017-20 du 20 avril 2018, dite « Loi Malan », est la première loi béninoise spécifique à la protection des données personnelles. Elle s\'inspire du RGPD européen tout en s\'adaptant aux réalités béninoises.',
        },
      ],
    },

    {
      id: 'd08',
      type: 'quiz',
      titre: 'Quiz — Module 1',
      accent: 'purple',
      question: 'Quel est le texte fondateur du droit à la vie privée au Bénin ?',
      points: 10,
      reponses: [
        { texte: 'La Loi Malan de 2018', correct: false, feedback: 'La Loi Malan est spécifique à la protection des données, mais le droit à la vie privée est plus ancien. Il découle de la Constitution et des textes internationaux.' },
        { texte: 'La Constitution du Bénin (1990)', correct: true, feedback: 'Correct ! La Constitution du 11 décembre 1990 consacre le droit à la vie privée en son article 15. C\'est le fondement de tous les textes ultérieurs sur la protection des données.' },
        { texte: 'Le RGPD européen', correct: false, feedback: 'Le RGPD est européen et s\'applique aux États membres de l\'UE. Au Bénin, c\'est la Loi Malan qui transpose les principes du RGPD.' },
      ],
    },

    // ─── MODULE 2 — Cadre juridique ────────────────────────────────────────

    {
      id: 'd09',
      type: 'hero',
      titre: 'Module 2 — Le cadre juridique au Bénin',
      accent: 'purple',
      heroHighlight: 'Loi Malan + RGPD',
      heroDesc: 'Loi n°2017-20 · Principes fondamentaux · Base légale · Champ d\'application',
      guideBub: 'Le cadre juridique est la base de tout le travail du DPO. Maîtrisez-le !',
    },

    {
      id: 'd10',
      type: 'accordion',
      titre: 'La Loi Malan — Principes fondamentaux',
      accent: 'purple',
      introTxt: 'La Loi Malan repose sur 8 principes fondamentaux inspirés du RGPD européen.',
      guideBub: 'Ces 8 principes sont le socle de la protection des données au Bénin.',
      items: [
        {
          em: '⚖️',
          titre: '1. Licéité, loyauté et transparence',
          contenu: 'Les données doivent être traitées de manière <b>licite</b> (autorisée par la loi), <b>loyale</b> (respectueuse des droits) et <b>transparente</b> (la personne sait ce qui est fait avec ses données).',
        },
        {
          em: '🎯',
          titre: '2. Limitation des finalités',
          contenu: 'Les données sont collectées pour des <b>finalités déterminées, explicites et légitimes</b>. Elles ne peuvent pas être traitées ultérieurement d\'une manière incompatible avec ces finalités.',
        },
        {
          em: '📉',
          titre: '3. Minimisation des données',
 contenu: 'Les données doivent être <b>adéquates, pertinentes et limitées</b> à ce qui est nécessaire au regard des finalités pour lesquelles elles sont traitées.',
        },
        {
          em: '✅',
          titre: '4. Exactitude',
          contenu: 'Les données doivent être <b>exactes et tenues à jour</b>. Les mesures raisonnables doivent être prises pour que les données inexactes soient effacées ou rectifiées.',
        },
        {
          em: '💾',
          titre: '5. Limitation de la conservation',
          contenu: 'Les données doivent être conservées pour une durée <b>pas plus longue</b> que nécessaire au regard des finalités. La durée de conservation doit être définie.',
        },
        {
          em: '🔐',
          titre: '6. Intégrité et confidentialité',
          contenu: 'Les données doivent être traitées de manière à garantir une <b>sécurité appropriée</b>, y compris la protection contre le traitement non autorisé, la perte, la destruction ou les dommages accidentels.',
        },
        {
          em: '📋',
          titre: '7. Responsabilité (Accountability)',
          contenu: 'Le responsable du traitement doit être en mesure de <b>démontrer</b> qu\'il respecte les principes. C\'est le principe de responsabilité renforcée.',
        },
        {
          em: '🔑',
          titre: '8. Base légale',
          contenu: 'Tout traitement de données doit reposer sur une <b>base légale</b> : consentement, obligation légale, intérêt vital, mission de service public, contrat, ou intérêt légitime.',
        },
      ],
    },

    {
      id: 'd11',
      type: 'accordion',
      titre: 'Les bases légales du traitement',
      accent: 'purple',
      introTxt: 'Le traitement des données n\'est possible que si l\'une de ces 6 bases légales est remplie.',
      guideBub: 'Sans base légale, le traitement est illégal. Le DPO doit vérifier ce point en priorité.',
      items: [
        {
          em: '✋',
          titre: '1. Consentement',
          contenu: 'La personne a donné son accord <b>libre, spécifique, éclairé et univoque</b>. Le consentement doit être prouvé et révocable à tout moment. Attention : le consentement de l\'enfant (moins de 15 ans au Bénin) doit être donné par le parent/tuteur.',
        },
        {
          em: '📜',
          titre: '2. Obligation légale',
          contenu: 'Le traitement est nécessaire pour <b>se conformer à une obligation légale</b> à laquelle le responsable est soumis (ex : déclaration fiscale, obligation de tenue de registres).',
        },
        {
          em: '❤️',
          titre: '3. Intérêt vital',
          contenu: 'Le traitement est nécessaire pour <b>protéger la vie</b> de la personne ou d\'une autre personne physique. Utilisé uniquement en cas d\'urgence absolue (santé, sécurité).',
        },
        {
          em: '🏛️',
          titre: '4. Mission de service public',
          contenu: 'Le traitement est effectué dans le cadre d\'une <b>mission d\'intérêt public</b> ou relevant de l\'autorité publique (ex : état civil, sécurité sociale, enseignement public).',
        },
        {
          em: '📝',
          titre: '5. Exécution d\'un contrat',
          contenu: 'Le traitement est nécessaire à l\'<b>exécution d\'un contrat</b> auquel la personne est partie ou à l\'exécution de mesures précontractuelles (ex : inscription à une formation, commande en ligne).',
        },
        {
          em: '⚖️',
          titre: '6. Intérêt légitime',
          contenu: 'Le traitement est nécessaire aux fins des <b>intérêts légitimes</b> poursuivis par le responsable ou un tiers, sauf si ces intérêts prévalent sur les droits et libertés de la personne (ex : prévention de la fraude, marketing direct sous conditions strictes).',
        },
      ],
    },

    {
      id: 'd12',
      type: 'quiz',
      titre: 'Quiz — Module 2',
      accent: 'purple',
      question: 'Un site web collecte l\'adresse email d\'un visiteur pour l\'inscrire à une newsletter sans son accord. Quel principe de la Loi Malan est violé ?',
      points: 10,
      reponses: [
        { texte: 'Minimisation des données', correct: false, feedback: 'La minimisation concerne la quantité de données collectées, pas le mode de collecte.' },
        { texte: 'Licéité, loyauté et transparence + Base légale', correct: true, feedback: 'Exact ! Sans consentement (base légale) et sans information préalable (transparence), le traitement est illicite. Le consentement est la base légale requise ici.' },
        { texte: 'Limitation de la conservation', correct: false, feedback: 'La limitation de la conservation concerne la durée de conservation, pas le mode de collecte.' },
      ],
    },

    // ─── MODULE 3 — Le rôle du DPO ─────────────────────────────────────────

    {
      id: 'd13',
      type: 'hero',
      titre: 'Module 3 — Le rôle du DPO',
      accent: 'purple',
      heroHighlight: 'Missions, independence et organisation',
      heroDesc: 'Missions principales · Positionnement · Indépendance · Compétences requises',
      guideBub: 'Le DPO est le garant de la conformité. Son rôle est essentiel et protégé par la loi.',
    },

    {
      id: 'd14',
      type: 'bullets',
      titre: 'Les 5 missions principales du DPO',
      accent: 'purple',
      introTxt: 'Le DPO a des missions précises définies par la Loi Malan et le RGPD.',
      guideBub: 'Ces missions font du DPO un acteur central de la gouvernance des données.',
      items: [
        { em: '📋', texte: '<b>Conseil</b> — Informer et conseiller le responsable du traitement sur ses obligations légales' },
        { em: '🔍', texte: '<b>Contrôle</b> — Vérifier le respect de la loi et du RGPD, mener des audits internes' },
        { em: '📝', texte: '<b>Formation</b> — Sensibiliser et former le personnel au traitement des données' },
        { em: '🤝', texte: '<b>Interface</b> — Servir d\'interlocuteur avec l\'APDP et les personnes concernées' },
        { em: '📊', texte: '<b>Registre</b> — Tenir et maintenir le registre des traitements de données' },
      ],
    },

    {
      id: 'd15',
      type: 'accordion',
      titre: 'L\'indépendance du DPO',
      accent: 'purple',
      introTxt: 'Le DPO bénéficie de garanties d\'indépendance pour exercer sa mission sans conflit d\'intérêt.',
      guideBub: 'L\'indépendance est la clé de la crédibilité du DPO dans l\'organisation.',
      items: [
        {
          em: '🛡️',
          titre: 'Garanties d\'indépendance',
          contenu: 'Le DPO ne peut pas être sanctionné ni destitué pour avoir rempli sa mission. Il rend compte <b>directement à la direction générale</b>. Il ne reçoit aucun instructions sur la manière d\'exercer ses fonctions.',
        },
        {
          em: '🚫',
          titre: 'Conflit d\'intérêt',
          contenu: 'Le DPO ne peut pas occuper de poste qui créerait un conflit d\'intérêt. Par exemple, il ne peut pas être Directeur des Systèmes d\'Information, Directeur des Ressources Humaines, ou Directeur Marketing, car ces fonctions impliquent de <b>définir les finalités et moyens</b> du traitement.',
        },
        {
          em: '💰',
          titre: 'Ressources suffisantes',
          contenu: 'Le responsable du traitement doit fournir au DPO les <b>moyens humains, matériels et financiers</b> nécessaires pour accomplir sa mission. Le DPO doit avoir accès à toutes les informations relatives aux traitements.',
        },
      ],
    },

    {
      id: 'd16',
      type: 'flipcard',
      titre: 'Qui peut être DPO ?',
      accent: 'purple',
      introTxt: 'Découvrez les profils éligibles et les conditions d\'exercice.',
      guideBub: 'Le DPO peut être interne ou externe — mais il doit avoir les compétences requises.',
      items: [
        { em: '👤', recto: 'DPO interne', verso: 'Salarié de l\'organisation. Le plus courant. Doit être désigné par écrit et avoir accès direct à la direction.' },
        { em: '🏢', recto: 'DPO externe', verso: 'Prestataire ou consultant externe. Désigné par contrat. Apporte une expertise et une indépendance supplémentaires.' },
        { em: '🎓', recto: 'Compétences requises', verso: 'Connaissance du droit (RGPD, Loi Malan), compétences en sécurité des SI, capacité de conseil et de communication, gestion des risques.' },
        { em: '📜', recto: 'Obligation de désignation', verso: 'Le DPO est obligatoire si : traitement à grande échelle de données sensibles, activité principale = suivi régulier et systématique à grande échelle, ou traitement de données pénales.' },
      ],
    },

    {
      id: 'd17',
      type: 'quiz',
      titre: 'Quiz — Module 3',
      accent: 'purple',
      question: 'Le DPO peut-il être également Directeur des Systèmes d\'Information (DSI) ?',
      points: 10,
      reponses: [
        { texte: 'Oui, si le DSI a les compétences techniques', correct: false, feedback: 'Non. Le DSI définit les finalités et les moyens du traitement. Cumuler les deux postes créerait un conflit d\'intérêt incompatible avec l\'indépendance du DPO.' },
        { texte: 'Non, c\'est un conflit d\'intérêt', correct: true, feedback: 'Exact ! Le DSI définit les finalités et moyens du traitement, ce qui est incompatible avec le rôle de contrôle du DPO. La Loi Malan interdit ce cumul pour préserver l\'indépendance.' },
        { texte: 'Oui, dans les petites structures uniquement', correct: false, feedback: 'Même dans les petites structures, le conflit d\'intérêt subsiste. Le DPO doit être indépendant, quelle que soit la taille de l\'organisation.' },
      ],
    },

    // ─── MODULE 4 — Droits des personnes ────────────────────────────────────

    {
      id: 'd18',
      type: 'hero',
      titre: 'Module 4 — Les droits des personnes',
      accent: 'purple',
      heroHighlight: '8 droits fondamentaux',
      heroDesc: 'Accès · Rectification · Effacement · Portabilité · Opposition · Limitation',
      guideBub: 'Les personnes disposent de droits concrets que le DPO doit garantir.',
    },

    {
      id: 'd19',
      type: 'accordion',
      titre: 'Les 8 droits des personnes',
      accent: 'purple',
      introTxt: 'Chaque personne dispose de droits sur ses données que le DPO doit faire respecter.',
      guideBub: 'Ces droits sont le cœur du métier de DPO. Maîtrisez chaque délai et chaque cas.',
      items: [
        {
          em: '📖',
          titre: '1. Droit d\'accès',
          contenu: 'Toute personne peut obtenir la <b>confirmation</b> que des données la concernant sont traitées et en obtenir une <b>copie</b>. Délai de réponse : <b>1 mois</b> (extensible à 3 mois pour les demandes complexes).',
        },
        {
          em: '✏️',
          titre: '2. Droit de rectification',
          contenu: 'Toute personne peut exiger la <b>rectification</b> des données inexactes ou la <b>complétion</b> des données incomplètes. Délai : 1 mois.',
        },
        {
          em: '🗑️',
          titre: '3. Droit à l\'effacement (droit à l\'oubli)',
          contenu: 'Dans certains cas, la personne peut exiger l\'<b>effacement</b> de ses données (données non nécessaires, consentement retiré, traitement illicite). Exceptions : obligations légales, liberté d\'expression.',
        },
        {
          em: '⏸️',
          titre: '4. Droit à la limitation',
          contenu: 'La personne peut demander la <b>limitation</b> du traitement (pas d\'effacement, juste un blocage) en cas de contestation, traitement illicite, ou données non nécessaires.',
        },
        {
          em: '📦',
          titre: '5. Droit à la portabilité',
          contenu: 'La personne peut recevoir ses données dans un format <b>structuré, couramment utilisé et lisible par machine</b> (JSON, CSV, XML) pour les transmettre à un autre responsable.',
        },
        {
          em: '🚫',
          titre: '6. Droit d\'opposition',
          contenu: 'La personne peut s\'opposer au traitement pour <b>motifs légitimes</b> ou pour le <b>marketing direct</b>. Le responsable doit alors cesser le traitement sauf motifs impérieux.',
        },
        {
          em: '🔄',
          titre: '7. Droit concernant la décision individuelle automatisée',
          contenu: 'La personne a le droit de ne pas être soumise à une décision <b>exclusivement automatisée</b> (profilage) produisant des effets juridiques (ex : refus de crédit automatique).',
        },
        {
          em: '📋',
          titre: '8. Droit de définir les directives',
          contenu: 'La personne peut définir des <b>directives</b> concernant la conservation, l\'effacement et la communication de ses données <b>après son décès</b>.',
        },
      ],
    },

    {
      id: 'd20',
      type: 'quiz',
      titre: 'Quiz — Module 4',
      accent: 'purple',
      question: 'Un citoyen demande l\'effacement de ses données personnelles. Dans quel délai le responsable doit-il répondre ?',
      points: 10,
      reponses: [
        { texte: '72 heures', correct: false, feedback: '72 heures est le délai de notification en cas de violation de données, pas le délai de réponse aux droits des personnes.' },
        { texte: '1 mois, extensible à 3 mois', correct: true, feedback: 'Exact ! Le responsable doit répondre dans un délai de 1 mois, extensible à 3 mois pour les demandes complexes, en informant la personne de la prolongation.' },
        { texte: '6 mois', correct: false, feedback: 'C\'est trop long. La loi impose 1 mois maximum (extensible à 3 mois pour les demandes complexes). Au-delà, la personne peut saisir l\'APDP.' },
      ],
    },

    // ─── MODULE 5 — Incidents et transferts ─────────────────────────────────

    {
      id: 'd21',
      type: 'hero',
      titre: 'Module 5 — Violations et transferts',
      accent: 'purple',
      heroHighlight: 'Notification, analyse d\'impact, transferts internationaux',
      heroDesc: 'Violation de données · Notification à l\'APDP · AIPD · Transferts hors Bénin',
      guideBub: 'Les incidents sont inévitables. Le DPO doit savoir réagir et informer les autorités.',
    },

    {
      id: 'd22',
      type: 'bullets',
      titre: 'En cas de violation de données',
      accent: 'purple',
      introTxt: 'Une violation de données (data breach) est tout événement compromettant la confidentialité, l\'intégrité ou la disponibilité des données.',
      guideBub: 'La notification est obligatoire. Le DPO coordonne la réponse à l\'incident.',
      items: [
        { em: '🚨', texte: '<b>Identifier</b> — Détecter et caractériser la nature de la violation (données concernées, nombre de personnes, risques)' },
        { em: '⏱️', texte: '<b>Notifier l\'APDP</b> — Dans les <b>72 heures</b> suivant la découverte, sauf si la violation ne présente pas de risque pour les droits' },
        { em: '👤', texte: '<b>Informer les personnes</b> — Si la violation présente un risque élevé pour les droits et libertés, les personnes doivent être informées dans les meilleurs délais' },
        { em: '📝', texte: '<b>Documenter</b> — Tenir un registre de toutes les violations, même celles n\'ayant pas été notifiées' },
        { em: '🔧', texte: '<b>Remédier</b> — Mettre en place les mesures correctives pour éviter la récurrence (changement de mots de passe, mise à jour, formation...)' },
      ],
    },

    {
      id: 'd23',
      type: 'accordion',
      titre: 'L\'Analyse d\'Impact (AIPD)',
      accent: 'purple',
      introTxt: 'L\'Analyse d\'Impact sur la Protection des Données (AIPD) est obligatoire pour les traitements à risque élevé.',
      guideBub: 'L\'AIPD est un outil central du DPO. Elle doit être réalisée avant tout traitement à risque.',
      items: [
        {
          em: '🔍',
          titre: 'Quand réaliser une AIPD ?',
          contenu: 'Obligatoire si le traitement est <b>susceptible d\'engendrer un risque élevé</b> pour les droits et libertés : surveillance à grande échelle, données sensibles, décision automatisée, données pénales, ou traitement nouveau.',
        },
        {
          em: '📋',
          titre: 'Contenu de l\'AIPD',
          contenu: 'Description du traitement et de ses finalités · Évaluation de la nécessité et de la proportionnalité · Évaluation des risques pour les personnes · Mesures pour atténuer les risques · Avis du DPO.',
        },
        {
          em: '⚖️',
          titre: 'Consultation préalable',
          contenu: 'Si l\'AIPD révèle un risque élevé que le responsable ne peut pas atténuer, il doit <b>consulter l\'APDP</b> avant de lancer le traitement. La consultation est facultative dans les autres cas.',
        },
      ],
    },

    {
      id: 'd24',
      type: 'accordion',
      titre: 'Les transferts internationaux de données',
      accent: 'purple',
      introTxt: 'Le transfert de données hors du Bénin est encadré. Le DPO doit vérifier les garanties.',
      guideBub: 'Les données ne peuvent pas quitter le Bénin sans protections appropriées.',
      items: [
        {
          em: '🌍',
          titre: 'Principe de base',
          contenu: 'Le transfert de données vers un pays <b>hors de l\'Union Économique et Monétaire Ouest Africaine (UEMOA)</b> n\'est possible que si le pays offre un niveau de protection <b>adéquat</b>. Si ce n\'est pas le cas, des garanties supplémentaires sont requises.',
        },
        {
          em: '📋',
          titre: 'Garanties acceptées',
          contenu: 'Décision d\'adéquation de l\'APDP · Clauses contractuelles types · Règles d\'entreprise contraignantes (BCR) · Dérrogations (consentement explicite, contrat nécessaire, motifs d\'intérêt public importants).',
        },
        {
          em: '🔒',
          titre: 'Obligations du responsable',
          contenu: 'Le responsable doit <b>informer</b> les personnes du transfert et des garanties. Il doit évaluer le niveau de protection du pays de destination. Le DPO doit être consulté sur tout transfert.',
        },
      ],
    },

    {
      id: 'd25',
      type: 'quiz',
      titre: 'Quiz — Module 5',
      accent: 'purple',
      question: 'Une fuite de données expose les noms et téléphones de 10 000 clients. Quand le DPO doit-il notifier l\'APDP ?',
      points: 10,
      reponses: [
        { texte: 'Dans les 24 heures', correct: false, feedback: 'Le délai n\'est pas de 24 heures. C\'est plus long que cela.' },
        { texte: 'Dans les 72 heures', correct: true, feedback: 'Exact ! Le RGPD et la Loi Malan imposent la notification dans les 72 heures suivant la découverte de la violation, sauf si elle ne présente pas de risque pour les droits des personnes.' },
        { texte: 'Dans les 8 jours', correct: false, feedback: 'C\'est trop long. Le délai légal est de 72 heures maximum.' },
        { texte: 'Pas besoin de notification', correct: false, feedback: 'Faux. Une fuite concernant 10 000 personnes présente un risque élevé et nécessite obligatoirement une notification à l\'APDP.' },
      ],
    },

    // ─── MODULE 6 — Outils et mise en pratique ──────────────────────────────

    {
      id: 'd26',
      type: 'hero',
      titre: 'Module 6 — Outils et mise en pratique',
      accent: 'purple',
      heroHighlight: 'Registre, PDC, contrats, formation',
      heroDesc: 'Registre des traitements · Politique de confidentialité · Clause contractuelle · Bonnes pratiques',
      guideBub: 'Le dernier module est le plus opérationnel. Il vous donne les outils concrets du DPO.',
    },

    {
      id: 'd27',
      type: 'accordion',
      titre: 'Les outils essentiels du DPO',
      accent: 'purple',
      introTxt: 'Le DPO dispose d\'outils concrets pour structurer et documenter la conformité.',
      guideBub: 'Chaque outil a un rôle précis. Le registre est le document le plus important.',
      items: [
        {
          em: '📋',
          titre: '1. Registre des traitements',
          contenu: '<b>Obligatoire pour toute organisation.</b> Document qui recense tous les traitements de données : finalités, catégories de données, destinataires, durées de conservation, mesures de sécurité. Mis à jour en continu par le DPO.',
        },
        {
          em: '📄',
          titre: '2. Politique de Confidentialité (PDC)',
          contenu: 'Document accessible aux personnes (site web, formulaire). Explique : qui traite les données, pourquoi, sur quelle base légale, combien de temps, quels droits, comment exercer ses droits, coordonnées du DPO.',
        },
        {
          em: '📝',
          titre: '3. Registre des consentements',
          contenu: 'Document qui prouve que le consentement a été obtenu. Contient : qui a consenti, quand, à quoi exactement, comment (formulaire, case cochée...), quand le consentement a été retiré si applicable.',
        },
        {
          em: '🤝',
          titre: '4. Convention de traitement',
          contenu: 'Contrat entre le responsable et le sous-traitant. Obligatoire si un tiers traite les données pour le compte de l\'organisation. Définit les obligations de sécurité, de notification et de contrôle du sous-traitant.',
        },
      ],
    },

    {
      id: 'd28',
      type: 'bullets',
      titre: 'Les bonnes pratiques du DPO',
      accent: 'purple',
      introTxt: 'Au-delà de l\'obligation légale, le DPO doit adopter des pratiques concrètes au quotidien.',
      guideBub: 'Ces pratiques font la différence entre un DPO théorique et un DPO efficace.',
      items: [
        { em: '🎓', texte: '<b>Sensibiliser</b> — Former régulièrement les équipes aux bonnes pratiques (mots de passe, phishing, classification des données)' },
        { em: '🔍', texte: '<b>Auditer</b> — Réaliser des audits de conformité réguliers et documenter les écarts constatés' },
        { em: '📊', texte: '<b>Mesurer</b> — Suivre les indicateurs de conformité (nombre d\'incidents, demandes traitées, formations réalisées)' },
        { em: '🤝', texte: '<b>Collaborer</b> — Travailler avec la DSI, la juridique, les RH et la direction pour intégrer la protection des données dès la conception (Privacy by Design)' },
        { em: '📋', texte: '<b>Documenter</b> — Tout doit être écrit : décisions, analyses, formations, incidents. C\'est la preuve de conformité (accountability).' },
      ],
    },

    {
      id: 'd29',
      type: 'quiz',
      titre: 'Quiz final — Récapitulatif',
      accent: 'purple',
      question: 'Quel est le document le plus important que le DPO doit maintenir et mettre à jour en continu ?',
      points: 15,
      reponses: [
        { texte: 'La Politique de Confidentialité', correct: false, feedback: 'La PDC est importante, mais elle est destinée aux personnes. Le document interne le plus crucial est le registre.' },
        { texte: 'Le Registre des traitements', correct: true, feedback: 'Exact ! Le registre des traitements est la pierre angulaire de la conformité. Il doit être tenu à jour en permanence et être disponible sur demande de l\'APDP.' },
        { texte: 'Le rapport annuel', correct: false, feedback: 'Le rapport annuel n\'est pas imposé par la loi. Le registre des traitements est l\'obligation fondamentale.' },
        { texte: 'Le contrat avec le sous-traitant', correct: false, feedback: 'Les conventions de traitement sont importantes mais ponctuelles. Le registre doit être maintenu en continu.' },
      ],
    },

    // ─── SLIDE FINALE ───────────────────────────────────────────────────────

    {
      id: 'd30',
      type: 'hero',
      titre: 'Félicitations !',
      accent: 'purple',
      heroHighlight: 'Vous maîtrisez les bases du DPO',
      heroDesc: '6 modules · Droit béninois · RGPD · Rôle du DPO · Droits des personnes · Incidents · Outils',
      guideBub: 'Bravo ! Vous êtes prêt à exercer en tant que Délégué à la Protection des Données. N\'oubliez pas : la protection des données est un marathon, pas un sprint.',
    },
  ],
}
