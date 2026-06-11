# MOOC — Maîtriser le cadre BEGEAF
## Comprendre, s'approprier et appliquer le cadre d'architecture d'entreprise gouvernemental du Bénin

> **Source :** *Étude et mise en place d'un cadre d'architecture outillé pour les plateformes de l'État — Vision du cadre d'Architecture* (Deloitte Bénin & ACMT pour l'ASIN, janvier 2025).
> **Public :** agents de l'administration, chefs de projet, DSI sectoriels, architectes, décideurs — **techniques et non techniques**.
> **Durée estimée :** 7 à 9 heures, 9 modules + évaluation.
> **Pré-requis :** aucun.

**Légende des pastilles de niveau :**
- 🟢 **Essentiel** — pour tous les profils.
- 🔵 **Avancé** — détail technique pour architectes, DSI, équipes SI.

---

# MODULE 0 — Bienvenue et mode d'emploi

## 0.1 Objectifs du module
- Comprendre l'objet du MOOC et du document source.
- Acquérir le vocabulaire minimal.
- Savoir naviguer entre niveau Essentiel et niveau Avancé.

## 0.2 De quoi parle ce parcours ? 🟢
Ce MOOC fait découvrir le **cadre d'architecture d'entreprise gouvernemental du Bénin**, appelé **BEGEAF** (*Benin Gouvernemental Entreprise Architecture Framework*). Ce cadre a été conçu pour améliorer les processus de digitalisation de l'administration béninoise.

Le document de référence aborde quatre grands sujets, qui structurent ce MOOC :
1. une **vision** d'un cadre d'architecture opérationnel ;
2. les **processus** à mettre en place ;
3. l'**organisation** adaptée ;
4. les **outils** à implémenter.

Le cadre BEGEAF a été développé à partir du framework **TOGAF**, enrichi d'un ensemble de bonnes pratiques et des souhaits d'amélioration exprimés par les parties prenantes. Un projet d'urbanisation du SI gouvernemental permettra ensuite de mettre en œuvre ce cadre dans des contextes projets précis.

## 0.3 Le mot à retenir d'entrée
**BEGEAF = une adaptation de TOGAF aux réalités du Bénin** : contraintes financières, ressources humaines, temps, organisation et réalités de l'administration.

## 0.4 Glossaire de démarrage (sigles officiels du document) 🟢

| Sigle | Définition |
|-------|------------|
| **AE** | Architecture d'Entreprise |
| **API** | Application Programming Interface |
| **ASIN** | Agence des Systèmes d'Information et du Numérique |
| **BEGEAF** | Benin Gouvernemental Entreprise Architecture Framework |
| **CA** | Comité d'Architecture |
| **CP** | Chef de Projet |
| **CR** | Compte Rendu |
| **DUP** | Document Unique de Projet |
| **MAJ** | Mise à Jour |
| **MIA** | Modalité d'Instruction d'Architecture |
| **PAA** | Procédure d'Architecture Allégée |
| **PAS** | Procédure d'Architecture Standard |
| **RA** | Revue d'Architecture |
| **SG** | Secrétaire Général |
| **SI** | Système d'Information |
| **TOGAF** | The Open Group Architecture Framework |

## 0.5 Activités interactives à intégrer dans le LMS
- **Sondage d'entrée (réponse libre) :** « Selon vous, qu'est-ce qu'une architecture d'entreprise ? » — pour engager, sans bonne/mauvaise réponse.
- **Auto-positionnement :** l'apprenant choisit son profil (Décideur / Chef de projet / Architecte technique). Le LMS peut adapter l'ordre de lecture et l'affichage des blocs Avancé.
- **Carte mémo « glossaire » :** flashcards recto (sigle) / verso (définition) générées à partir du tableau 0.4.

---

# MODULE 1 — Pourquoi un cadre d'architecture ? (Les enjeux)

## 1.1 Objectifs du module 🟢
- Expliquer le problème que BEGEAF résout.
- Citer les obstacles à l'e-gouvernement au Bénin.
- Énoncer les limites des cadres étrangers et la promesse de BEGEAF.

## 1.2 Le contexte de l'e-gouvernement 🟢
La transformation numérique des services gouvernementaux, appelée **e-gouvernement**, est désormais un enjeu mondial. Le Bénin, pays en pleine transformation numérique, a multiplié les initiatives ces dernières années. Ses ambitions de digitalisation orientent vers la mise en place d'un cadre d'architecture d'entreprise gouvernemental qui permettra d'assurer la réussite des projets de transformation et de garantir un système d'information gouvernemental **cohérent, robuste et évolutif**, dans le respect des contraintes réglementaires.

**Quatre obstacles identifiés :**
1. **Infrastructure inadéquate** — mauvaise infrastructure numérique, dont une connectivité internet peu fiable.
2. **Contraintes financières** — des budgets limités restreignent les investissements nécessaires dans la technologie et la formation.
3. **Barrières culturelles** — un fossé numérique qui affecte l'engagement des citoyens et l'adoption des services.
4. **Fragmentation réglementaire** — un manque de politiques et de normes unifiées conduit à des efforts désordonnés dans la mise en œuvre de l'e-gouvernement.

Il est primordial d'établir un cadre solide et opérationnel pour l'e-gouvernement qui prenne en compte ces facteurs, l'existant et les objectifs à atteindre.

## 1.3 Le rôle de l'ASIN 🟢
En termes d'organisation, le gouvernement béninois a mis en place une structure dénommée **ASIN (Agence des Systèmes d'Information et du Numérique)**, entité centrale dédiée aux études et à la mise en œuvre des projets de digitalisation. **L'ASIN porte la responsabilité de la mise en œuvre du cadre d'architecture et du respect de son application.**

## 1.4 Les problématiques que BEGEAF résout 🟢
Le cadre BEGEAF répond de façon simple aux problématiques suivantes :
- Assurer une **concordance effective** des besoins exprimés avec les recommandations à émettre par l'ASIN.
- Permettre à tous les acteurs de **parler le même langage** en termes de systèmes d'information et de projet.
- **Standardiser et améliorer** les différents processus d'architecture.
- **Outiller** au mieux les démarches de travail.
- **Aligner tout le gouvernement** sur des principes et des standards d'architecture à respecter.
- **Faciliter** le processus d'expression des besoins des sectoriels et la prise de contact avec l'ASIN.
- **Standardiser les livrables** et les différents modèles de travail.
- Aligner les sectoriels et autres parties prenantes sur une **façon commune de concevoir les SI**.

## 1.5 Pourquoi ne pas copier un cadre étranger ? 🟢
Il existe beaucoup de cadres d'architecture gouvernementale dans les pays développés. Mais leur étude montre qu'ils ne répondent souvent pas aux besoins des pays en voie de développement. Quatre défis :
1. **Complexité et lourdeur des processus** — souvent adaptés à des environnements d'un niveau de maturité supérieur au nôtre.
2. **Des processus et activités non applicables dans nos contextes** — l'application directe de cadres des pays développés peut conduire à des décalages et à des échecs.
3. **Généricité de ces cadres** — beaucoup sont uniquement conceptuels et ne fournissent pas d'étapes pratiques de mise en œuvre.
4. **Nécessité de plusieurs expertises difficiles à trouver** — une capacité d'architecture aux normes exige beaucoup de compétences spécifiques.

> **À retenir :** pour remédier à ces limites, il faut un cadre adapté qui prenne en compte les réalités du pays.

## 1.6 La formalisation de BEGEAF 🟢🔵
BEGEAF est développé comme solution aux défis rencontrés par les parties prenantes, notamment l'ASIN. Il met l'accent sur trois axes :

**1. Orientation du cadre sur les chantiers prioritaires**
- **Processus d'architecture** : planification et gestion de la demande, assurance qualité architecture projet, gestion des composants d'architecture.
- **Catalogue de services d'architecture** : analyse des besoins et enjeux de l'ASIN, identification des services prioritaires.
- **Outillage de la démarche** : mise en place d'un référentiel de vues d'architecture pour la modélisation du SI gouvernemental.

**2. Adaptation de TOGAF** — le cadre est basé sur TOGAF, avec une adaptation des phases pour le rendre opérationnel :
- *Phase préliminaire* : évaluation de la maturité de la capacité d'AE ; évaluation des référentiels et principes d'AE ; évaluation de la maturité de la gouvernance de l'AE.
- *Phase de vision architecturale* : définition de la vision du cadre à mettre en place ; proposition d'une trajectoire de transformation de la capacité AE et de la gouvernance.

