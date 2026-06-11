import { Formation } from '@/lib/types'

export const MOOC_BEGEAF: Formation = {
  id: 'begeaf-mooc-v1',
  titre: 'Maîtriser le cadre BEGEAF',
  sousTitre: 'Architecture d\'entreprise gouvernementale du Bénin',
  couleur: 'blue',
  emoji: '🏛️',
  guide: {
    emoji: '🏛️',
    nom: 'ASIN',
    role: 'Agence des Systèmes d\'Information et du Numérique',
  },
  seuil: 70,
  badges: ['Certifié BEGEAF', 'Architecte Gouvernemental'],
  publie: true,
  createdAt: 1748000000000,
  updatedAt: 1748000000000,

  slides: [

    // ─── MODULE 0 — Bienvenue ───────────────────────────────────────────────

    {
      id: 's01',
      type: 'hero',
      titre: 'Maîtriser le cadre BEGEAF',
      accent: 'blue',
      heroHighlight: 'Architecture d\'entreprise gouvernementale du Bénin',
      heroDesc: '9 modules · 7 à 9 heures · Aucun prérequis technique · Pour tous les profils',
      guideBub: 'Bienvenue dans ce parcours BEGEAF ! Je vous guiderai à travers les 9 modules. Commençons par les bases.',
    },

    {
      id: 's02',
      type: 'bullets',
      titre: 'Ce que couvre ce MOOC',
      accent: 'blue',
      introTxt: 'Le cadre BEGEAF aborde quatre grands sujets qui structurent ce parcours :',
      guideBub: 'Quatre sujets fondamentaux. Lisez bien chacun avant de continuer.',
      items: [
        { em: '🔭', texte: '<b>Vision</b> — Un cadre d\'architecture opérationnel adapté aux réalités du Bénin' },
        { em: '⚙️', texte: '<b>Processus</b> — Les démarches et processus à mettre en place' },
        { em: '🏢', texte: '<b>Organisation</b> — L\'organisation adaptée à chaque structure gouvernementale' },
        { em: '🛠️', texte: '<b>Outils</b> — Les outils à implémenter, notamment le référentiel ARCHI' },
      ],
    },

    {
      id: 's03',
      type: 'flipcard',
      titre: 'Glossaire des 16 sigles officiels',
      accent: 'blue',
      introTxt: 'Familiarisez-vous avec les sigles clés du cadre BEGEAF. Cliquez sur chaque carte pour voir la définition.',
      guideBub: 'Ces sigles seront utilisés tout au long du MOOC. Retenez-les bien !',
      items: [
        { em: '📘', recto: 'AE', verso: 'Architecture d\'Entreprise' },
        { em: '🔌', recto: 'API', verso: 'Application Programming Interface' },
        { em: '🏛️', recto: 'ASIN', verso: 'Agence des Systèmes d\'Information et du Numérique' },
        { em: '🇧🇯', recto: 'BEGEAF', verso: 'Benin Gouvernemental Entreprise Architecture Framework' },
        { em: '⚖️', recto: 'CA', verso: 'Comité d\'Architecture' },
        { em: '👷', recto: 'CP', verso: 'Chef de Projet' },
        { em: '📝', recto: 'CR', verso: 'Compte Rendu' },
        { em: '📄', recto: 'DUP', verso: 'Document Unique de Projet' },
        { em: '🔄', recto: 'MAJ', verso: 'Mise à Jour' },
        { em: '📋', recto: 'MIA', verso: 'Modalité d\'Instruction d\'Architecture' },
        { em: '⚡', recto: 'PAA', verso: 'Procédure d\'Architecture Allégée' },
        { em: '📏', recto: 'PAS', verso: 'Procédure d\'Architecture Standard' },
        { em: '🔍', recto: 'RA', verso: 'Revue d\'Architecture' },
        { em: '🎖️', recto: 'SG', verso: 'Secrétaire Général' },
        { em: '💻', recto: 'SI', verso: 'Système d\'Information' },
        { em: '🌍', recto: 'TOGAF', verso: 'The Open Group Architecture Framework' },
      ],
    },

    {
      id: 's04',
      type: 'quiz',
      titre: 'Quiz d\'entrée — Module 0',
      accent: 'blue',
      question: 'BEGEAF est une adaptation de quel cadre international d\'architecture d\'entreprise ?',
      points: 10,
      reponses: [
        { texte: 'TOGAF', correct: true, feedback: 'Exact ! BEGEAF est développé à partir de TOGAF, enrichi des réalités béninoises : contraintes financières, ressources humaines, organisation de l\'administration.' },
        { texte: 'COBIT', correct: false, feedback: 'Non. COBIT est un cadre de gouvernance IT, non un cadre d\'architecture d\'entreprise.' },
        { texte: 'ITIL', correct: false, feedback: 'Non. ITIL concerne la gestion des services IT, pas l\'architecture d\'entreprise.' },
        { texte: 'Zachman', correct: false, feedback: 'Non. Le cadre Zachman est un framework de classification, pas la base de BEGEAF.' },
      ],
    },

    // ─── MODULE 1 — Pourquoi un cadre ? ────────────────────────────────────

    {
      id: 's05',
      type: 'hero',
      titre: 'Module 1 — Pourquoi un cadre d\'architecture ?',
      accent: 'blue',
      heroHighlight: 'Les enjeux de l\'e-gouvernement au Bénin',
      heroDesc: 'Obstacles identifiés · Rôle de l\'ASIN · Valeur ajoutée de BEGEAF · Chiffres clés',
      guideBub: 'Avant de bâtir un cadre, il faut comprendre les problèmes qu\'il résout.',
    },

    {
      id: 's06',
      type: 'bullets',
      titre: 'Les 4 obstacles à l\'e-gouvernement',
      accent: 'blue',
      introTxt: 'Quatre défis majeurs freinaient la digitalisation de l\'administration béninoise avant BEGEAF :',
      guideBub: 'Ces obstacles justifient la création d\'un cadre adapté aux réalités du Bénin.',
      items: [
        { em: '📡', texte: '<b>Infrastructure inadéquate</b> — Mauvaise infrastructure numérique, connectivité internet peu fiable, équipements obsolètes' },
        { em: '💰', texte: '<b>Contraintes financières</b> — Budgets limités restreignant les investissements technologiques et la formation' },
        { em: '🧩', texte: '<b>Barrières culturelles</b> — Fossé numérique affectant l\'engagement des citoyens et l\'adoption des services' },
        { em: '⚖️', texte: '<b>Fragmentation réglementaire</b> — Absence de politiques et de normes unifiées, efforts désordonnés' },
      ],
    },

    {
      id: 's07',
      type: 'accordion',
      titre: 'L\'ASIN et les apports de BEGEAF',
      accent: 'blue',
      guideBub: 'Développez chaque section pour comprendre le rôle de l\'ASIN et ce que BEGEAF change.',
      items: [
        {
          em: '🏛️',
          titre: 'Le rôle de l\'ASIN',
          contenu: 'L\'<b>ASIN (Agence des Systèmes d\'Information et du Numérique)</b> est l\'entité centrale dédiée aux études et à la mise en œuvre des projets de digitalisation. Elle porte la <b>responsabilité de la mise en œuvre du cadre d\'architecture et du respect de son application</b> au sein de l\'administration béninoise.',
        },
        {
          em: '🎯',
          titre: 'Ce que BEGEAF résout concrètement',
          contenu: 'BEGEAF : assure la concordance des besoins avec les recommandations ASIN · permet à tous de <b>parler le même langage</b> · standardise les processus d\'architecture · outille les démarches · aligne le gouvernement sur des principes communs · facilite l\'expression des besoins des sectoriels · standardise les livrables.',
        },
        {
          em: '🌍',
          titre: 'Pourquoi ne pas copier un cadre étranger ?',
          contenu: 'Quatre raisons : (1) <b>Complexité inadaptée</b> à notre niveau de maturité. (2) <b>Activités non applicables</b> dans nos contextes. (3) <b>Généricité excessive</b>, sans étapes pratiques de mise en œuvre. (4) <b>Compétences difficiles à trouver</b> en capacité suffisante. → BEGEAF est un cadre taillé pour le Bénin.',
        },
        {
          em: '✅',
          titre: 'Les 4 challenges que BEGEAF s\'impose',
          contenu: '<b>Faisabilité</b> : applicable dans le contexte béninois, répondant aux besoins principaux. <b>Clarté et simplicité</b> : simple à comprendre, favorisant la collaboration. <b>Facilité de mise en œuvre</b> : avec les moyens actuels. <b>Efficacité</b> : solutions interopérables, robustes, évolutives, améliorant la coordination entre entités.',
        },
      ],
    },

    {
      id: 's08',
      type: 'bullets',
      titre: 'Les chiffres clés du cadre BEGEAF',
      accent: 'blue',
      introTxt: 'À retenir absolument — ces chiffres reviennent dans l\'évaluation finale :',
      guideBub: 'Mémorisez ces chiffres, ils caractérisent l\'ensemble du cadre BEGEAF.',
      items: [
        { em: '6️⃣', texte: '<b>6</b> composantes clés du cadre BEGEAF' },
        { em: '🔢', texte: '<b>28</b> principes d\'architecture répartis en 7 catégories' },
        { em: '3️⃣', texte: '<b>3</b> chantiers majeurs : processus, catalogue de services, outillage' },
        { em: '4️⃣', texte: '<b>4</b> scénarios de gestion du référentiel de vues d\'architecture' },
        { em: '🔟', texte: '<b>11</b> processus définis au sein du cadre BEGEAF' },
      ],
    },

    {
      id: 's09',
      type: 'quiz',
      titre: 'Quiz — Module 1',
      accent: 'blue',
      question: 'Vrai ou Faux : BEGEAF est une copie directe du cadre TOGAF sans aucune modification.',
      points: 10,
      reponses: [
        { texte: 'Vrai', correct: false, feedback: 'Faux ! BEGEAF est une <b>adaptation</b> de TOGAF tenant compte des réalités béninoises : contraintes financières, ressources humaines, organisation de l\'administration. C\'est précisément sa valeur ajoutée.' },
        { texte: 'Faux', correct: true, feedback: 'Correct ! BEGEAF adapte TOGAF aux réalités du Bénin en simplifiant ses phases, en le rendant opérationnel et en l\'enrichissant des pratiques et souhaits des parties prenantes locales.' },
      ],
    },

    // ─── MODULE 2 — Les 6 composantes ──────────────────────────────────────

    {
      id: 's10',
      type: 'hero',
      titre: 'Module 2 — Les 6 composantes de BEGEAF',
      accent: 'blue',
      heroHighlight: 'La structure fondamentale du cadre',
      heroDesc: 'Six blocs principaux · Chaque composante a un rôle et des sous-composants précis',
      guideBub: 'Le cadre BEGEAF repose sur 6 composantes. Chacune est indispensable.',
    },

    {
      id: 's11',
      type: 'accordion',
      titre: 'Les 6 composantes du cadre BEGEAF',
      accent: 'blue',
      introTxt: 'Le cadre repose sur six blocs principaux, chacun avec ses sous-composants essentiels.',
      guideBub: 'Ouvrez chaque composante pour en comprendre le rôle et les sous-composants.',
      items: [
        {
          em: '🗺️',
          titre: '1. Référentiel de vues',
          contenu: '<b>Sous-composants :</b> SI existant · SI cible · Écart SI.<br><b>Rôle :</b> Décrit l\'état actuel, l\'état visé et l\'écart entre les deux par domaine d\'architecture (métier, fonctionnelle, applicative, données, technique, sécurité).',
        },
        {
          em: '⚙️',
          titre: '2. Démarches',
          contenu: '<b>Sous-composants :</b> Démarches et processus · Templates.<br><b>Rôle :</b> Définit les processus de travail et les modèles à utiliser. Comprend 3 processus : Gestion de la Demande, Gestion des Demandes d\'Architecture, Processus Revue et Qualité.',
        },
        {
          em: '📏',
          titre: '3. Normes et Principes',
          contenu: '<b>Sous-composants :</b> Politiques · Principes · Normes · Standards.<br><b>Rôle :</b> Répertorie toutes les règles à respecter lors des projets. <b>Tout écart nécessite une dérogation formelle.</b> Les 28 principes sont détaillés au Module 4.',
        },
        {
          em: '📦',
          titre: '4. Univers Projets',
          contenu: '<b>Sous-composants :</b> Livrables d\'architecture · Briques mutualisées · Patterns d\'architecture.<br><b>Rôle :</b> Identifie les éléments réutilisables (briques mutualisées) et à produire (livrables, patterns) lors des projets.',
        },
        {
          em: '🛎️',
          titre: '5. Offre de Services',
          contenu: '<b>Sous-composant :</b> Catalogue de services d\'AE.<br><b>Rôle :</b> Définit les services que l\'ASIN met à disposition des parties prenantes. 3 niveaux : initial (9 services), intermédiaire (8 prioritaires), cible (16 services). Détaillé au Module 6.',
        },
        {
          em: '🏛️',
          titre: '6. Gouvernance',
          contenu: '<b>Sous-composants :</b> Organisation · Conformité & Dérogation · Relevé de décisions · Tableau de bord (KPIs).<br><b>Rôle :</b> Rend la pratique d\'architecture efficace et pilotée. Inclut le Bureau d\'Architecture et le Comité d\'Architecture.',
        },
      ],
    },

    {
      id: 's12',
      type: 'flipcard',
      titre: 'Associer besoin et composante',
      accent: 'blue',
      introTxt: 'Pour chaque besoin exprimé (recto), découvrez quelle composante BEGEAF y répond (verso).',
      guideBub: 'Testez votre compréhension : associez chaque situation à la bonne composante.',
      items: [
        { em: '🔍', recto: 'Je veux connaître l\'écart entre mon SI actuel et la cible.', verso: 'Composante 1 — Référentiel de vues (sous-composant : Écart SI)' },
        { em: '📋', recto: 'Je cherche un modèle de livrable pour mon projet.', verso: 'Composante 2 — Démarches (sous-composant : Templates)' },
        { em: '🚫', recto: 'Je veux utiliser une technologie hors standard. Que faire ?', verso: 'Composante 3 — Normes et Principes (passer par le processus de dérogation)' },
        { em: '♻️', recto: 'Je veux réutiliser un composant SI déjà construit.', verso: 'Composante 4 — Univers Projets (sous-composant : Briques mutualisées)' },
        { em: '📞', recto: 'Je veux savoir quels services l\'ASIN peut me rendre.', verso: 'Composante 5 — Offre de Services (Catalogue de services d\'AE)' },
        { em: '📊', recto: 'Je dois présenter l\'avancement de l\'architecture au management.', verso: 'Composante 6 — Gouvernance (sous-composant : Tableau de bord KPIs)' },
      ],
    },

    {
      id: 's13',
      type: 'quiz',
      titre: 'Quiz — Module 2',
      accent: 'blue',
      question: 'Combien de composantes principales compte le cadre BEGEAF ?',
      points: 10,
      reponses: [
        { texte: '4 composantes', correct: false, feedback: 'Non. Le cadre BEGEAF comprend 6 composantes, chacune avec ses propres sous-composants.' },
        { texte: '6 composantes', correct: true, feedback: 'Exact ! Les 6 composantes sont : Référentiel de vues · Démarches · Normes et Principes · Univers Projets · Offre de Services · Gouvernance.' },
        { texte: '8 composantes', correct: false, feedback: 'Non. Il y a 6 composantes principales. 8 est le nombre de services intermédiaires du catalogue.' },
        { texte: '11 composantes', correct: false, feedback: 'Non. 11 est le nombre de processus définis dans le cadre, pas le nombre de composantes.' },
      ],
    },

    // ─── MODULE 3 — Gestion de la demande ──────────────────────────────────

    {
      id: 's14',
      type: 'hero',
      titre: 'Module 3 — Gérer une demande d\'architecture',
      accent: 'blue',
      heroHighlight: 'Processus de planification et gestion de la demande',
      heroDesc: 'Phase avant-projet (J+0→J+30) · Phase projet · Acteurs · Procédures · Livrables',
      guideBub: 'Ce module est très opérationnel. Suivez bien les jalons et les acteurs.',
    },

    {
      id: 's15',
      type: 'accordion',
      titre: 'Les acteurs du processus',
      accent: 'blue',
      introTxt: 'Chaque acteur intervient dans un couloir précis du processus de gestion de la demande.',
      guideBub: 'Bien comprendre qui fait quoi est essentiel pour piloter une demande.',
      items: [
        {
          em: '🏢',
          titre: 'Sectoriels (dont ASIN)',
          contenu: 'Initient et transmettent la demande. Le <b>Chef de Projet (CP) est responsable du DUP</b>. Font la revue interne avant transmission à l\'ASIN.',
        },
        {
          em: '🔍',
          titre: 'Architecte référent',
          contenu: 'Réceptionne la demande, effectue une première revue, convoque le client et les experts à la réunion MIA. Nomme par l\'architecte en chef.',
        },
        {
          em: '🏛️',
          titre: 'ASIN — Bureau d\'Architecture',
          contenu: 'Tient la réunion MIA, choisit la procédure d\'instruction, effectue l\'instruction d\'architecture, passe en pré-validation. Outil de modélisation : <b>ARCHI</b>. Réalise aussi des études d\'architecture et supporte les projets.',
        },
        {
          em: '⚖️',
          titre: 'ASIN — Comité d\'Architecture (CA)',
          contenu: 'Assure la <b>validation finale</b>. Présidé par le <b>Secrétaire Général du Ministère du Numérique et de la Digitalisation</b>. Durée moyenne par projet : <b>45 minutes</b>. L\'architecte délégué présente le projet.',
        },
      ],
    },

    {
      id: 's16',
      type: 'bullets',
      titre: 'Phase avant-projet — jalons J+0 à J+30',
      accent: 'blue',
      introTxt: 'Le processus avant-projet suit un rétroplanning précis depuis la réception de la demande jusqu\'à la validation finale.',
      guideBub: 'Ces jalons constituent le cœur du processus. Retenez les dates clés.',
      items: [
        { em: '📅', texte: '<b>J+0</b> — Réception de la demande par l\'architecte référent' },
        { em: '📅', texte: '<b>J+1</b> — Accusé de réception obligatoire (délai maximum : 24 heures)' },
        { em: '📅', texte: '<b>J+3</b> — Envoi de la convocation à la réunion MIA (minimum 3 jours avant)' },
        { em: '📅', texte: '<b>J+5</b> — Tenue de la réunion MIA (envoi DUP, proposition de dates, convocation officielle)' },
        { em: '📅', texte: '<b>J+7</b> — Choix de la procédure d\'instruction (chaque architecte dispose de 2 jours pour confirmer)' },
        { em: '📅', texte: '<b>J+9</b> — Rédaction et envoi du PV de MIA initial (mode d\'instruction + rétroplanning)' },
        { em: '📅', texte: '<b>J+10</b> — Diffusion du PV MIA validé → début des revues d\'architecture' },
        { em: '📅', texte: '<b>J+15-17</b> — Revues d\'architecture et consolidation par l\'architecte référent' },
        { em: '📅', texte: '<b>J+18-20</b> — Tenue du Pré-CA (pré-validation)' },
        { em: '📅', texte: '<b>J+23</b> — Diffusion du CR Pré-CA validé' },
        { em: '📅', texte: '<b>J+28-30</b> — Comité d\'Architecture (PAS uniquement — validation finale)' },
      ],
    },

    {
      id: 's17',
      type: 'accordion',
      titre: 'Les 3 procédures d\'instruction',
      accent: 'blue',
      introTxt: 'La procédure est choisie lors de la réunion MIA selon la complexité et les impacts du projet.',
      guideBub: 'Le choix de la bonne procédure conditionne tout le rétroplanning du projet.',
      items: [
        {
          em: '⚡',
          titre: 'Procédure Sans instruction',
          contenu: 'Pour les projets simples, <b>sans impact sécurité ni interopérabilité</b>. Processus : dérogation d\'instruction → pré-validation → <b>Pré-CA uniquement</b> (pas de CA). Jalons : J+0 à J+23.',
        },
        {
          em: '⚙️',
          titre: 'PAA — Procédure d\'Architecture Allégée',
          contenu: 'Pour les projets de <b>complexité modérée</b>. Processus : instruction d\'architecture → pré-validation → <b>Pré-CA uniquement</b>. Jalons : J+0 à J+23. Chaque architecte revue son domaine en 5 jours.',
        },
        {
          em: '📏',
          titre: 'PAS — Procédure d\'Architecture Standard',
          contenu: 'Pour les projets <b>structurants touchant plusieurs domaines</b> (sécurité, interopérabilité, forte complexité). Processus : instruction standard → pré-validation → <b>Comité d\'Architecture (CA)</b>. Jalons : J+0 à J+30.',
        },
      ],
    },

    {
      id: 's18',
      type: 'accordion',
      titre: 'Les réunions et comités clés',
      accent: 'blue',
      guideBub: 'Trois instances de décision, chacune avec un rôle bien défini.',
      items: [
        {
          em: '🤝',
          titre: 'Réunion MIA — Modalités d\'Instruction d\'Architecture',
          contenu: '<b>Objectif :</b> définir les modalités d\'instruction pour un projet. <b>Participants :</b> chef de projet, représentant client, bureau d\'architecture (+ invités optionnels). <b>Livrable :</b> CR de MIA avec décision sur le mode d\'instruction et rétroplanning associé.',
        },
        {
          em: '🔎',
          titre: 'Pré-CA — Pré-Comité d\'Architecture',
          contenu: '<b>Objectif :</b> revue des pairs pour éclairer les zones d\'ombre <i>avant</i> le CA. <b>Présidé par :</b> l\'architecte en chef. <b>Tous les projets</b> (avec ou sans instruction) passent en pré-validation. <b>Livrable :</b> revue d\'architecture et DUP à jour.',
        },
        {
          em: '⚖️',
          titre: 'CA — Comité d\'Architecture',
          contenu: '<b>Objectif :</b> validation finale des orientations et choix d\'architecture. <b>Présidé par :</b> le SG du Ministère du Numérique et de la Digitalisation. <b>Durée :</b> ~45 min par projet. <b>Livrable :</b> PV de validation. Requis uniquement pour la PAS.',
        },
      ],
    },

    {
      id: 's19',
      type: 'accordion',
      titre: 'Les 5 livrables du processus',
      accent: 'blue',
      introTxt: 'Chaque étape produit un livrable précis. Connaître le format aide à préparer chaque comité.',
      guideBub: 'À chaque livrable son format et son responsable. Retenez bien le DUP et la RA.',
      items: [
        {
          em: '📊',
          titre: 'DUP — Document Unique de Projet (PowerPoint)',
          contenu: 'Document unifié reprenant tous les éléments de l\'instruction du projet. Mis à jour par les contributeurs. <b>Le CP est responsable du DUP.</b> L\'architecte délégué consolide les éléments d\'architecture et effectue la relecture globale. Utilisé pour le passage en pré-validation.',
        },
        {
          em: '📝',
          titre: 'CR Réunion MIA (Word)',
          contenu: 'Compte rendu de la réunion MIA, rédigé par l\'architecte délégué en charge de l\'instruction. Contient la décision sur le mode d\'instruction et le rétroplanning.',
        },
        {
          em: '📋',
          titre: 'RA — Revue d\'Architecture (Excel)',
          contenu: 'Consolide les avis de l\'ensemble des architectes sur le respect des règles et principes pour le projet. Initialisé et consolidé par l\'architecte délégué en charge de l\'instruction.',
        },
        {
          em: '📧',
          titre: 'CR Pré-validation (Modèle de mail)',
          contenu: 'Compte rendu de la séance de pré-validation. Rédigé par l\'architecte en charge de l\'instruction du projet. Envoyé aux parties prenantes pour remarques dans les 24h.',
        },
        {
          em: '📜',
          titre: 'CR CA (Word)',
          contenu: 'Compte rendu du Comité d\'Architecture. Rédigé par l\'architecte en charge de l\'instruction du projet. Document officiel de validation des choix d\'architecture.',
        },
      ],
    },

    {
      id: 's20',
      type: 'quiz',
      titre: 'Quiz — Module 3',
      accent: 'blue',
      question: 'Un projet simple, sans impact sécurité ni interopérabilité. Quelle procédure d\'instruction choisir ?',
      points: 10,
      reponses: [
        { texte: 'PAS (Procédure Standard)', correct: false, feedback: 'Non. La PAS est réservée aux projets structurants avec impacts importants (sécurité, interopérabilité, multi-domaines). Elle requiert un passage en Comité d\'Architecture (J+30).' },
        { texte: 'PAA (Procédure Allégée)', correct: false, feedback: 'La PAA est possible, mais pour un projet sans aucun impact significatif, la procédure <b>sans instruction</b> est la plus adaptée et la plus rapide.' },
        { texte: 'Sans instruction', correct: true, feedback: 'Exact ! Pour un projet simple sans impact sécurité ni interopérabilité, la procédure sans instruction s\'applique. Seul un passage en Pré-CA est requis (jusqu\'à J+23).' },
      ],
    },

    // ─── MODULE 4 — Les 28 principes ────────────────────────────────────────

    {
      id: 's21',
      type: 'hero',
      titre: 'Module 4 — Les 28 principes d\'architecture',
      accent: 'blue',
      heroHighlight: 'Les règles d\'or du cadre BEGEAF',
      heroDesc: '7 catégories · 28 principes · Règles durables pour concevoir les SI gouvernementaux',
      guideBub: 'Les principes définissent les lignes directrices fondamentales. Ils s\'appliquent à tous les projets.',
    },

    {
      id: 's22',
      type: 'accordion',
      titre: 'Les 7 catégories de principes',
      accent: 'blue',
      introTxt: 'Les 28 principes sont organisés en 7 familles thématiques. Chaque catégorie couvre un aspect essentiel.',
      guideBub: 'Retenez les 7 catégories — elles structurent toute la réflexion d\'architecture.',
      items: [
        {
          em: '🖱️',
          titre: 'Cat. 1 — Simplicité d\'utilisation (2 principes)',
          contenu: '<b>P1 · Intuitivité</b> : IHM dédiée limitant les erreurs, favorisant la reconnaissance sémantique immédiate.<br><b>P2 · Exposition limitée</b> : accès aux informations conditionné par le rôle de l\'utilisateur.',
        },
        {
          em: '📈',
          titre: 'Cat. 2 — Développement du Business (3 principes)',
          contenu: '<b>P3 · Innovation</b> : avantage concurrentiel, gain de productivité.<br><b>P4 · Agilité</b> : s\'adapter à l\'évolution technologique constante.<br><b>P5 · Priorisation</b> : les besoins métiers priment sur toute autre considération.',
        },
        {
          em: '🔗',
          titre: 'Cat. 3 — Intégration d\'autres SI (4 principes)',
          contenu: '<b>P6 · Contrat de service</b> : conditions clairement établies pour tout échange.<br><b>P7 · Continuité de service</b> : plan de continuité de l\'activité.<br><b>P8 · Interfaçage</b> : échanges uniquement via interfaces définies.<br><b>P9 · Maîtrise des flux</b> : échanges en temps réel ou au fil de l\'eau.',
        },
        {
          em: '⚡',
          titre: 'Cat. 4 — Performances (2 principes)',
          contenu: '<b>P10 · Disponibilité concurrentielle</b> : l\'indisponibilité d\'un service n\'impacte pas les autres.<br><b>P11 · Réactivité des traitements interactifs</b> : temps de réponse optimal pour l\'utilisateur final.',
        },
        {
          em: '🔒',
          titre: 'Cat. 5 — Bon usage de l\'information (4 principes)',
          contenu: '<b>P12 · Confidentialité</b> : éviter tout accès indésirable.<br><b>P13 · Intégrité</b> : prévenir et réparer toute altération des données.<br><b>P14 · Disponibilité</b> : information accessible où et quand nécessaire.<br><b>P15 · Cycle de vie de l\'information</b> : gestion de la création à la suppression.',
        },
        {
          em: '🏗️',
          titre: 'Cat. 6 — Robustesse applicative (6 principes)',
          contenu: '<b>P16 · Commonalité</b> : assembler des composants existants.<br><b>P17 · Réutilisation</b> : maximiser l\'usage des composants disponibles.<br><b>P18 · Interopérabilité</b> : utiliser des standards pour que les systèmes communiquent.<br><b>P19 · Consignation exceptions/erreurs</b> : tracer les erreurs à la source.<br><b>P20 · Traçabilité</b> : Qui / Quand / Quoi.<br><b>P21 · Cycle de vie du système</b> : de la création au décommissionnement.',
        },
        {
          em: '🖥️',
          titre: 'Cat. 7 — Optimisation de la technologie (7 principes)',
          contenu: '<b>P22 · Planification de la capacité</b> · <b>P23 · Green IT</b> (zéro-papier, faible consommation) · <b>P24 · Alertes et Monitoring</b> · <b>P25 · Rationalisation</b> (réduire redondances) · <b>P26 · Simplification</b> · <b>P27 · Standardisation</b> · <b>P28 · Virtualisation</b> (réduire dépendance matérielle).',
        },
      ],
    },

    {
      id: 's23',
      type: 'bullets',
      titre: 'Focus — Principes essentiels à retenir',
      accent: 'blue',
      introTxt: 'Parmi les 28 principes, voici les plus fondamentaux pour tout projet gouvernemental :',
      guideBub: 'Ces 6 principes sont les plus souvent cités dans les projets et dans l\'examen.',
      items: [
        { em: '♻️', texte: '<b>Réutilisation (P17)</b> — Maximiser l\'usage des services et composants existants pour réduire les investissements' },
        { em: '🔗', texte: '<b>Interopérabilité (P18)</b> — Utiliser des standards pour que les systèmes gouvernementaux communiquent ensemble' },
        { em: '🔒', texte: '<b>Confidentialité (P12)</b> — Protéger les données, respecter les lois et obligations contractuelles' },
        { em: '🧱', texte: '<b>Commonalité (P16)</b> — Assembler des composants et services existants plutôt qu\'écrire du code sur mesure' },
        { em: '🌱', texte: '<b>Green IT (P23)</b> — Réduire la consommation d\'énergie, politique zéro-papier, équipements à faible consommation' },
        { em: '📐', texte: '<b>Standardisation (P27)</b> — Adopter des normes et standards pour réduire la complexité et réaliser des économies d\'échelle' },
      ],
    },

    {
      id: 's24',
      type: 'quiz',
      titre: 'Quiz — Module 4',
      accent: 'blue',
      question: 'Un projet veut développer une fonctionnalité sur mesure alors qu\'un composant identique existe dans le SI. Quels principes sont violés ?',
      points: 10,
      reponses: [
        { texte: 'Confidentialité et Intégrité', correct: false, feedback: 'Non. Ces principes (Cat.5) concernent la protection des données, pas la réutilisation de composants applicatifs.' },
        { texte: 'Commonalité et Réutilisation', correct: true, feedback: 'Exact ! <b>Commonalité (P16)</b> impose d\'assembler des composants existants plutôt que d\'écrire du code sur mesure. <b>Réutilisation (P17)</b> maximise l\'usage des composants disponibles pour réduire les investissements.' },
        { texte: 'Green IT et Virtualisation', correct: false, feedback: 'Non. Ces principes (Cat.7) concernent l\'optimisation technologique et l\'impact environnemental, pas la réutilisation de composants applicatifs.' },
        { texte: 'Agilité et Innovation', correct: false, feedback: 'Non. Ces principes (Cat.2) concernent le développement business et l\'adaptabilité de l\'entreprise, pas la réutilisation de composants.' },
      ],
    },

    // ─── MODULE 5 — Standards et Patterns ──────────────────────────────────

    {
      id: 's25',
      type: 'hero',
      titre: 'Module 5 — Standards technologiques et Patterns',
      accent: 'blue',
      heroHighlight: 'Encadrer les choix technologiques',
      heroDesc: 'Inventaires · Processus de dérogation · Gestion des patterns d\'architecture (J+0→J+16)',
      guideBub: 'Les standards orientent les choix technologiques. Un hors-standard exige une dérogation.',
    },

    {
      id: 's26',
      type: 'accordion',
      titre: 'Les inventaires de standards technologiques',
      accent: 'blue',
      introTxt: 'L\'inventaire est piloté par le bureau d\'architecture et doit être exhaustif. Toute techno hors standard nécessite une dérogation.',
      guideBub: 'L\'inventaire n\'est pas figé — le comité d\'architecture décide des standards retenus.',
      items: [
        {
          em: '💻',
          titre: 'Frameworks de développement',
          contenu: 'Inventaire en cours : Java SE, Java Struts, Visual Basic 6, Python, PHP, Perl, Jcommon... Le bureau d\'architecture inventorie les outils ; le comité d\'architecture décide des standards retenus.',
        },
        {
          em: '🗄️',
          titre: 'Bases de données',
          contenu: 'Inventaire : Oracle (12c RAC, 11g, 10g), Sybase (ASE15, 12.5.4), PostgreSQL (8.4, 9.2, 9.4), MS SQL Server (2012, 2008…). Le comité d\'architecture décide des versions standard.',
        },
        {
          em: '🖥️',
          titre: 'Machines physiques et virtuelles',
          contenu: 'Inventaire : Hyper-V (28 MV Linux CentOS v5.5→6.6), serveurs 2012 R2 (391 instances Redhat). Suivi de l\'obsolescence et des mises à jour de sécurité (patches).',
        },
        {
          em: '🔌',
          titre: 'Interopérabilité',
          contenu: '<b>Plateforme Nationale d\'Interopérabilité</b> : échange de données entre participants via HTTPS (SOAP/REST API), formats XML/JSON, sécurité SSL/TLS. Architecture distribuée avec composants centraux et serveurs de sécurité.',
        },
      ],
    },

    {
      id: 's27',
      type: 'bullets',
      titre: 'Le template de pattern d\'architecture',
      accent: 'blue',
      introTxt: 'Tout pattern doit respecter une structure standard en 6 parties pour être directement implémentable sans débat.',
      guideBub: 'Un pattern bien rédigé évite les malentendus entre équipes et facilite l\'implémentation.',
      items: [
        { em: '1️⃣', texte: '<b>Titre</b> — Nom clair et identifiant du pattern (ex. : Pattern Authentification Utilisateurs)' },
        { em: '2️⃣', texte: '<b>Problématique</b> — À quelle problématique logique répond ce pattern (intégration, sécurité, déploiement, test…)' },
        { em: '3️⃣', texte: '<b>Scope</b> — Audience ciblée (acteurs) et cas d\'usage (quand consulter ce pattern)' },
        { em: '4️⃣', texte: '<b>Description</b> — Règles à respecter, prérequis techniques et fonctionnels, exigences, description architecturale' },
        { em: '5️⃣', texte: '<b>Vues d\'architecture</b> — Vue(s) pertinente(s) du SI illustrant le pattern (processus, applicative…)' },
        { em: '6️⃣', texte: '<b>Liens</b> — Références vers patterns associés, documentation, sites, vidéos, SharePoint' },
      ],
    },

    {
      id: 's28',
      type: 'quiz',
      titre: 'Quiz — Module 5',
      accent: 'blue',
      question: 'Un projet doit utiliser une technologie non répertoriée dans les standards. Quelle démarche est requise ?',
      points: 10,
      reponses: [
        { texte: 'L\'utiliser librement, les standards sont indicatifs', correct: false, feedback: 'Non. Les standards définis par le comité d\'architecture doivent être respectés dans tous les processus projet. Ils ne sont pas indicatifs.' },
        { texte: 'Initier une demande de dérogation justifiée', correct: true, feedback: 'Exact ! Lorsqu\'une technologie non répertoriée doit être implémentée, elle suit une <b>procédure de dérogation</b> qui justifie formellement le choix de cette technologie.' },
        { texte: 'Attendre la prochaine révision annuelle des standards', correct: false, feedback: 'Non. Le processus de dérogation existe précisément pour débloquer ce cas sans attendre la révision des standards.' },
        { texte: 'Créer directement un nouveau pattern et l\'utiliser', correct: false, feedback: 'Non. La création d\'un pattern (J+0→J+16) documente une solution, mais ne remplace pas la dérogation requise pour utiliser la technologie hors standard.' },
      ],
    },

    // ─── MODULE 6 — Catalogue de services ──────────────────────────────────

    {
      id: 's29',
      type: 'hero',
      titre: 'Module 6 — Le catalogue de services ASIN',
      accent: 'blue',
      heroHighlight: '3 niveaux : initial → intermédiaire → cible',
      heroDesc: '9 services initiaux · 8 services prioritaires · 16 services cibles',
      guideBub: 'Le catalogue de services définit tout ce que l\'ASIN peut faire pour vous.',
    },

    {
      id: 's30',
      type: 'accordion',
      titre: 'Le catalogue initial (9 services)',
      accent: 'blue',
      introTxt: 'Les services que le CASE (centre d\'architecture de l\'ASIN) propose aujourd\'hui, en 3 catégories.',
      guideBub: 'Le catalogue initial est le point de départ. L\'ASIN ira progressivement vers 16 services.',
      items: [
        {
          em: '💡',
          titre: 'Conseil (3 services)',
          contenu: '· <b>Stratégie numérique</b><br>· <b>Innovation</b><br>· <b>Transformation</b>',
        },
        {
          em: '🏗️',
          titre: 'Architecture (4 services)',
          contenu: '· <b>Études d\'opportunité / faisabilité</b><br>· <b>Architecture et gouvernance</b><br>· <b>Validation de livrables</b><br>· <b>Suivi et contrôle</b>',
        },
        {
          em: '🔧',
          titre: 'Exploitation (2 services)',
          contenu: '· <b>Run proactif</b><br>· <b>Harmonisation</b><br>· <b>Observabilité</b>',
        },
      ],
    },

    {
      id: 's31',
      type: 'accordion',
      titre: 'Les 8 services intermédiaires prioritaires',
      accent: 'blue',
      introTxt: 'Ces 8 services doivent être mis en place en priorité pour opérationnaliser le cadre BEGEAF.',
      guideBub: 'Ces 8 services sont le cœur de l\'activité du bureau d\'architecture. Retenez leur nom.',
      items: [
        {
          em: '🎯',
          titre: '1 — Cadrage d\'une demande d\'architecture',
          contenu: 'Analyser une demande pour clarifier l\'objectif, le périmètre, les charges et le planning. Activités : définir les enjeux et objectifs, identifier les préoccupations majeures, estimer charge et risques.',
        },
        {
          em: '🗺️',
          titre: '2 — Définition de l\'architecture cible',
          contenu: 'Définir et maintenir les cibles et feuilles de route d\'architecture par domaine. Objectif : architecture de référence et exigences pour tous les projets d\'implémentation.',
        },
        {
          em: '🛣️',
          titre: '3 — Formalisation de la roadmap de la cible',
          contenu: 'Identifier les sujets d\'architecture stratégiques pour produire la roadmap annuelle. Analyse d\'écart existant/cible, architectures de transition, macro-initiatives.',
        },
        {
          em: '📋',
          titre: '4 — Contribution au plan stratégique',
          contenu: 'Contribution des architectes au plan stratégique : orienter les investissements, prioriser les projets de migration, produire les roadmaps macro du domaine.',
        },
        {
          em: '🔭',
          titre: '5 — Identification des macro-scénarios',
          contenu: 'Instruction de l\'architecture globale pour cadrer l\'étude solution : périmètre, exigences, vision globale (métier, applicative, données, technique), chiffrage, risques.',
        },
        {
          em: '✅',
          titre: '6 — Revue de conformité',
          contenu: 'Contrôler la cohérence et conformité d\'une solution. Vérifier le respect des cibles, principes, standards, dérogations. Établir des recommandations formelles.',
        },
        {
          em: '✏️',
          titre: '7 — Modélisation',
          contenu: 'Cartographier les vues d\'architecture dans le référentiel ARCHI. Gestion du référentiel, formation au bon usage, capitalisation des bonnes pratiques.',
        },
        {
          em: '⚙️',
          titre: '8 — Instruction d\'une architecture',
          contenu: 'Instruction complète d\'un projet d\'architecture selon la procédure choisie (PAA ou PAS). Voir Module 3 pour le processus détaillé (J+0→J+28/30).',
        },
      ],
    },

    {
      id: 's32',
      type: 'bullets',
      titre: 'Les 16 services cibles (vision à terme)',
      accent: 'blue',
      introTxt: 'Au-delà des 8 services intermédiaires, l\'ASIN devra disposer à terme de 16 services organisés en deux ensembles.',
      guideBub: 'Ces 16 services représentent la cible à atteindre. Ils couvrent l\'AE stratégique et solution.',
      items: [
        { em: '🏢', texte: '<b>AE Stratégique :</b> Vision globale · Cible par domaine · Roadmap de la transformation · Gouvernance et support' },
        { em: '🔧', texte: '<b>AE Solution :</b> Étude amont · Conception d\'ensemble · Accompagnement projet · Capitalisation' },
        { em: '🔗', texte: '<b>Lien transversal :</b> Revue du portefeuille de projets (pont entre AE Stratégique et AE Solution)' },
        { em: '🔢', texte: '<b>16 activités :</b> Cadrage · Étude stratégique · Plan stratégique · Macro-scénarios · Cible · Audit · Roadmap · Cohérence domaine · Instruction · Note de synthèse · Qualification · Pilotage · Conformité · Accompagnement métiers · Modélisation · Capitalisation' },
      ],
    },

    {
      id: 's33',
      type: 'quiz',
      titre: 'Quiz — Module 6',
      accent: 'blue',
      question: 'Un chef de projet veut vérifier qu\'une solution livrée respecte bien les règles d\'architecture. Quel service ASIN solliciter ?',
      points: 10,
      reponses: [
        { texte: 'Cadrage d\'une demande', correct: false, feedback: 'Non. Le cadrage sert à clarifier un objectif et un périmètre <i>avant</i> l\'instruction d\'un projet, pas à contrôler une solution déjà livrée.' },
        { texte: 'Revue de conformité', correct: true, feedback: 'Exact ! La revue de conformité contrôle la cohérence et la conformité d\'une solution mise en œuvre vis-à-vis des cibles, principes, règles et standards d\'architecture.' },
        { texte: 'Modélisation', correct: false, feedback: 'Non. La modélisation sert à cartographier les vues d\'architecture dans le référentiel ARCHI, pas à vérifier la conformité d\'une solution.' },
        { texte: 'Définition de l\'architecture cible', correct: false, feedback: 'Non. Ce service définit et maintient les cibles d\'architecture à atteindre, pas la conformité d\'une solution déjà livrée.' },
      ],
    },

    // ─── MODULE 7 — Outillage ARCHI ─────────────────────────────────────────

    {
      id: 's34',
      type: 'hero',
      titre: 'Module 7 — L\'outillage : le référentiel ARCHI',
      accent: 'blue',
      heroHighlight: 'De la non-documentation à l\'outillage partagé',
      heroDesc: '4 niveaux de maturité · TOGAF + ArchiMate · Analyses d\'impact en temps réel',
      guideBub: 'BEGEAF impose un référentiel outillé et collaboratif. Voyons pourquoi c\'est crucial.',
    },

    {
      id: 's35',
      type: 'bullets',
      titre: 'Les 4 niveaux de maturité d\'un référentiel',
      accent: 'blue',
      introTxt: 'Toute organisation a une architecture. La question est : à quel niveau de formalisation se trouve-t-elle ? BEGEAF vise le niveau 4.',
      guideBub: 'La plupart des administrations sont aux niveaux 1 ou 2. BEGEAF vise le niveau 4.',
      items: [
        { em: '1️⃣', texte: '<b>Non documentée</b> — Architecture dépendante des personnes et des fournisseurs. Risque de perte de connaissance à chaque départ.' },
        { em: '2️⃣', texte: '<b>Documentée informellement</b> — Architecture mémorisée dans des présentations isolées, difficile à lire et à partager.' },
        { em: '3️⃣', texte: '<b>Modélisée</b> — Architecture conforme à un modèle, avec le bon niveau de détail, mais pas encore partagée.' },
        { em: '4️⃣', texte: '<b>Outillée ← Niveau visé par BEGEAF</b> — Architecture partagée dans un référentiel collaboratif : réutilisable, permettant les analyses d\'impact en temps réel.' },
      ],
    },

    {
      id: 's36',
      type: 'accordion',
      titre: 'Le modèle TOGAF + ArchiMate et le référentiel ARCHI',
      accent: 'blue',
      guideBub: 'ARCHI est bien plus puissant que PowerPoint ou Visio car il montre les liens entre composants.',
      items: [
        {
          em: '🏗️',
          titre: 'Les 4 domaines d\'architecture (TOGAF)',
          contenu: '<b>Business Engineering</b> (métier : processus, fonctions, organisations) → <b>Information System</b> (applications + données) → <b>Information Technology</b> (infrastructure technique) → correspondances ArchiMate : Business / Fonctionnel-Applicatif / Technology.',
        },
        {
          em: '📐',
          titre: 'Statique vs Dynamique dans ArchiMate',
          contenu: '<b>Statique :</b> objets, regroupements, composants, associations → décrit la <b>structure</b> du SI.<br><b>Dynamique :</b> séquencement, relations, échanges, flux, appels, chaînes de liaison → décrit le <b>comportement</b> du SI.',
        },
        {
          em: '🔍',
          titre: 'L\'avantage d\'ARCHI vs PowerPoint/Visio',
          contenu: 'Un outil référentiel comme ARCHI montre les <b>liens entre les composants</b>. Lors d\'un projet, il facilite les <b>analyses d\'impact</b> : modifier un composant révèle immédiatement tous les éléments liés qui pourraient être affectés.',
        },
        {
          em: '🏢',
          titre: 'Organisation du référentiel par univers projet',
          contenu: 'Chaque ministère et agence dispose de son propre « <b>univers projet</b> » dans le référentiel. L\'ASIN gère les systèmes transverses. Exemples : MEF, Ministère de la Santé, MISP, ANATT, Agence Bénin Tourisme, Ministère du Travail…',
        },
      ],
    },

    {
      id: 's37',
      type: 'quiz',
      titre: 'Quiz — Module 7',
      accent: 'blue',
      question: 'Quel niveau de maturité BEGEAF vise-t-il pour le référentiel d\'architecture ?',
      points: 10,
      reponses: [
        { texte: 'Niveau 1 — Non documentée', correct: false, feedback: 'Non, c\'est le niveau le plus faible. L\'architecture dépend uniquement des personnes présentes, sans aucune capitalisation.' },
        { texte: 'Niveau 2 — Documentée informellement', correct: false, feedback: 'Non. Ce niveau est insuffisant : l\'architecture est difficile à lire, non partagée et non réutilisable.' },
        { texte: 'Niveau 3 — Modélisée', correct: false, feedback: 'Mieux, mais BEGEAF vise plus haut. La modélisation seule ne permet pas le partage collaboratif ni l\'analyse d\'impact automatique.' },
        { texte: 'Niveau 4 — Outillée', correct: true, feedback: 'Exact ! BEGEAF impose un référentiel partagé et collaboratif de <b>niveau 4 (outillé)</b> : réutilisable, permettant les analyses d\'impact en temps réel.' },
      ],
    },

    // ─── MODULE 8 — Gouvernance ──────────────────────────────────────────────

    {
      id: 's38',
      type: 'hero',
      titre: 'Module 8 — Gouvernance du référentiel',
      accent: 'blue',
      heroHighlight: 'Les 4 scénarios de gestion',
      heroDesc: 'Centralisé · Décentralisé · Hybride (recommandé) · Outsourcé · Coûts comparés',
      guideBub: 'La gouvernance détermine qui gère le référentiel et à quel coût.',
    },

    {
      id: 's39',
      type: 'accordion',
      titre: 'Les 4 scénarios de gestion du référentiel',
      accent: 'blue',
      introTxt: 'Chaque scénario présente des avantages et des inconvénients. BEGEAF recommande le scénario 3.',
      guideBub: 'Analysez bien les avantages et inconvénients de chaque scénario avant le quiz.',
      items: [
        {
          em: '1️⃣',
          titre: 'Scénario 1 — Gestion centralisée',
          contenu: '<b>L\'ASIN gère le référentiel pour tous.</b><br><b>✅ Avantages :</b> moins coûteux · minimise les erreurs et conflits · administration simplifiée · consolide le rôle central de l\'ASIN.<br><b>❌ Inconvénients :</b> dépendance des sectoriels envers l\'ASIN · risque de surcharge de demandes · compétences en modélisation AE limitées au niveau gouvernemental.',
        },
        {
          em: '2️⃣',
          titre: 'Scénario 2 — Gestion décentralisée',
          contenu: '<b>Chaque sectoriel gère son propre référentiel.</b><br><b>✅ Avantages :</b> responsabilise chaque partie prenante · augmente la maturité globale · crée un intérêt grandissant pour l\'AE.<br><b>❌ Inconvénients :</b> coût très élevé (<b>160 000 000 FCFA</b> pour la seule formation certifiante des ministères) · risque d\'erreurs sur les vues.',
        },
        {
          em: '⭐',
          titre: 'Scénario 3 — Gestion hybride (RECOMMANDÉ)',
          contenu: '<b>Combinaison centralisé + décentralisé.</b> L\'ASIN centralise pour les structures sans capacité ; les structures matures gèrent leur propre référentiel.<br><b>✅ Avantages :</b> tire profit des deux premiers scénarios · coût bien inférieur au scénario 2.<br><b>❌ Inconvénients :</b> problèmes relationnels potentiels entre parties prenantes.',
        },
        {
          em: '4️⃣',
          titre: 'Scénario 4 — Gestion outsourcée',
          contenu: '<b>Un cabinet spécialisé gère le référentiel gouvernemental.</b><br><b>✅ Avantages :</b> désengorgement du bureau d\'architecture · pas de formations à grande échelle · opérationnalisation automatique.<br><b>❌ Inconvénients :</b> dépendance vis-à-vis du prestataire externe · coûts supplémentaires continus (forfait mensuel).',
        },
      ],
    },

    {
      id: 's40',
      type: 'quiz',
      titre: 'Quiz — Module 8',
      accent: 'blue',
      question: 'Quel scénario de gestion du référentiel est recommandé par BEGEAF et pour quelle raison principale ?',
      points: 10,
      reponses: [
        { texte: 'Centralisé — car le moins coûteux et le plus simple', correct: false, feedback: 'Le centralisé est effectivement moins coûteux, mais il crée une forte dépendance des sectoriels envers l\'ASIN et limite les compétences en AE à l\'échelle gouvernementale.' },
        { texte: 'Hybride — car il combine les avantages des scénarios 1 et 2 pour un coût maîtrisé', correct: true, feedback: 'Exact ! Le scénario hybride centralise pour les structures sans capacité et décentralise pour les structures matures, pour un coût bien inférieur au scénario décentralisé (160 M FCFA).' },
        { texte: 'Décentralisé — car il responsabilise chaque sectoriel', correct: false, feedback: 'Bien que cela soit un avantage réel, le coût estimé à <b>160 000 000 FCFA</b> (formation certifiante seule) le rend prohibitif.' },
        { texte: 'Outsourcé — car l\'ASIN peut se concentrer sur l\'architecture', correct: false, feedback: 'L\'outsourcing crée une dépendance vis-à-vis d\'un prestataire externe et des coûts supplémentaires continus non maîtrisés.' },
      ],
    },

    // ─── MODULE 9 — Récap + Examen ──────────────────────────────────────────

    {
      id: 's41',
      type: 'recap',
      titre: 'Synthèse du parcours BEGEAF',
      accent: 'blue',
      introTxt: 'Avant l\'examen final, voici l\'essentiel à retenir des 9 modules.',
      guideBub: 'Relisez bien ces points avant de passer l\'examen. <b>Seuil de réussite : 70 %.</b>',
      items: [
        { em: '0️⃣', texte: '<b>Module 0 :</b> BEGEAF = adaptation de TOGAF aux réalités du Bénin · 16 sigles fondamentaux à connaître' },
        { em: '1️⃣', texte: '<b>Module 1 :</b> 4 obstacles à l\'e-gouvernement · ASIN = entité centrale · 6 composantes, 28 principes, 11 processus, 4 scénarios' },
        { em: '2️⃣', texte: '<b>Module 2 :</b> 6 composantes = Référentiel de vues · Démarches · Normes & Principes · Univers Projets · Offre de Services · Gouvernance' },
        { em: '3️⃣', texte: '<b>Module 3 :</b> 2 phases (avant-projet J+30, projet Go live) · 3 procédures (Sans instruction, PAA, PAS) · 5 livrables (DUP/PowerPoint, CR MIA/Word, RA/Excel…)' },
        { em: '4️⃣', texte: '<b>Module 4 :</b> 28 principes en 7 catégories · Principes clés : Commonalité (P16), Réutilisation (P17), Interopérabilité (P18), Confidentialité (P12)' },
        { em: '5️⃣', texte: '<b>Module 5 :</b> Standards inventoriés par le bureau d\'architecture · Technologie hors standard → dérogation obligatoire · Template pattern = 6 parties' },
        { em: '6️⃣', texte: '<b>Module 6 :</b> 9 services initiaux → 8 services intermédiaires prioritaires → 16 services cibles · Services clés : Revue de conformité, Modélisation, Instruction' },
        { em: '7️⃣', texte: '<b>Module 7 :</b> 4 niveaux de maturité · Niveau visé = <b>Outillé (niveau 4)</b> · Modèle TOGAF + ArchiMate · ARCHI pour analyses d\'impact' },
        { em: '8️⃣', texte: '<b>Module 8 :</b> 4 scénarios · Recommandé = <b>Hybride (scénario 3)</b> · Coût décentralisé : 160 000 000 FCFA · Outsourcé = dépendance prestataire' },
      ],
    },

    {
      id: 's42',
      type: 'exam',
      titre: 'Évaluation finale — Certification BEGEAF',
      accent: 'blue',
      dureeMin: 30,
      guideBub: 'Bonne chance ! Vous avez 30 minutes. Seuil de réussite : 70 %.',
      questions: [
        {
          q: 'BEGEAF est développé à partir de quel framework international d\'architecture d\'entreprise ?',
          reponses: [
            { texte: 'TOGAF', correct: true, feedback: 'BEGEAF est une adaptation de TOGAF aux réalités béninoises.' },
            { texte: 'COBIT', correct: false, feedback: 'COBIT est un cadre de gouvernance IT, non d\'architecture d\'entreprise.' },
            { texte: 'ITIL', correct: false, feedback: 'ITIL concerne la gestion des services IT.' },
            { texte: 'ISO 27001', correct: false, feedback: 'ISO 27001 est une norme de sécurité de l\'information.' },
          ],
        },
        {
          q: 'Combien de composantes principales compte le cadre BEGEAF ?',
          reponses: [
            { texte: '4', correct: false, feedback: '4 est insuffisant. Le cadre compte 6 composantes.' },
            { texte: '6', correct: true, feedback: 'Oui : Référentiel de vues, Démarches, Normes & Principes, Univers Projets, Offre de Services, Gouvernance.' },
            { texte: '8', correct: false, feedback: '8 est le nombre de services intermédiaires du catalogue, pas le nombre de composantes.' },
            { texte: '11', correct: false, feedback: '11 est le nombre de processus définis dans le cadre.' },
          ],
        },
        {
          q: 'Quelle composante BEGEAF répertorie les briques mutualisées et les patterns d\'architecture ?',
          reponses: [
            { texte: 'Référentiel de vues', correct: false, feedback: 'Non. Le référentiel de vues décrit l\'état actuel, cible et l\'écart du SI.' },
            { texte: 'Univers Projets', correct: true, feedback: 'Exact ! L\'Univers Projets contient les livrables d\'architecture, les briques mutualisées et les patterns.' },
            { texte: 'Gouvernance', correct: false, feedback: 'Non. La Gouvernance couvre organisation, conformité, relevés de décisions et KPIs.' },
            { texte: 'Offre de Services', correct: false, feedback: 'Non. L\'Offre de Services contient le catalogue de services d\'AE de l\'ASIN.' },
          ],
        },
        {
          q: 'Un projet touche plusieurs domaines dont la sécurité et l\'interopérabilité. Quelle procédure d\'instruction choisir ?',
          reponses: [
            { texte: 'Procédure sans instruction', correct: false, feedback: 'Non. La procédure sans instruction est réservée aux projets simples sans impacts significatifs.' },
            { texte: 'PAA (Procédure Allégée)', correct: false, feedback: 'Non. La PAA est pour les projets de complexité modérée, pas pour les projets multi-domaines avec impacts sécurité.' },
            { texte: 'PAS (Procédure Standard)', correct: true, feedback: 'Exact ! La PAS s\'applique aux projets structurants touchant plusieurs domaines, avec impacts sécurité et interopérabilité. Elle nécessite un passage en CA (J+30).' },
          ],
        },
        {
          q: 'Quel livrable du processus avant-projet est produit au format PowerPoint ?',
          reponses: [
            { texte: 'RA (Revue d\'Architecture)', correct: false, feedback: 'Non. La RA est au format Excel.' },
            { texte: 'CR MIA', correct: false, feedback: 'Non. Le CR de la réunion MIA est au format Word.' },
            { texte: 'DUP (Document Unique de Projet)', correct: true, feedback: 'Exact ! Le DUP est au format PowerPoint. Le CP en est responsable et l\'architecte délégué consolide les éléments d\'architecture.' },
            { texte: 'CR Pré-CA', correct: false, feedback: 'Non. Le CR Pré-CA est rédigé sur un modèle de mail.' },
          ],
        },
        {
          q: 'Combien de principes d\'architecture BEGEAF définit-il ?',
          reponses: [
            { texte: '6', correct: false, feedback: '6 est le nombre de composantes du cadre.' },
            { texte: '11', correct: false, feedback: '11 est le nombre de processus définis.' },
            { texte: '16', correct: false, feedback: '16 est le nombre de services cibles du catalogue ASIN.' },
            { texte: '28', correct: true, feedback: 'Exact ! 28 principes répartis en 7 catégories constituent les règles d\'or du cadre BEGEAF.' },
          ],
        },
        {
          q: 'Quel principe interdit d\'écrire du code sur mesure si un composant identique existe déjà dans le SI ?',
          reponses: [
            { texte: 'Interopérabilité (P18)', correct: false, feedback: 'L\'Interopérabilité concerne la capacité des systèmes à communiquer, pas la réutilisation de composants.' },
            { texte: 'Commonalité (P16)', correct: true, feedback: 'Exact ! Le principe de Commonalité impose d\'assembler des services et composants disponibles plutôt que d\'écrire du nouveau code.' },
            { texte: 'Standardisation (P27)', correct: false, feedback: 'La Standardisation concerne l\'adoption de normes et standards technologiques, pas la réutilisation de composants applicatifs.' },
            { texte: 'Rationalisation (P25)', correct: false, feedback: 'La Rationalisation vise à réduire les redondances et la complexité, mais le principe qui s\'applique ici est la Commonalité.' },
          ],
        },
        {
          q: 'Le délai maximal pour accuser réception d\'une demande d\'architecture est de :',
          reponses: [
            { texte: '24 heures (J+1)', correct: true, feedback: 'Exact ! L\'ASIN dispose d\'un maximum de 24 heures (J+1) pour accuser réception d\'une demande.' },
            { texte: '3 jours (J+3)', correct: false, feedback: 'J+3 est le délai pour l\'envoi de la convocation à la réunion MIA, pas pour l\'accusé de réception.' },
            { texte: '5 jours (J+5)', correct: false, feedback: 'J+5 est la date de tenue de la réunion MIA, pas le délai d\'accusé de réception.' },
            { texte: '7 jours (J+7)', correct: false, feedback: 'J+7 est la date du choix de la procédure d\'instruction, pas le délai d\'accusé de réception.' },
          ],
        },
        {
          q: 'Qui préside le Comité d\'Architecture (CA) ?',
          reponses: [
            { texte: 'Le Directeur Général de l\'ASIN', correct: false, feedback: 'Non. Le DG de l\'ASIN préside le bureau d\'architecture, pas le CA.' },
            { texte: 'L\'architecte en chef', correct: false, feedback: 'L\'architecte en chef préside le Pré-CA (pré-validation), pas le Comité d\'Architecture.' },
            { texte: 'Le SG du Ministère du Numérique et de la Digitalisation', correct: true, feedback: 'Exact ! Le Comité d\'Architecture est présidé par le Secrétaire Général du Ministère du Numérique et de la Digitalisation.' },
            { texte: 'L\'architecte délégué', correct: false, feedback: 'L\'architecte délégué présente les projets en CA, mais ne le préside pas.' },
          ],
        },
        {
          q: 'Le principe de Confidentialité (P12) appartient à quelle catégorie ?',
          reponses: [
            { texte: 'Cat. 3 — Intégration d\'autres SI', correct: false, feedback: 'Non. La catégorie 3 regroupe Contrat de service, Continuité, Interfaçage et Maîtrise des flux.' },
            { texte: 'Cat. 5 — Bon usage de l\'information', correct: true, feedback: 'Exact ! La catégorie 5 regroupe Confidentialité (P12), Intégrité (P13), Disponibilité (P14) et Cycle de vie de l\'information (P15).' },
            { texte: 'Cat. 6 — Robustesse applicative', correct: false, feedback: 'Non. La catégorie 6 regroupe Commonalité, Réutilisation, Interopérabilité, Consignation, Traçabilité et Cycle de vie du système.' },
            { texte: 'Cat. 7 — Optimisation de la technologie', correct: false, feedback: 'Non. La catégorie 7 regroupe Planification de la capacité, Green IT, Monitoring, Rationalisation, Simplification, Standardisation et Virtualisation.' },
          ],
        },
        {
          q: 'Quel service ASIN vise à cartographier les vues d\'architecture dans le référentiel ?',
          reponses: [
            { texte: 'Revue de conformité', correct: false, feedback: 'Non. La revue de conformité contrôle la cohérence d\'une solution existante.' },
            { texte: 'Instruction d\'une architecture', correct: false, feedback: 'Non. L\'instruction d\'architecture est le processus complet d\'analyse d\'un projet selon la PAA ou la PAS.' },
            { texte: 'Modélisation', correct: true, feedback: 'Exact ! Le service Modélisation cartographie les vues d\'architecture dans le référentiel ARCHI et assure la gestion du référentiel.' },
            { texte: 'Cadrage d\'une demande', correct: false, feedback: 'Non. Le cadrage clarifie l\'objectif, le périmètre et les charges d\'une demande avant instruction.' },
          ],
        },
        {
          q: 'Combien de parties comporte le template officiel d\'un pattern d\'architecture ?',
          reponses: [
            { texte: '3 parties', correct: false, feedback: 'Non. Le template de pattern comprend 6 parties : Titre, Problématique, Scope, Description, Vues d\'architecture, Liens.' },
            { texte: '4 parties', correct: false, feedback: 'Non. Le template de pattern comprend 6 parties.' },
            { texte: '5 parties', correct: false, feedback: 'Non. 5 est insuffisant. Il manque la 6e partie (Liens vers les patterns associés).' },
            { texte: '6 parties', correct: true, feedback: 'Exact ! Titre · Problématique · Scope · Description · Vues d\'architecture · Liens vers patterns associés.' },
          ],
        },
        {
          q: 'Quel est le niveau de maturité visé par BEGEAF pour le référentiel d\'architecture ?',
          reponses: [
            { texte: 'Niveau 2 — Documentée informellement', correct: false, feedback: 'Non. Ce niveau est insuffisant : l\'architecture est difficile à lire et non réutilisable.' },
            { texte: 'Niveau 3 — Modélisée', correct: false, feedback: 'Mieux, mais insuffisant. La modélisation seule ne permet pas le partage collaboratif ni l\'analyse d\'impact.' },
            { texte: 'Niveau 4 — Outillée', correct: true, feedback: 'Exact ! BEGEAF impose un référentiel partagé et collaboratif de niveau 4, réutilisable et permettant les analyses d\'impact.' },
            { texte: 'Niveau 1 — Non documentée', correct: false, feedback: 'Non, c\'est le niveau le plus bas à éviter absolument.' },
          ],
        },
        {
          q: 'Quel scénario de gestion du référentiel est recommandé par BEGEAF ?',
          reponses: [
            { texte: 'Scénario 1 — Centralisé', correct: false, feedback: 'Le centralisé est simple et moins coûteux mais crée une forte dépendance envers l\'ASIN.' },
            { texte: 'Scénario 2 — Décentralisé', correct: false, feedback: 'Le décentralisé responsabilise les sectoriels mais coûte 160 000 000 FCFA (formation certifiante seule).' },
            { texte: 'Scénario 3 — Hybride', correct: true, feedback: 'Exact ! Le scénario hybride combine les avantages des deux premiers pour un coût maîtrisé, bien inférieur au scénario décentralisé.' },
            { texte: 'Scénario 4 — Outsourcé', correct: false, feedback: 'L\'outsourcing crée une dépendance vis-à-vis d\'un prestataire externe et des coûts supplémentaires continus.' },
          ],
        },
        {
          q: 'Quel est le coût estimé du scénario décentralisé pour la seule formation certifiante des ministères ?',
          reponses: [
            { texte: '10 000 000 FCFA', correct: false, feedback: 'Non. Ce montant est largement sous-évalué.' },
            { texte: '160 000 000 FCFA', correct: true, feedback: 'Exact ! 160 000 000 FCFA — c\'est l\'estimation du coût du scénario décentralisé en ne considérant que les ministères et la seule partie formation certifiante.' },
            { texte: '500 000 000 FCFA', correct: false, feedback: 'Non. Le montant cité dans le document est 160 000 000 FCFA.' },
            { texte: '50 000 000 FCFA', correct: false, feedback: 'Non. Le montant exact est 160 000 000 FCFA pour la formation certifiante seule.' },
          ],
        },
        {
          q: 'Lors de la phase projet (revue de conformité), quel livrable est produit en dernier avant le Go live ?',
          reponses: [
            { texte: 'Le Pré-rapport', correct: false, feedback: 'Le pré-rapport est produit en première analyse, avant la prise en compte des recommandations.' },
            { texte: 'Le Rapport (final)', correct: true, feedback: 'Exact ! Le rapport final est produit après la prise en compte des recommandations du premier rapport. Sa validation par le comité déclenche le Go live.' },
            { texte: 'Le DUP', correct: false, feedback: 'Non. Le DUP est le livrable principal de la phase avant-projet, pas de la phase projet.' },
            { texte: 'La RA', correct: false, feedback: 'Non. La Revue d\'Architecture est un livrable de la phase avant-projet.' },
          ],
        },
        {
          q: 'Le bureau d\'architecture utilise quel outil de modélisation ?',
          reponses: [
            { texte: 'Microsoft Visio', correct: false, feedback: 'Non. Visio est un outil de diagramme générique, sans lien entre composants pour les analyses d\'impact.' },
            { texte: 'PowerPoint', correct: false, feedback: 'Non. PowerPoint ne permet pas la modélisation architecturale ni les analyses d\'impact.' },
            { texte: 'ARCHI', correct: true, feedback: 'Exact ! ARCHI est l\'outil de modélisation officiel du bureau d\'architecture ASIN, basé sur ArchiMate pour les analyses d\'impact.' },
            { texte: 'Enterprise Architect', correct: false, feedback: 'Non. Le document cite explicitement <b>ARCHI</b> comme outil de modélisation du bureau d\'architecture.' },
          ],
        },
        {
          q: 'Quel principe BEGEAF impose de réduire la consommation d\'énergie et vise le zéro-papier ?',
          reponses: [
            { texte: 'Rationalisation (P25)', correct: false, feedback: 'Non. La Rationalisation vise à diminuer les redondances et doubles emplois dans les systèmes.' },
            { texte: 'Simplification (P26)', correct: false, feedback: 'Non. La Simplification réduit la complexité et les coûts via des économies d\'échelle.' },
            { texte: 'Green IT (P23)', correct: true, feedback: 'Exact ! Le principe Green IT (P23) impose de réduire la consommation d\'énergie, la chaleur, l\'empreinte carbone, et de viser le zéro-papier.' },
            { texte: 'Planification de la capacité (P22)', correct: false, feedback: 'Non. La planification de la capacité optimise le dimensionnement des architectures et infrastructures.' },
          ],
        },
        {
          q: 'Combien de services prioritaires le catalogue intermédiaire de l\'ASIN prévoit-il ?',
          reponses: [
            { texte: '4 services', correct: false, feedback: 'Non. Le catalogue intermédiaire comprend 8 services prioritaires.' },
            { texte: '6 services', correct: false, feedback: 'Non. 6 est insuffisant. Il y a bien 8 services intermédiaires prioritaires.' },
            { texte: '8 services', correct: true, feedback: 'Exact ! Le catalogue intermédiaire comprend 8 services prioritaires à mettre en place : cadrage, cible, roadmap, plan stratégique, macro-scénarios, revue de conformité, modélisation, instruction.' },
            { texte: '16 services', correct: false, feedback: 'Non. 16 est le nombre de services du catalogue cible (vision à terme), pas du catalogue intermédiaire.' },
          ],
        },
        {
          q: 'Cas de synthèse : le Ministère de la Santé veut déployer une plateforme d\'échange de données patients avec plusieurs autres SI. Quelle procédure d\'instruction s\'applique ?',
          d: 'Ce projet a un impact sécurité (données patients) et un impact interopérabilité (plusieurs SI concernés).',
          reponses: [
            { texte: 'Sans instruction — projet classique', correct: false, feedback: 'Non. Ce projet a un impact sécurité (données patients sensibles) et interopérabilité (échanges multi-SI) — il dépasse le cadre d\'un projet sans instruction.' },
            { texte: 'PAA — impact limité', correct: false, feedback: 'Non. La PAA est pour les projets de complexité modérée. Ici, les impacts sécurité et interopérabilité sont forts et concernent plusieurs domaines d\'architecture.' },
            { texte: 'PAS — projet structurant multi-domaines avec impacts sécurité et interopérabilité', correct: true, feedback: 'Exact ! Ce projet requiert la <b>PAS (Procédure Standard)</b> car il est structurant, touche plusieurs domaines (sécurité des données, interopérabilité multi-SI) et nécessite une validation en Comité d\'Architecture (J+30).' },
          ],
        },
      ],
    },
  ],
}