**3. Engagement des parties prenantes** — BEGEAF souligne l'importance d'impliquer toutes les parties prenantes (du sponsor du projet d'AE jusqu'aux personnes concernées par sa mise en œuvre). Cela garantit que les solutions recommandées seront en adéquation avec les exigences formulées, et qu'elles seront pragmatiques, pratiques et compréhensibles par tous.

## 1.7 Les 4 challenges que le cadre s'impose 🟢
- **Faisabilité** — applicable dans le contexte béninois, répondant efficacement aux principaux besoins.
- **Clarté et simplicité** — simple à comprendre, favorisant une meilleure collaboration.
- **Facilité de mise en œuvre** — simple à mettre en œuvre avec les moyens actuels des parties prenantes.
- **Efficacité** — promotion de solutions interopérables, robustes, évolutives, améliorant la coordination entre entités gouvernementales.

## 1.8 Chiffres clés de la vision (à afficher en compteurs animés) 🟢
- **6** composantes clés du cadre BEGEAF.
- **28** principes d'architecture.
- **3** chantiers majeurs abordés.
- **4** scénarios de gestion du référentiel de vues d'architecture.
- **11** processus définis.

## 1.9 Activités interactives
- **Quiz vrai/faux (5 questions).** Exemple : « BEGEAF est une copie directe de TOGAF. » → **Faux** : c'est une *adaptation*.
- **Glisser-déposer :** associer chaque obstacle (infrastructure, budget, culture, réglementation) à un exemple concret.
- **Étude de cas courte :** « Deux ministères développent chacun une application de gestion des agents, sans se concerter. Citez deux problèmes que BEGEAF aurait évités. » → réponses attendues : doublons/absence de réutilisation, absence de langage commun, risque d'incohérence et de non-interopérabilité, surcoût.
- **Compteurs animés** sur les 5 chiffres clés (section 1.8).

---

# MODULE 2 — La structure du cadre : les 6 composantes

## 2.1 Objectifs du module 🟢
- Nommer les 6 composantes du cadre.
- Expliquer le rôle de chacune et de leurs sous-composants.

## 2.2 Vue d'ensemble (vue macro) 🟢
Le cadre BEGEAF est conçu comme une **fondation structurée et modulable reposant sur six blocs principaux**. Chacun regroupe des sous-composants essentiels définissant les outils, processus et mécanismes nécessaires pour guider et harmoniser les initiatives au niveau gouvernemental.

| # | Composante | Sous-composants | Rôle en une phrase |
|---|------------|-----------------|--------------------|
| 1 | **Référentiel de vues** | SI existant, SI cible, Écart SI | Décrit l'état actuel, l'état visé et l'écart, par domaine d'architecture. |
| 2 | **Démarches** | Démarche et processus, Templates | Les processus de travail et les modèles à utiliser. |
| 3 | **Normes et Principes** | Politiques, Principes, Normes, Standards | Les règles à respecter ; tout écart passe par dérogation. |
| 4 | **Univers Projets** | Livrables d'architecture, Briques mutualisées, Patterns d'architecture | Les éléments réutilisables ou produits lors des projets. |
| 5 | **Offre de Services** | Catalogue de services d'AE | Les services que l'ASIN met à disposition des parties prenantes. |
| 6 | **Gouvernance** | Organisation, Conformité & dérogation, Relevé de décisions, Tableau de bord (KPIs) | Ce qui rend la pratique d'architecture efficace et pilotée. |

## 2.3 Détail des composantes (vue micro) 🔵

### Composante 1 — Référentiel de vues
Le référentiel de vues d'architecture est composé de **trois parties** : l'**existant** et la **cible** au niveau des domaines d'architecture, ainsi que l'**écart** entre les deux états.

Les domaines d'architecture couverts :
- Architecture métier
- Architecture fonctionnelle
- Architecture des applications
- Architecture des données
- Architecture technique
- Architecture sécurité

L'écart (SI cible − SI existant) se décline en éléments **à construire**, **à supprimer**, **à faire évoluer**.

> **Note du cadre :** il n'y a pas de règles figées dans la façon d'organiser son référentiel et de faire les vues d'architecture. Un **catalogue de points de vue** pourra permettre de cadrer ce chantier et d'harmoniser le contenu des modélisations par couche.

### Composante 2 — Démarches
Composée de **trois processus** et de **templates** :
- Processus de Gestion de la Demande
- Processus de Gestion des Demandes d'Architecture (gestion des composants)
- Processus Revue et Qualité

### Composante 3 — Normes et Principes
Permet de répertorier toutes les règles établies à respecter lors des projets, **nécessitant des dérogations en cas de non-respect**. Sous-composants : Politiques, Principes, Normes, Standards.

Au niveau micro, les **Principes** se déclinent selon les familles (voir Module 4) : simplicité d'utilisation, développement business, intégration d'autres SI, performances, bon usage de l'information, robustesse applicative, optimisation technologique, et principes liés à la prise de décision. Les **Standards** couvrent notamment : inventaire des frameworks de développement, bases de données, machines physiques & virtuelles, interopérabilité.

### Composante 4 — Univers Projets
Identifie les livrables d'architecture, les briques mutualisées et les patterns à utiliser ou à produire lors des projets.
- **Livrables d'architecture** — répertorie l'ensemble des livrables produits lors d'un projet d'architecture, dans toutes les phases.
- **Briques mutualisées** — répertorie l'ensemble des composants SI réutilisables, avec une description détaillée et les moyens d'intégration pour les parties prenantes.
- **Patterns d'architecture** — répertorie l'ensemble des patterns identifiés et rédigés par les équipes techniques.

### Composante 5 — Offre de Services
Contient le **catalogue de services** que l'ASIN met à disposition des parties prenantes (détaillé au Module 6).

### Composante 6 — Gouvernance
Contient les éléments nécessaires à la mise en place d'une pratique de gouvernance d'architecture efficace : **Organisation**, **Conformité & Dérogation**, **Relevé de décisions**, **Tableau de bord (KPIs)**.
Au niveau micro :
- **Organisation** : Bureau d'Architecture, Comité d'Architecture.
- **Conformité & Dérogation** : fiches de dérogation, fiches de revue de conformité.
- **Relevés de décisions**.

## 2.4 Activités interactives
- **Schéma cliquable** des 6 blocs : chaque clic révèle la définition et les sous-composants.
- **Quiz d'association :** relier une situation à la bonne composante. Exemples :
  - « Je veux réutiliser un composant déjà construit. » → *Univers Projets (briques mutualisées)*.
  - « Je dois justifier l'usage d'une techno hors-norme. » → *Normes et Principes / Gouvernance (dérogation)*.
  - « Je veux connaître l'écart entre mon SI actuel et la cible. » → *Référentiel de vues*.
- **Carte mémo flash** : 6 cartes recto (nom) / verso (rôle + sous-composants).

---

# MODULE 3 — Gérer une demande d'architecture (Processus de planification et gestion de la demande)

## 3.1 Objectifs du module 🟢🔵
- Dérouler les deux phases : **avant-projet** et **projet**.
- Identifier les acteurs et leurs couloirs.
- Choisir la bonne procédure d'instruction.
- Connaître les jalons (J+), les réunions, les comités et les livrables.

## 3.2 Vue d'ensemble 🟢
Le processus de planification et gestion de la demande comprend **deux parties** : le processus de la **phase avant-projet** et le processus de la **phase projet**.

## 3.3 Les acteurs (les couloirs du processus) 🟢
- **Sectoriels (dont ASIN)** — initient et transmettent la demande.
- **Architecte référent** — réceptionne la demande, effectue une première revue, convoque le client et les experts à la réunion MIA.
- **ASIN – Bureau d'Architecture** — tient la réunion MIA, choisit la procédure, effectue l'instruction d'architecture, passe en pré-validation.
- **ASIN – Comité d'Architecture (CA)** — passe en validation finale.

Autres rôles cités dans la phase avant-projet : **Chef de projet**, **Client**, **Architecte Sécurité (Archi Sécu)**, **Architecte Technique (Arch Tech)**, **Expert(s)**, **Architecte en chef**, **Architecte délégué**.

## 3.4 Phase avant-projet — le macro-processus 🟢
Étapes principales dans l'ordre :
1. **Initier la demande** (sectoriels) → **Revue en interne** (point de décision OK / KO).
2. Si OK → **Transmettre la demande à l'ASIN**.
3. **Réceptionner la demande** (architecte référent).
4. **Effectuer une première revue**.
5. **Convoquer le client et les experts** à la réunion MIA (Modalité d'Instruction d'Architecture).
6. **Tenir la réunion du MIA** (bureau d'architecture).
7. **Choisir la procédure d'instruction** (point de décision : « Instruction ? »).

Selon le choix, l'un des trois chemins suivants :

| Procédure | Étapes | Validation finale |
|-----------|--------|-------------------|
| **Sans instruction** | Dérouler la procédure de dérogation d'instruction → Passer en pré-validation | Pré-CA |
| **Procédure d'Architecture Allégée (PAA)** | Effectuer l'instruction d'architecture → Passer en pré-validation | Pré-CA |
| **Procédure d'Architecture Standard (PAS)** | Effectuer l'instruction d'architecture standard → Passer en pré-validation (PAS) → Passer en validation | Comité d'Architecture (CA) |

## 3.5 Phase avant-projet — jalons détaillés (J+) 🔵

**Repères du macro-processus :** J+0 (réception) · J+3 (convocation MIA) · J+5 (réunion MIA) · J+7 (choix procédure) · J+20 (pré-validation) · J+28 (validation en CA).

### Processus du service MIA
| Jalon | Action |
|-------|--------|
| **J+0** | Réception de la demande. |
| **J+1** | Accusé de réception (l'ASIN a au maximum 24 h pour accuser réception). |
| **J+3** | Envoi de la convocation au moins 3 jours avant la date de la réunion. |
| **J+5** | Pendant ces 5 jours, l'ASIN doit : envoyer le DUP aux parties prenantes de la MIA, proposer des dates et horaires, envoyer une convocation officielle, puis tenir la réunion MIA. |
| **J+7** | Choix de la procédure d'instruction. Les architectes ont chacun 2 jours pour confirmer ou non la nécessité d'une instruction sur leur domaine. À l'issue de la consolidation des réponses, le choix de la modalité d'instruction est fait. |
| **J+9** | Le PV de MIA initial est rédigé (mode d'instruction choisi + rétroplanning) et envoyé aux parties prenantes pour validation et remarques. |
| **J+10** | Diffusion du PV MIA validé. |

### Processus du service d'instruction — procédure sans instruction et procédure allégée
| Jalon | Action |
|-------|--------|
| **J+10** | Date de diffusion du PV MIA validé. |
| **J+15** | 5 jours maximum sont accordés aux architectes pour faire les revues d'architecture et les envoyer à l'architecte référent pour consolidation. |
| **J+16** | Consolidation des revues d'architecture et renvoi aux architectes pour validation. |
| **J+17** | Retours des architectes. |
| **J+18** | Convocation au pré-CA. |
| **J+20** | Tenue du pré-CA. |
| **J+21** | Envoi du CR initial aux parties prenantes pour remarques et suggestions. |
| **J+23** | Au plus tard 3 jours après le pré-CA, diffusion du compte rendu du pré-CA validé. |

### Processus du service d'instruction — procédure standard
| Jalon | Action |
|-------|--------|
| **J+10** | Date de diffusion du PV MIA validé. |
| **J+15** | 5 jours maximum pour les revues d'architecture, envoyées à l'architecte référent pour consolidation. |
| **J+16** | Consolidation des revues et renvoi aux architectes pour validation. |
| **J+17** | Retours des architectes. |
| **J+18** | Convocation au pré-CA. |
| **J+20** | Tenue du pré-CA. |
| **J+21** | Envoi du CR initial aux parties prenantes pour remarques et suggestions. |
| **J+23** | Au plus tard 3 jours après le pré-CA, diffusion du compte rendu du pré-CA validé. |
| **J+28** | Tenir le CA dans les 5 jours après la diffusion du CR du pré-CA (mail de convocation 2 jours avant la date retenue). |
| **J+29** | Envoi du CR initial aux parties prenantes pour remarques et suggestions. |
| **J+30** | Au plus tard 3 jours après, diffusion du compte rendu validé. |

### Le rétroplanning 🔵
Le **rétroplanning** est une composante du PV de MIA qui renseigne les dates clés de la procédure MIA jusqu'à la tenue des comités :
- **Mode sans instruction** : le rétroplanning renseigne la date de passage au pré-comité d'architecture.
- **Procédure d'architecture allégée** : il renseigne la date limite d'envoi de chaque revue d'architecture ; la date limite de consolidation par l'architecte référent (avec complétion du DUP et renvoi aux architectes) ; la date limite de retour des architectes sur le DUP à présenter en pré-validation ; la date de la séance de pré-validation.
- **Procédure standard** : en plus de ce qui précède, la date de tenue du comité d'architecture.

## 3.6 Les réunions et comités (fiches) 🟢🔵

### Réunion MIA — Modalités d'Instruction d'Architecture
- **Objectif :** définir les modalités d'instruction d'architecture pour un projet.
- Le demandeur envoie le DUP au bureau d'architecture.
- L'architecte en chef nomme l'architecte en charge de l'instruction de la MIA.
- **Parties prenantes :** à minima le chef de projet, le représentant du client et le bureau d'architecture ; optionnellement (invités) les acteurs pertinents.
- **Livrable :** compte rendu de MIA avec décision sur le mode d'instruction du projet et planning associé.

### Pré-validation — Pré-Comité d'Architecture
- **Objectif :** revue des pairs sur l'instruction d'architecture pour préconisations et contrôle → éclairer les « zones d'ombre » avant le passage en CA.
- **Présidée par** l'architecte en chef.
- Les pré-validations ont lieu sous convocation de l'architecte en chef.
- **Tous les projets** (avec ou sans instruction fonctionnelle) passent en pré-validation.
- L'architecte assigné est responsable de la présentation du projet en pré-validation et de la rédaction du compte rendu.
- L'inscription en pré-validation est réalisée par l'architecte délégué.
- **Livrable :** revue d'architecture et DUP à jour si besoin.

### CA — Comité d'Architecture
- **Objectif :** validation des orientations / choix d'architecture.
- **Présidé par** le SG du Ministère du Numérique et de la Digitalisation.
- Les CA ont lieu sous convocation (architecte en chef).
- L'architecte délégué est responsable de la présentation du projet en CA.
- Durant le CA, l'architecte délégué présente globalement le projet puis passe la main à chaque architecte pour présenter les avis d'architecture.
- L'inscription en CA est réalisée par l'architecte délégué.
- La présentation d'un projet dure en moyenne **45 minutes**.
- **Livrable :** PV de validation.

## 3.7 Les activités du bureau d'architecture 🔵
- Processus de décision sur les modalités d'instruction d'architecture des projets (MIA).
- Revues d'architecture fonctionnelle dans le cadre des projets.
- Pilotage des instructions d'architecture projet.
- Participe et donne son avis sur les projets au Comité d'Architecture (CA).
- Réalise des études d'architecture (trajectoires, cibles…).
- Supporte les projets sur consultation.
- **Outil de modélisation : ARCHI.**

## 3.8 Les livrables du processus 🔵

| Livrable | Format | Description |
|----------|--------|-------------|
| **DUP — Document Unique de Projet** | PowerPoint | Document unifié reprenant l'ensemble des éléments de l'instruction du projet. Mis à jour par les contributeurs lors de l'instruction. Le **CP est responsable du DUP**. L'architecte délégué est responsable de la consolidation des éléments de la revue d'architecture et des slides d'archi (au sein du DUP) + relecture globale pour contrôle de cohérence. Utilisé pour le passage en pré-validation. |
| **CR réunion MIA** | Word | Compte rendu de la réunion MIA, rédigé par l'architecte délégué en charge de l'instruction de la MIA. |
| **RA — Revue d'Architecture** | Excel | Document consolidant les avis de l'ensemble des architectes sur le respect des règles et principes pour le projet. Initialisé et consolidé par l'architecte délégué en charge de l'instruction. |
| **CR Pré-validation** | Modèle de mail | Rédigé par l'architecte en charge de l'instruction du projet. |
| **CR CA** | Word | Rédigé par l'architecte en charge de l'instruction du projet. |

## 3.9 Phase projet — le macro-processus 🟢
Étapes dans l'ordre (du lancement à la fin de projet) :
1. **Lancement** → **Faire une demande de revue de conformité** (Comité d'Architecture) — **J+0**.
2. **Déterminer le périmètre de la revue** (bureau d'architecture) — **J+1**.
3. **Effectuer une première revue** — **J+3** (entrée : checklists générale et de sécurité adaptées).
4. **Revue intermédiaire** — **J+8**.
5. **Validation du pré-rapport** (Comité d'Architecture) — **J+11** (livrable : pré-rapport).
6. **Notifier le client et le sectoriel pour prise en compte** — **J+11**.
7. **Prise en compte des recommandations** (sectoriels) — **J+16**.
8. **Revue finale** (bureau d'architecture) → livrable : **Rapport**.
9. **Valider rapport** (Comité d'Architecture) → **Go live** → **Fin de projet**.

## 3.10 La revue de conformité (phase projet) 🔵
**Objectifs :**
- Repérer les erreurs d'architecture le plus tôt possible pour réduire les coûts et les risques du projet.
- Communiquer au management l'état de préparation technique du projet.
- Identifier les écarts d'architecture significatifs et les communiquer aux éditeurs de produits et services.

**Membres :**
- **Comité d'architecture** — demande de la revue de conformité.
- **Bureau d'architecture** — exécution de la revue.
- **Chefs de projets** — participants à la revue.

**Livrables :**
- **Pré-rapport** — document produit par le bureau d'architecture après première analyse d'une demande ; présenté au comité d'architecture pour validation.
- **Rapport** — document final produit après prise en compte des recommandations du premier rapport.

> **Les checklists** sont constituées d'un ensemble de questions à se poser, servant à accélérer le traitement d'une demande. C'est un entrant important à la rédaction du pré-rapport et du rapport de conformité. On distingue les **checklists générales** et les **checklists de sécurité**.

## 3.11 Activités interactives
- **Simulation « Suivez la demande »** : l'apprenant incarne un chef de projet et fait avancer une demande étape par étape. À chaque embranchement, il choisit (ex. : « Le projet a-t-il un impact sécurité/interopérabilité fort ? » → oriente vers PAS, sinon PAA, sinon sans instruction). Score selon les bons choix et le respect des jalons.
- **Jeu de tri des jalons** : remettre dans l'ordre les étapes J+0 → J+30 (avant-projet) et J+0 → fin (projet).
- **Quiz « Qui fait quoi ? »** : associer chaque action au bon acteur (architecte référent, bureau, comité, sectoriel).
- **Quiz « Quel livrable, quel format ? »** : associer DUP→PowerPoint, RA→Excel, CR MIA→Word, etc.
- **Mini-cas :** « Une demande simple, sans impact sécurité ni interopérabilité. Quelle procédure ? » → **PAA**. « Un projet structurant touchant plusieurs domaines et la sécurité. » → **PAS**.

---

# MODULE 4 — Les principes d'architecture (les 28 règles d'or)

## 4.1 Objectifs du module 🟢🔵
- Comprendre ce qu'est un principe d'architecture.
- Citer les 7 catégories de principes.
- Connaître les 28 principes et leur logique.
- Maîtriser le processus de création et de retrait d'un principe.

## 4.2 Définition 🟢
Les principes sont un ensemble de **règles générales et recommandations**, conçues pour être résistantes et **rarement amendées**, regroupant un ensemble d'idées qui définissent et guident collectivement une organisation pour qu'elle remplisse sa mission. Selon l'organisation, les principes peuvent être définis sur différents domaines et à différents niveaux.

Ils définissent les lignes directrices fondamentales qui orientent la conception et l'évolution des systèmes d'information, et visent à garantir l'**efficacité, la cohérence et la durabilité** des solutions mises en place.

## 4.3 Les 7 catégories de principes 🟢
1. Principes favorisant la **simplicité d'utilisation**
2. Principes favorisant le **développement du Business (métier)**
3. Principes favorisant l'**intégration d'autres SI**
4. Principes favorisant les **performances**
5. Principes garants du **bon usage de l'information**
6. Principes favorisant la **robustesse applicative**
7. Principes favorisant l'**optimisation de la technologie**

## 4.4 Les 28 principes en détail 🔵

### Catégorie 1 — Simplicité d'utilisation
| # | Principe | Description |
|---|----------|-------------|
| 1 | **Intuitivité** | Les traitements du SI de l'ASIN doivent être présentés à l'aide d'une IHM dédiée, limitant les erreurs de saisie et favorisant la reconnaissance sémantique immédiate. *N.B. : applicable sur certaines catégories d'applications comme les formulaires de saisie avec réponses prédéfinies.* |
| 2 | **Exposition limitée** | La mise à disposition des informations du SI de l'ASIN dépend du rôle de l'utilisateur considéré. |

### Catégorie 2 — Développement du Business (métier)
| # | Principe | Description |
|---|----------|-------------|
| 3 | **Innovation** | Innover pour garder un avantage concurrentiel grâce à la différenciation et au gain de productivité. Aider à la réalisation d'avantages compétitifs et à l'amélioration de l'efficacité et de la productivité. |
| 4 | **Agilité** | Promouvoir l'agilité et l'adaptabilité de l'entreprise. Engager l'entreprise à s'adapter et à progresser dans un environnement technologique en constante évolution. |
| 5 | **Priorisation** | Prioriser la satisfaction des besoins business (métiers) sur toutes autres considérations. |

### Catégorie 3 — Intégration d'autres SI
| # | Principe | Description |
|---|----------|-------------|
| 6 | **Contrat de service** | Les informations provenant d'un SI interne ou externe sont soumises à des conditions de services clairement établies et stipulées par un contrat de service. |
| 7 | **Continuité de service** | Afin de gérer les cas d'indisponibilité temporaire court/moyen/long terme, le SI doit être doté d'un système respectant les niveaux de contrat de service et couvert par un plan de continuité de l'activité. |
| 8 | **Interfaçage** | Les échanges d'informations ne sont réalisés que par le biais d'interfaces, dans les règles de l'art de la DSI et définies par les designs patterns. |
| 9 | **Maîtrise des flux d'information** | Les échanges d'informations doivent être réalisés en temps réel et, à défaut, au fil de l'eau. À appliquer sur les applications futures internes ou externes et, dans la mesure du possible, sur les applications existantes. |

### Catégorie 4 — Performances
| # | Principe | Description |
|---|----------|-------------|
| 10 | **Disponibilité concurrentielle** | L'indisponibilité d'un service n'engendre pas l'indisponibilité des autres services. |
| 11 | **Réactivité des traitements interactifs** | Les traitements interactifs dans le SI doivent offrir un temps de réponse optimal à l'utilisateur final. |

### Catégorie 5 — Bon usage de l'information
| # | Principe | Description |
|---|----------|-------------|
| 12 | **Confidentialité** | Éviter tout accès indésirable aux informations, en limitant la disponibilité à ceux qui ont des droits et en protégeant les données lors des transferts et des enregistrements. Respecter les lois et obligations contractuelles pour protéger ses actifs. |
| 13 | **Intégrité** | Prévenir, détecter et réparer toute altération des données. La qualité des données est un enjeu majeur de la préservation et de l'amélioration de la valeur commerciale des actifs informationnels. |
| 14 | **Disponibilité** | Mettre à disposition l'information où et quand c'est nécessaire, quel que soit le canal, afin de maximiser sa valeur, tout en s'assurant que sa confidentialité est respectée. Le fonctionnement de l'ASIN ne doit pas être contraint par l'absence ou l'indisponibilité des informations. |
| 15 | **Cycle de vie de l'information** | Intégrer la dimension temporelle de l'information fondée sur les standards de la gestion des cycles de vie. L'information doit être gérée tout au long de son cycle de vie et supprimée selon des règles de sécurité, de légalité et d'efficacité. |

### Catégorie 6 — Robustesse applicative
| # | Principe | Description |
|---|----------|-------------|
| 16 | **Commonalité** | Mettre en œuvre de nouveaux services par l'assemblage de services, composants et ressources disponibles, plutôt que d'écrire du nouveau code. S'assurer que la nouvelle génération d'applications soit basée sur l'assemblage de composants et de services plutôt que sur la création de logiciels sur mesure. |
| 17 | **Réutilisation** | Maximiser la réutilisation des services et composants utiles au plus grand nombre de consommateurs. Optimiser la réutilisation de services et systèmes existants pour réduire l'investissement nécessaire à la mise en œuvre des nouveaux. |
| 18 | **Interopérabilité** | Maximiser l'interopérabilité en utilisant des standards et des normes pour exposer et exploiter les services. Permettre aux systèmes et services de communiquer et travailler ensemble pour une meilleure synergie et efficacité. |
| 19 | **Consignation exceptions/erreurs** | Tracer les erreurs et exceptions là où elles sont générées pour éviter l'« effet cascade » (chaîne d'interruptions successives produite par une erreur/exception). Les traitements du SI doivent consigner les erreurs et exceptions survenues lors de l'exploitation, en sauvegardant les données et le contexte pour rejeu. |
| 20 | **Traçabilité des informations** | Les différents services du SI impliquant une gestion de la persistance sont soumis au principe de traçabilité, qui exige l'identification des informations relatives à Qui / Quand / Quoi. |
| 21 | **Cycle de vie du système** | Planifier et gérer les services applicatifs tout au long de leur cycle de vie jusqu'au décommissionnement. |

### Catégorie 7 — Optimisation de la technologie
| # | Principe | Description |
|---|----------|-------------|
| 22 | **Planification de la capacité** | Utiliser le capacity planning pour optimiser la conception des architectures, la réalisation des projets et le dimensionnement des infrastructures, afin de s'assurer qu'il y a une marge de croissance suffisante et maîtrisée. |
| 23 | **Green IT** | Réduire la consommation d'énergie, la chaleur et l'empreinte carbone autant que possible pour l'ASIN. Réduire au maximum les impressions papier. Réduire le coût total de possession et contribuer à préserver l'environnement. *Ex. : politique d'achat d'équipements à faible consommation, principe du zéro-papier.* |
| 24 | **Alertes et Monitoring** | Déployer des outils de surveillance automatique couvrant les services d'application et les données autant que l'infrastructure. Permettre des mesures immédiates de résolution de pannes et d'incidents, à coût réduit et perturbation minimale, par une surveillance du système en temps réel. |
| 25 | **Rationalisation** | Diminuer la redondance et les doubles emplois pour réduire la complexité et favoriser une meilleure efficacité. |
| 26 | **Simplification** | Réduire la complexité et les coûts grâce à des économies d'échelle et une limitation des frais généraux. |
| 27 | **Standardisation** | Adopter et appliquer des normes et standards pour réaliser des économies d'échelle et réduire la complexité, tout en améliorant la flexibilité. |
| 28 | **Virtualisation** | Réduire la dépendance au matériel tout en développant la flexibilité, l'agilité et le partage des ressources par l'utilisation de la virtualisation. |

> **Note :** la vue micro du cadre mentionne aussi une catégorie « Principes liés à la prise de décision ». Les 28 principes ci-dessus constituent la liste initiale détaillée du document.

## 4.5 Création d'un principe d'architecture 🔵
Processus (acteurs : partie prenante, bureau d'architecture, comité d'architecture) :
1. **Identifier un nouveau principe** (partie prenante).
2. **Envoyer une demande d'analyse** du principe au bureau d'architecture (énoncé, déclaration, justification) — **J+0**.
3. **Analyser le principe et formaliser son implication** (bureau d'architecture) — **J+5**.
4. Point de décision → **Adoption** ou **Non-adoption**.
5. Si adoption → **Validation ou rejet** par le comité d'architecture — **J+10**.
6. **MAJ dans le référentiel** — **J+12**.
7. **Aviser le demandeur** (fin du processus).
   - Si non-adoption → aviser directement le demandeur.

## 4.6 Mise à jour / Retrait d'un principe 🔵
Même circuit que la création :
1. **Identifier une MAJ / un retrait** de principe (partie prenante).
2. **Envoyer une demande d'analyse de la MAJ** au bureau d'architecture — **J+0**.
3. **Analyser la MAJ et formaliser une analyse d'impact** — **J+5**.
4. Point de décision → **Adoption** ou **Non-adoption** de la MAJ/retrait.
5. Si adoption → **Validation ou rejet** par le comité d'architecture — **J+10**.
6. **MAJ dans le référentiel** — **J+12**.
7. **Aviser le demandeur**.

## 4.7 Activités interactives
- **Classement par familles :** glisser chacun des 28 principes (ou un sous-ensemble) dans la bonne catégorie.
- **Scénario de décision :** « Un projet veut écrire du code sur mesure alors qu'un composant existe déjà. Quel principe est en jeu ? » → *Commonalité / Réutilisation*.
- **Quiz par famille :** une question par catégorie (ex. Green IT, Confidentialité, Interopérabilité).
- **Reconstitution de processus :** remettre dans l'ordre les étapes de création d'un principe (J+0 → J+12).

---

# MODULE 5 — Standards technologiques et patterns d'architecture

## 5.1 Objectifs du module 🔵
- Comprendre la gestion des standards technologiques.
- Savoir ce qu'est un pattern et comment il se rédige.
- Connaître les processus de création/retrait d'un standard et de gestion d'un pattern.

## 5.2 Les standards technologiques 🔵
L'inventaire des standards technologiques est un exercice **piloté par le bureau d'architecture** et doit être **exhaustif**, pour donner au comité d'architecture tous les éléments permettant de décider ce qui sera retenu comme standard.

Une fois les standards définis, ils doivent être utilisés dans les processus projet pour guider et influer sur le choix des technologies/solutions. **Lorsqu'une technologie non répertoriée doit être implémentée, elle doit suivre une procédure de dérogation qui justifie son choix.**

La définition effective des standards devra être réalisée dans le cadre de l'opérationnalisation du cadre, notamment lors du chantier d'urbanisation du SI. Les tableaux ci-dessous illustrent le début du travail d'inventaire.

### Inventaire des frameworks de développement
| Outils | Version | Applications concernées | Standard ? O/N |
|--------|---------|--------------------------|----------------|
| Java SE | 6 | À préciser par le Bureau d'Architecture | Décision du comité d'architecture |
| Java Swing | — | À préciser | Décision du comité d'architecture |
| Java Struts | 1 | À préciser | Décision du comité d'architecture |
| Visual Basic | 6 | À préciser | Décision du comité d'architecture |
| Python | — | À préciser | Décision du comité d'architecture |
| Perl | 5.88 | À préciser | Décision du comité d'architecture |
| PHP | — | À préciser | Décision du comité d'architecture |
| Jcommon | — | À préciser | Décision du comité d'architecture |

### Inventaire des machines physiques et virtuelles
| Serveurs | Version | Nombre / instance | Utilisation | Obsolescence | Mises à jour (patch sécu…) | Standard O/N ? |
|----------|---------|-------------------|-------------|--------------|----------------------------|----------------|
| **Machines virtuelles** — Hyper-V | 28 MV | Linux CentOS v5.5 à 6.6 | +++ | Les OS sont-ils à jour ou obsolètes ? | Expliquer comment les MAJ sont gérées (fréquence, type) | Décision du comité |
| **Machines virtuelles** — 2012 R2 | 391 instances | Redhat 5.5 à 6.6 | À préciser | À préciser | À préciser | Décision du comité |
| **Machines physiques** | À préciser | À préciser | À préciser | À préciser | À préciser | Décision du comité |

### Inventaire des bases de données
| Éditeur BdD | Versions | Applis concernées | Standard O/N |
|-------------|----------|-------------------|--------------|
| **Oracle** | 12c + RAC, 11g, 10g | À préciser | Décision du comité |
| **Sybase** | ASE15, 12.5.4, 11.9.2, IQ 12.7 | À préciser | Décision du comité |
| **PostgreSQL** | 8.4.2, 9.2.6, 9.4 | À préciser | Décision du comité |
| **MS SQL Server** | 2012, 2008, 2005, 2000 | À préciser | Décision du comité |

### Interopérabilité
| Nom du système | Description | Protocole de communication | Format des données | Standards sécurité | Standard Y/N |
|----------------|-------------|----------------------------|--------------------|--------------------|--------------|
| **Plateforme Nationale d'Interopérabilité** | Infrastructure technique permettant l'échange de données entre participants via la fourniture et la consommation de services de données. Architecture distribuée, composée de composants centraux et de serveurs de sécurité. Les serveurs de sécurité permettent aux participants de fournir et/ou consommer des services à travers le bus d'échange de données. | HTTPS (SOAP / REST API) | XML / JSON | SSL/TLS | Décision du comité |
| Autres | À préciser par le Bureau d'Architecture | — | — | — | Décision du comité |

## 5.3 Création d'un standard 🔵
1. **Identifier un actif pertinent** pour l'ASIN (partie prenante).
2. **Envoyer une demande d'introduction** dans la liste des standards technologiques — **J+0**.
3. **Étudier l'opportunité d'introduction** d'un standard (bureau d'architecture) — **J+5**.
4. Point de décision → **Adoption** ou **Non-adoption** du standard.
5. Si adoption → **Validation ou rejet** par le comité — **J+10**.
6. **MAJ dans le référentiel** — **J+12**.
7. **Aviser le demandeur**.

## 5.4 MAJ / Retrait d'un standard 🔵
1. **Identifier un besoin de retrait** d'un standard (partie prenante).
2. **Envoyer une demande d'analyse du retrait** du standard — **J+0**.
3. **Étudier l'opportunité de retrait** (bureau d'architecture) — **J+5**.
4. Point de décision → **Adoption** ou **Non-adoption** du retrait.
5. Si adoption → **Validation ou rejet** par le comité — **J+10**.
6. **MAJ dans le référentiel** — **J+12**.
7. **Aviser le demandeur**.

## 5.5 Les patterns d'architecture 🔵
Un **pattern d'architecture** est une solution architecturale à un problème récurrent répondant à un sujet métier ou SI :
- Il doit être **suffisamment détaillé pour être directement implémentable** sans être sujet à des débats structurants.
- Il doit **décrire les différentes phases d'implémentation** avec leurs règles : Conception, Réalisation, Déploiement et Exploitation.

### Le template de pattern (structure à respecter)
1. **Titre du pattern**
2. **Problématique** — définir clairement à quelle problématique logique répond ce pattern (intégration, déploiement, développement, test, sécurité des données…).
3. **Scope**
   - *Audience* — indiquer les acteurs auxquels le pattern est destiné.
   - *Usages et enjeux* — préciser à quoi sert le pattern et dans quels cas le consulter (cas d'usage).
4. **Description**
   - *Règles* — lister les règles et/ou principes à respecter par rapport aux solutions de la problématique.
   - *Prérequis* — lister les prérequis (techniques, technologiques, fonctionnels…) liés au pattern.
   - *Exigences* — lister les exigences liées au pattern.
   - *Description architecturale du pattern* — décrire une vue processus/applicative de l'architecture de la solution.
5. **Vue(s) d'architecture pertinente(s)**
6. **Liens vers les patterns associés** — liens utiles vers sites, MOOC, vidéos, SharePoint…

### Exemples de patterns à rédiger
- **Pattern développement** : front, back, natif, hybride.
- **Pattern de sécurité** : authentification des utilisateurs, authentification des ressources exposées par le back-end, ressource inter-SI, ressource cloud.
- **Pattern de déploiement** : Mobile Device Management (MDM), DevOps.

## 5.6 Gestion d'un pattern d'architecture 🔵
Processus (acteurs : Sectoriel + ASIN ; Bureau d'Architecture ; Bureau d'Architecture + Expert domaine ; Comité d'Architecture) :
1. **Identifier un pattern à formaliser** (sectoriel + ASIN).
2. **Envoyer une demande de conception** d'un pattern au bureau d'architecture — **J+0**.
3. **Dispatcher le pattern à l'équipe concernée** (bureau) — **J+2**.
4. **Concevoir le pattern** (bureau + expert domaine) — **J+7**.
5. **Envoyer le pattern au bureau pour revue et pré-validation** — **J+7**.
6. **Pré-valider le pattern** (bureau) — **J+9**.
7. **Présenter au CA pour valider le pattern** — puis **Valider le pattern** (comité) — **J+14**.
8. **Publier dans le référentiel ARCHI** — **J+16**.
9. **Mettre dans le relevé de décisions** — **J+16**.
10. **Recevoir une notification de publication du pattern** (sectoriel + ASIN) — **J+16** (fin du processus).

## 5.7 Activités interactives
- **Atelier pattern :** remplir un template de pattern simplifié pour un cas donné (ex. : authentification des utilisateurs).
- **Quiz dérogation :** « Mon projet utilise une techno hors standard. Que dois-je faire ? » → demande de dérogation justifiée.
- **Tri des inventaires :** classer des technologies dans la bonne famille (framework, BdD, machine, interopérabilité).
- **Reconstitution de processus :** remettre dans l'ordre les étapes de gestion d'un pattern (J+0 → J+16).

---

# MODULE 6 — Le catalogue de services de l'ASIN

## 6.1 Objectifs du module 🟢🔵
- Distinguer les trois niveaux du catalogue (initial, intermédiaire, cible).
- Identifier le bon service selon un besoin.
- Connaître la description et les activités de chaque service intermédiaire.

## 6.2 Le catalogue de services initial 🟢
Liste des services que le CASE (centre d'architecture / services de l'ASIN) propose aujourd'hui, répartie en trois catégories :

| Conseil | Architecture | Exploitation |
|---------|--------------|--------------|
| Stratégie numérique | Études d'opportunité / faisabilité | Run proactif |
| Innovation | Architecture et gouvernance | Harmonisation |
| Transformation | Validation de livrables | Observabilité |
| | Suivi et contrôle | |

## 6.3 Le catalogue de services intermédiaire 🟢
Liste des services d'architecture que le CASE devra mettre en œuvre pour répondre aux attentes des sectoriels et permettre une bonne opérationnalisation du cadre. **Huit (8) services prioritaires** à mettre en place dans un premier temps, répartis en deux catégories :

**Conseil**
- Cadrage d'une demande d'architecture
- Contribution au plan stratégique

**Architecture et Exploitation**
- Définition de l'architecture cible
- Instruction d'une architecture
- Modélisation
- Formalisation d'une roadmap de la cible
- Identification des macro-scénarios d'architecture
- Contrôle de la conformité et assurance qualité

## 6.4 Description détaillée des services intermédiaires 🔵

### Cadrage d'une demande d'architecture
- **Description :** analyse d'une demande visant à clarifier l'objectif de l'étude d'architecture, le périmètre à instruire, les charges et le planning associés.
- **Activités :** définir les enjeux, parties prenantes et objectifs de l'étude ; décrire le périmètre et les problématiques d'architecture ; identifier les premières préoccupations majeures des parties prenantes ; estimer la charge, les priorités et risques de l'étude.
- **Justification :** activité réalisée à date et appelée « Note d'orientation et analyse synthétique ».

### Définition de l'architecture cible
- **Description :** définition et maintien à jour des cibles, feuilles de route et indicateurs d'architecture de chaque domaine, dans sa dimension globale. Objectif : définir l'architecture de référence et les exigences à couvrir par tous les projets d'implémentation qui contribuent à la cible.
- **Activités :** identifier les contraintes, principes, règles, standards, patterns à respecter ; identifier les axes et indicateurs de convergence ; formaliser la définition de la cible en termes d'architecture et de solution pour différentes facettes.
- **Justification :** activité phare et indispensable d'un bureau d'architecture.

### Formalisation de la roadmap de la cible
- **Description :** identifier les sujets d'architecture stratégique à mettre en œuvre l'année suivante afin de produire la roadmap d'architecture.
- **Activités :** analyse d'écart entre l'existant du SI et la cible ; identifier des architectures de transition ; décrire des chantiers de transformation pour les différents secteurs ; formaliser la roadmap sous forme de macro-initiatives ; vérifier la cohérence avec le plan stratégique ; valider la roadmap avec les parties prenantes.
- **Justification :** activité phare et indispensable d'un bureau d'architecture.

### Contribution au plan stratégique
- **Description :** contribution des architectes d'entreprise à la constitution et à la valorisation du plan stratégique.
- **Activités :** orienter les investissements en alignement avec la vision du gouvernement et l'écosystème ; prioriser les projets de migration via une évaluation coûts/avantages et une validation des risques ; produire les roadmaps macro du domaine.
- **Justification :** l'ASIN est sollicité pour des travaux de contribution à des documents stratégiques tels que les Schémas Directeurs des sectoriels.

### Macro-scénarios d'architecture
- **Description :** quand le projet métier ou le SI le nécessite, réaliser une première instruction de l'architecture globale pour cadrer l'instruction de l'architecture solution générale et préconiser un macro-scénario adapté.
- **Activités :** consolider le périmètre ; consolider l'analyse des acteurs concernés ; formaliser les macro-exigences et contraintes ; réaliser une 1re vision d'architecture globale (métier, applicative, données, technique) ; instruire les macro-scénarios identifiés ; analyser les freins et risques ; effectuer un macro-chiffrage des scénarios ; estimer la planification, la charge, les priorités et risques des études à réaliser.
- **Justification :** activité phare et indispensable d'un bureau d'architecture.

### Revue de conformité
- **Description :** contrôler la cohérence et la conformité d'une solution mise en œuvre. Effectuée soit a posteriori (fonctionnement nominal), soit a priori (fonctionnement ad hoc à partir d'une demande d'architecture). Fait l'objet d'un cadrage préalable.
- **Activités :** vérifier le respect de l'architecture cible et solution (si définie) ; suivre les risques d'architecture et les dérogations ; vérifier le respect des principes/règles/patterns/standards ; établir des recommandations.
- **Justification :** activité phare et indispensable d'un bureau d'architecture — il existe des revues de conformité, mais surtout sur le volet sécurité.

### Modélisation
- **Description :** cartographier des vues d'architecture dans le référentiel. Gestion des référentiels / formation au bon usage / capitalisation des bonnes pratiques.
- **Activités :** utiliser un outil de modélisation disposant d'un métamodèle générique pour la modélisation d'étude stratégique (roadmap, cible…) ; modéliser les différentes vues d'architecture ; fournir un support à la modélisation des vues.
- **Justification :** activité phare et indispensable d'un bureau d'architecture — demandée dans les TDR de la mission.

> Le 8e service intermédiaire est **l'instruction d'une architecture** (cf. le processus d'instruction détaillé au Module 3).

## 6.5 Le catalogue de services cible (16 services) 🔵
Au-delà des 8 services intermédiaires, l'ASIN devra disposer à terme de **seize (16) services**, organisés en deux grands ensembles :

**Architecture d'Entreprise Stratégique** : Vision globale · Cible par domaine · Roadmap de la transformation · Gouvernance et support.
**Architecture d'Entreprise Solution** : Étude amont · Conception d'ensemble · Accompagnement et contribution au projet · Capitalisation.
*(reliés par la « Revue du portefeuille de projets »)*

**Les 16 activités du processus d'architecture d'entreprise :**
1. Réaliser le cadrage d'une demande d'architecture
2. Réaliser une étude stratégique
3. Contribuer au plan stratégique
4. Identifier les macro-scénarios d'architecture
5. Définir une cible d'architecture
6. Auditer l'état du domaine
7. Formaliser la roadmap de la cible
8. Assurer la cohérence architecture domaine
9. Instruire l'architecture
10. Rédiger une note de synthèse
11. Qualifier les projets
12. Piloter les activités d'architecture
13. Contrôler la conformité
14. Accompagner les métiers
15. Modéliser
16. Capitaliser sur le projet

> Toutes ces activités sont déclenchées par une **Demande** émanant du **Comité d'Architecture**.

## 6.6 Activités interactives
- **« Quel service appeler ? »** : on décrit un besoin et l'apprenant choisit le bon service. Exemples :
  - « Je dois cartographier mes applications. » → **Modélisation**.
  - « Je veux vérifier qu'une solution livrée respecte les règles. » → **Revue de conformité**.
  - « Je dois clarifier l'objectif et le périmètre d'une demande. » → **Cadrage d'une demande d'architecture**.
- **Tri des 3 niveaux :** classer des services dans initial / intermédiaire / cible.
- **Quiz :** retrouver le nombre de services intermédiaires (8) et cibles (16).

---

# MODULE 7 — L'outillage : le référentiel d'architecture (ARCHI)

## 7.1 Objectifs du module 🟢🔵
- Comprendre pourquoi outiller l'architecture.
- Situer les niveaux de maturité.
- Connaître le modèle de modélisation choisi (TOGAF + ArchiMate) et le métamodèle.
- Comprendre l'organisation du référentiel par « univers projet ».

## 7.2 Pourquoi un référentiel outillé ? 🟢
Dans un projet d'architecture impliquant un référentiel de vues, il est essentiel de définir le **niveau de maturité visé**. Le BEGEAF, en tant que cadre outillé, **impose un référentiel partagé et collaboratif**.

**Il y a toujours une architecture… mais avec des niveaux de formalisation différents :**
1. **Non documentée** — dépendante des personnes (y compris des fournisseurs).
2. **Documentée informellement** — mémorisée, mais difficile à lire.
3. **Modélisée** — conforme à un modèle, avec le bon niveau de détail.
4. **Outillée** — partagée dans un référentiel : réutilisable, permettant l'analyse d'impact. ← **niveau visé**

## 7.3 Structure vs formalisation 🔵
Un système peut être bien structuré et insuffisamment formalisé… et inversement.
- **Structure du système** : organisation fondamentale d'un système, mise en œuvre par ses composants, par les relations qu'ils ont entre eux et avec l'environnement, et par les principes qui régissent sa conception et son évolution.
- **Formalisation du système** : la description formalisée d'un système dans son ensemble ; ou, au niveau d'un composant, sa description détaillée permettant sa mise en œuvre.

> **Objectif BEGEAF :** fournir à l'ASIN une architecture **bien structurée ET bien formalisée** dans un référentiel partagé.

## 7.4 Le métamodèle de modélisation 🔵
Le référentiel de vues est conçu sur la base d'un métamodèle partant des **acteurs concernés**, de leurs **préoccupations** et de leurs **points de vue**. Éléments du métamodèle :
- **Acteur concerné** → a des **Préoccupations**.
- **Point de vue** (issu d'une **Bibliothèque de points de vue**) → cadre la **Vue**.
- **Architecture** (architecture réelle : Environnement, Système, Mission) ↔ **Description architecturale** (Modèle, Vue, Justification, Agrégation).
- Notation : **UML (Unified Modeling Language)**.

Distinction clé :
- **Architecture réelle** vs **Description de l'architecture**.

## 7.5 Le modèle choisi : TOGAF + ArchiMate 🔵
Il existe une variété de modèles de référence pour organiser un référentiel de vues. Le cadre propose le **modèle TOGAF en 4 domaines d'architecture** avec le langage de modélisation **ArchiMate**.

Comparaison des modèles présentés :

| Modèle TOGAF | Modèle ArchiMate | Modèle d'urbanisation (France) |
|--------------|------------------|-------------------------------|
| Business Engineering | Business | Métier |
| Information System (applications + data) | Fonctionnel et Applicatif | Fonctionnel |
| Information Technology | Technology (Data, Behavior, Structure) | Applicatif et donnée ; Technique |

> **Au-delà des types d'architecture, c'est leur utilisation qui est importante** (contenu et interrelation des éléments d'architecture).

## 7.6 Représentation statique et dynamique 🔵
Le langage ArchiMate offre une large gamme de composants avec des possibilités de modélisation statique et dynamique :
- **Statique** — objets, regroupements, composants, associations → décrit la **structure** du SI.
- **Dynamique** — séquencement, relations, échanges, flux, appels, chaînes de liaison → décrit le **comportement** du SI.

## 7.7 Les domaines d'architecture à couvrir 🔵
La différence entre un outil référentiel de type ARCHI et un outil de modélisation classique (PowerPoint, Visio) : le référentiel **montre les liens entre les différents composants**, facilitant les **analyses d'impact** lors des projets.

Domaines liés :
- **Métier** — processus, fonctions, organisations…
- **Applications et données** — application, donnée (approches *Data-Driven* et *Application-Driven*).
- **Technique** — matériel, composants, déploiement…

## 7.8 Organisation du référentiel — illustration sur ARCHI 🟢
Chaque ministère et agence aura son « **univers projet** » dans le référentiel, l'ASIN gérant les **systèmes transverses**. Exemple d'arborescence (« AEG Bénin ») :
- Agence Bénin Tourisme
- Agence des Systèmes d'Information et du Numérique (ASIN) — Projets transverses
- Agence Nationale des Transports Terrestres (ANATT)
- Ministère de l'Économie et des Finances (MEF)
- Ministère de l'Intérieur et de la Sécurité Publique (MISP)
- Ministère de la Santé (MS)
- Ministère des Affaires Étrangères (MAE)
- Ministère du Cadre de Vie et des Transports (MCVT)
- Ministère du Travail et de la Fonction Publique (MTFP)

## 7.9 Activités interactives
- **Échelle de maturité interactive :** placer son organisation sur les 4 niveaux (non documentée → outillée).
- **Démonstration d'analyse d'impact :** un schéma où l'on « casse » un composant et l'apprenant voit les éléments liés affectés.
- **Quiz :** statique vs dynamique ; correspondances TOGAF / ArchiMate / urbanisation ; rôle d'ARCHI vs PowerPoint.
- **Glisser-déposer :** placer les ministères/agences dans l'arborescence « AEG Bénin ».

---

# MODULE 8 — Gouvernance du référentiel : les 4 scénarios de gestion

## 8.1 Objectifs du module 🟢
- Comparer les 4 scénarios de gestion du référentiel de vues.
- Comprendre les avantages, inconvénients et coûts.
- Identifier et justifier le scénario recommandé.

## 8.2 Les 4 scénarios 🟢

### Scénario 1 — Gestion centralisée
L'ASIN gère le référentiel. Processus : le sectoriel identifie une MAJ → envoie une demande de modification → l'ASIN réceptionne et accuse réception → prend en charge la modification → demande la validation → publie la mise à jour.

### Scénario 2 — Gestion décentralisée
Chaque sectoriel gère son référentiel. Processus : le sectoriel identifie une MAJ → met à jour la vue sur ARCHI → publie la modification → envoie une fiche de notification → l'ASIN vérifie la modification → approuve la mise à jour.

### Scénario 3 — Gestion hybride *(recommandé)*
Combinaison des deux précédents :
- **Centraliser** la gestion du référentiel pour les structures qui n'ont pas la capacité de gérer elles-mêmes leur référentiel.
- **Décentraliser** la gestion pour celles qui ont une certaine maturité pour gérer efficacement leur propre référentiel.

### Scénario 4 — Gestion outsourcée
Confier la gestion du référentiel à un **cabinet spécialisé** en architecture d'entreprise, qui gère le référentiel au niveau gouvernemental. Processus identique au scénario centralisé, mais opéré par le cabinet externe.

## 8.3 Avantages et inconvénients 🟢

| Scénario | Avantages | Inconvénients |
|----------|-----------|---------------|
| **1 — Centralisé** | Beaucoup moins coûteux (moins de personnes à former à l'échelle gouvernementale) ; minimise les risques d'erreurs et de conflits de vues ; plus simple en administration de l'outil ; consolide le rôle de l'ASIN comme structure centrale de l'AE au Bénin. | Dépendance des sectoriels envers l'ASIN ; risque de surcharge de demandes de modification au niveau de l'ASIN ; limitation des compétences en modélisation AE au niveau gouvernemental. |
| **2 — Décentralisé** | Responsabilise chaque partie prenante sur la maîtrise de son SI ; augmente le niveau global de maturité en AE ; crée un intérêt grandissant pour l'AE dans tout le gouvernement. | Coût plus élevé (**160 000 000 FCFA** en ne considérant que les ministères et la seule partie formation certifiante) ; favorise le risque d'erreurs sur les vues. |
| **3 — Hybride** *(recommandé)* | Tire profit des avantages des deux premiers scénarios ; en termes de coûts, bien en dessous du scénario 2. | Problèmes relationnels à envisager quant aux intérêts des différentes parties prenantes. |
| **4 — Outsourcing** | Désengorgement du bureau d'architecture ; concentration sur les activités d'architecture projet ; pas besoin de formations à l'échelle gouvernementale ; mise en place et opérationnalisation du référentiel automatique (sans délai de prise en main et de formation). | Dépendance vis-à-vis du prestataire ; coûts supplémentaires à prévoir (forfait mensuel). |

## 8.4 Le scénario recommandé 🟢
Le cadre recommande le **Scénario 3 — Gestion hybride** : il combine les forces du centralisé et du décentralisé, pour un coût maîtrisé, bien inférieur au scénario décentralisé.

## 8.5 Activités interactives
- **Comparateur interactif :** l'apprenant coche des critères prioritaires (coût, autonomie, maîtrise du risque, rapidité) → le LMS met en avant le scénario le plus cohérent.
- **Quiz chiffres clés :** « Quel est le coût estimé du scénario décentralisé ? » → 160 000 000 FCFA ; « Quel scénario est recommandé ? » → Hybride.
- **Débat guidé / sondage :** « Quel scénario pour VOTRE structure, selon sa maturité ? » avec justification écrite.
- **Tableau à compléter :** retrouver un avantage et un inconvénient par scénario.

---

# MODULE 9 — Évaluation finale et appropriation

## 9.1 Objectifs 🟢🔵
- Valider les acquis des 8 modules.
- Mettre en situation sur un cas complet.
- Formaliser un engagement d'appropriation.

## 9.2 Examen final
- **20 à 25 questions** mêlant QCM, vrai/faux, association et mini-cas, couvrant tous les modules.
- **Seuil de réussite suggéré : 70 %.**
- Feedback automatique par question (bonne réponse + rappel du module concerné).

## 9.3 Cas de synthèse (mise en situation complète)
Énoncé type : *« Le Ministère de la Santé souhaite déployer une nouvelle plateforme d'échange de données patients avec plusieurs autres systèmes. »* L'apprenant doit dérouler :
1. La **phase avant-projet** : initier, transmettre à l'ASIN, réunion MIA.
2. Le **choix de la procédure** (impact interopérabilité + sécurité fort → PAS).
3. Les **acteurs** mobilisés et les **comités** (pré-CA, CA).
4. Les **principes** concernés (Interopérabilité, Confidentialité, Contrat de service, Continuité de service…).
5. Le **service ASIN** sollicité (instruction d'architecture, revue de conformité).
6. Les **livrables** attendus (DUP, RA, CR MIA, CR CA).
7. Le **scénario de gestion** du référentiel adapté à la maturité du MS.
Correction type fournie.

## 9.4 Auto-évaluation d'appropriation
- « Comment vais-je appliquer BEGEAF dans mon travail dès demain ? » (engagement personnel écrit).
- Auto-positionnement final vs positionnement initial du Module 0 (mesure de progression perçue).

## 9.5 Certification
- Génération d'une **attestation / badge** par le LMS à la réussite de l'examen final.

---

# ANNEXES

## Annexe A — Glossaire complet
*(Voir tableau 0.4 : MAJ, MIA, PAA, PAS, RA, SG, SI, TOGAF, AE, API, ASIN, BEGEAF, CA, CP, CR, DUP.)*

## Annexe B — Les chiffres clés du cadre
- **6** composantes · **28** principes · **3** chantiers majeurs · **4** scénarios de gestion du référentiel · **11** processus définis.
- **8** services intermédiaires · **16** services cibles.
- Coût du scénario décentralisé : **160 000 000 FCFA** (ministères, formation certifiante seule).
- Durée moyenne d'une présentation projet en CA : **45 minutes**.
- Délai d'accusé de réception d'une demande : **24 h** (J+1).

## Annexe C — Récapitulatif des processus et de leurs jalons
| Processus | Jalons clés |
|-----------|-------------|
| Gestion de la demande — avant-projet | J+0 réception · J+1 AR · J+3 convocation · J+5 MIA · J+7 choix procédure · J+10 PV MIA · J+15-17 revues · J+18-20 pré-CA · J+23 CR pré-CA · J+28-30 CA |
| Gestion de la demande — projet | J+0 demande de revue · J+1 périmètre · J+3 1re revue · J+8 revue intermédiaire · J+11 validation pré-rapport / notification · J+16 prise en compte · revue finale → Go live |
| Création / MAJ-retrait d'un principe | J+0 demande · J+5 analyse · J+10 validation · J+12 MAJ référentiel |
| Création / MAJ-retrait d'un standard | J+0 demande · J+5 étude · J+10 validation · J+12 MAJ référentiel |
| Gestion d'un pattern | J+0 demande · J+2 dispatch · J+7 conception · J+9 pré-validation · J+14 validation CA · J+16 publication |
| Revue qualité (assurance qualité) | J+0 demande · J+2 périmètre · J+5 contextualisation checklists · J+10 revue · J+15 rapport · J+20 validation |

## Annexe D — Le processus simplifié de revue qualité (assurance qualité projet) 🔵
Basé sur les recommandations de TOGAF. Acteurs : Architecte en chef, Bureau d'architecture, Comité d'architecture.
1. **Demander une revue qualité de l'architecture** (architecte en chef) — **J+0**.
2. **Déterminer le périmètre de la revue** (bureau) — **J+2**.
3. **Contextualiser les checklists de revue qualité** — **J+5**.
4. **Faire la revue qualité** — **J+10**.
5. **Rédiger un rapport de revue qualité** — **J+15**.
6. **Validation ou rejet** (comité) — **J+20** ; le comité reçoit une notification (en guise d'information).

**Rôles et responsabilités dans la revue qualité :**
| Acteur | Responsabilités |
|--------|-----------------|
| Comité d'architecture | Garantit que les architectures sont cohérentes et prennent en charge les besoins globaux de la structure et du projet. |
| Chef de projet | Responsable du projet. |
| Architecte d'entreprise en chef | Veille à la cohérence métier et technique et à la viabilité long terme ; gère l'ensemble du processus de revue ; lance les demandes de travaux de revue de conformité. |
| Architectes | Assistent l'architecte d'entreprise en chef pour les besoins techniques lors des revues. |
| Client (DSI sectoriel, etc.) | Veille à ce que les besoins métiers soient clairement exprimés et compris. |
| Expert métier | Veille à ce que les processus visant à satisfaire les besoins de l'entreprise soient justifiés et compris. |

## Annexe E — Conseils d'intégration LMS
- Chaque titre `#`/`##` peut devenir une **leçon** ou une **section** dans le LMS.
- Les blocs « Activités interactives » indiquent où placer **quiz, glisser-déposer, simulations**.
- Les pastilles 🟢/🔵 permettent de créer **deux parcours** (Essentiel / Avancé) à partir du même contenu.
- Les tableaux de jalons et de principes se prêtent bien aux **flashcards** et aux **exercices de remise en ordre**.

---

*Contenu pédagogique dérivé intégralement du document « Vision du cadre d'Architecture — BEGEAF » (Deloitte Bénin & ACMT pour l'ASIN, janvier 2025). Document de travail destiné à l'intégration dans un LMS.*
