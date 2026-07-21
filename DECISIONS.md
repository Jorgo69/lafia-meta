# Journal des decisions

Chaque decision d'architecture importante prise sur ce projet, avec le raisonnement.
Format : date, decision, raison, alternatives ecartees.

---

## Modele d'entree (a copier)

### [AAAA-MM-JJ] Titre court de la decision
**Decision :** ce qui a ete choisi.
**Raison :** pourquoi.
**Alternatives ecartees :** ce qui a ete considere puis rejete, et pourquoi.
**Impact :** ce que ca change pour la suite.

---

## Decisions

### [2026-05-13] Stack technique : Laravel 12 + NativePHP + SQLite
**Decision :** Laravel 12.58 (PHP 8.3.6), NativePHP 1.3, Halite 5.1 (chiffrement), SQLite pour la DB locale.
**Raison :** App self-contained sur l'appareil, offline-first, public beninois. SQLite est embarquable et ne necessite aucun serveur.
**Alternatives ecartees :** MySQL/PostgreSQL (necessite un serveur), React Native (pas de PHP), Flutter (autre ecosysteme).
**Impact :** Toute la DB est locale. La synchro eventuelle sera un module separe.

### [2026-05-13] Architecture CQRS + Modulaire
**Decision :** Separation Commands/Queries, DTOs immutables, Services metier. Zero logique dans Controllers/Models.
**Raison :** Maintenabilite, testabilite, separation des responsabilites claire.
**Alternatives ecartees :** MVC classique Laravel (trop couple pour un projet de cette ambition).
**Impact :** Chaque module (Emergency, Health, Identity...) est autonome avec sa propre structure CQRS.

### [2026-05-13] Zero-Knowledge / Vault
**Decision :** Les donnees sensibles sont chiffrees cote client. Le backend stocke du chiffre qu'il ne peut pas lire.
**Raison :** Protection des donnees de sante et d'identite. Conformite avec les principes de privacy-by-design.
**Alternatives ecartees :** Chiffrement cote serveur (le serveur a acces aux donnees en clair).
**Impact :** Le module Vault gere les cles. NativePHP gere le chiffrement/dechiffrement.

### [2026-05-13] Pas d'ENUMS SQL
**Decision :** Utiliser string/int en DB + Enums PHP 8.3 + casting Laravel.
**Raison :** DB agnostique. Les ENUMS SQL sont problematiques en migration et non portables.
**Alternatives ecartees :** ENUM SQL natif (non portable, migrations penibles).
**Impact :** Chaque Enum PHP a un cast associe dans le Model.

### [2026-05-13] Chiffrement libsodium natif (pas Halite)
**Decision :** EncryptionService utilise directement les fonctions sodium_crypto_box_* de PHP 8.3, independamment de APP_KEY Laravel.
**Raison :** Zero dependance sur la config Laravel pour le chiffrement. Les cles sont generees et stockees par utilisateur dans storage/app/vault/keys/.
**Alternatives ecartees :** Halite (installe mais non utilise directement — on utilise libsodium natif pour plus de controle), Laravel Crypt (lie a APP_KEY).
**Impact :** Changement d'APP_KEY ou reinstallation de l'app ne casse pas les donnees chiffrees. Les cles privees restent sur l'appareil.

### [2026-05-14] Regle UX universelle : "L'app s'adapte, jamais l'inverse"
**Decision :** Toute fonctionnalite doit : (1) detecter automatiquement ce qu'elle peut (SIM, operateur, position), (2) proposer la valeur detectee par defaut, (3) laisser l'utilisateur confirmer, modifier ou ignorer, (4) offrir tous les chemins possibles (guide, liste, favoris). Double SIM = les deux operateurs actifs. Ne jamais bloquer l'utilisateur.
**Raison :** Public beninois tres varie (analphabetes, habitues, power users). L'instinct prime sur la reflexion. Pas de friction inutile.
**Alternatives ecartees :** Choix force au premier lancement (bloque, frustre, exclut).
**Impact :** S'applique a TOUTE l'app : USSD, SOS, Vault, Identity, pharmacies, factures. C'est la regle zero du design.

### [2026-05-14] Lafia = app du quotidien, pas seulement app de secours
**Decision :** L'app integre des services quotidiens (Guide USSD, paiement factures SBEE/SONEB, pharmacies de garde) en plus du SOS/Vault/Identity. L'urgence est une fonctionnalite parmi d'autres.
**Raison :** Personne n'ouvre une app de secours "pour le plaisir". Le hook quotidien (USSD, factures) cree l'habitude. Le jour de l'urgence, le reflexe est deja la.
**Alternatives ecartees :** App purement secours (pas d'usage quotidien, faible retention, oubliee dans un tiroir).
**Impact :** Nouveaux modules a creer : USSD Guide, Factures, Pharmacies. Architecture modulaire deja prevue pour ca.

### [2026-05-14] Support obligatoire des 3 operateurs (MTN, Celtiis, Moov)
**Decision :** Les 3 operateurs sont supportes des le depart, avec detection automatique de la SIM et support double SIM.
**Raison :** Parts de marche 2025 : MTN 40.9%, Celtiis 35.6%, Moov 23.5%. Ignorer Celtiis serait une erreur vu sa croissance explosive (+19% en 1 an).
**Alternatives ecartees :** Commencer par MTN seul (exclut 60% du marche).
**Impact :** Le module USSD et Emergency doivent couvrir les codes des 3 operateurs.

### [2026-05-15] Architecture communautaire : donnees vivantes sans admin
**Decision :** Les donnees de Lafia sont maintenues par un systeme communautaire auto-modere, inspire de Wikipedia. Pas d'admin unique. Trois sources alimentent les donnees : bots/IA (scraping sites officiels), contributeurs (propositions via app ou GitHub), utilisateurs lambda (signalements). La validation se fait par consensus communautaire, pas par un humain seul.
**Raison :** Un admin unique = point de defaillance unique. L'app doit survivre a son createur. Le public beninois est la meilleure source de donnees terrain (pharmacies, numeros qui marchent ou pas).
**Alternatives ecartees :** Admin unique qui valide tout (non scalable, non resilient), full automatique sans humain (risque de fausses donnees).
**Impact :** Necessite un backend API leger + systeme de score de confiance + file d'attente offline.

### [2026-05-15] Score de confiance silencieux (Trust Score)
**Decision :** Chaque contributeur a un score de confiance invisible. Le score monte quand ses signalements sont confirmes par d'autres, baisse quand ils sont contredits. Les signalements sont ponderes par le score. 3 signalements concordants d'utilisateurs fiables = auto-approuve.
**Raison :** Permet l'auto-moderation sans admin. Pas de punition visible (pas de ban, le poids diminue silencieusement). Pas de gamification (pas de badges visibles). Le menteur n'est pas bloque, il devient juste moins ecoute.
**Alternatives ecartees :** Systeme de votes visible (manipulation), moderation manuelle (non scalable), accepter tout sans filtre (donnees corrompues).
**Impact :** Table contributors avec trust_score, table reports avec poids calcule. Algorithme de consensus a implementer.

### [2026-05-15] Offline-first pour les signalements
**Decision :** Les signalements sont stockes localement meme sans connexion. Envoi silencieux en arriere-plan quand la connexion revient (meme app fermee). Notification discrete a la reouverture de l'app. Les signalements sont horodates au moment du constat, pas au moment de l'envoi.
**Raison :** Realite du reseau beninois — la connexion est intermittente. Un utilisateur qui passe devant une pharmacie fermee ne doit pas etre bloque par l'absence de reseau.
**Alternatives ecartees :** Signalement uniquement en ligne (exclut la majorite des situations terrain).
**Impact :** File d'attente locale en SQLite (pending_reports), background sync via NativePHP, timestamps de constat vs timestamps d'envoi.

### [2026-05-15] Donnees temporelles (signalements dates)
**Decision :** Un signalement n'est pas un booleen ("ouvert/ferme") mais un fait date ("ferme a 15h mardi"). L'app affiche le contexte temporel et peut detecter des patterns (cette pharmacie ferme souvent le mardi apres-midi). Les signalements passes restent en historique, pas supprimes.
**Raison :** Permet aux futurs utilisateurs de voir l'historique. Permet a l'app d'apprendre les habitudes locales et de prevenir. Permet de gerer les contradictions ("ferme a 15h" puis "ouvert a 17h" = a reouvert).
**Alternatives ecartees :** Statut binaire sans historique (perd toute l'intelligence temporelle).
**Impact :** Les signalements incluent observed_at (quand l'utilisateur a constate), reported_at (quand c'est envoye), et expires_at (quand le signalement n'est plus pertinent).

### [2026-05-15] Open Source AGPL-3.0
**Decision :** Tout le code (app mobile, API backend, dashboard) est publie en open source sous licence AGPL-3.0. Les contributions sont les bienvenues.
**Raison :** La valeur de Lafia est dans les donnees et la communaute, pas dans le code. L'AGPL oblige quiconque modifie et redistribue a partager ses modifications. L'open source augmente la confiance (le Zero-Knowledge est verifiable), l'adoption, et le nombre de contributeurs. Un fork sans la communaute n'a aucune valeur.
**Alternatives ecartees :** Code ferme (moins de confiance, moins de contributeurs, moins d'adoption), MIT (permet de fermer un fork sans partager les modifs).
**Impact :** Repo GitHub public. CONTRIBUTING.md a ecrire. Les donnees sensibles (cles, tokens) restent hors du repo (.env).

### [2026-05-15] Hash chain blockchain-like sur les versions de datasets
**Decision :** Chaque DataVersion contient un hash SHA-256 de son contenu + le hash de la version precedente. Le genesis block a previous_hash = null. ChainVerificationService peut verifier l'integrite de toute la chaine.
**Raison :** Garantir que personne (meme les admins du serveur) ne peut falsifier l'historique des donnees publiques. Si un numero d'urgence est modifie en douce, la chaine le detecte.
**Alternatives ecartees :** Vraie blockchain (Ethereum etc.) — trop lourd, trop couteux, overkill.
**Impact :** Un hash par version (zero impact performance). Ne s'applique PAS aux donnees personnelles (droit de suppression).

### [2026-05-15] Separation donnees publiques vs personnelles
**Decision :** Les donnees publiques (numeros, pharmacies, USSD) sont hash-chainées et jamais supprimees. Les donnees personnelles (sante, identite, cles) sont sur le telephone, jamais sur le serveur, et supprimables a tout moment. Les signalements communautaires sont temporaires (24h) et le contributeur peut supprimer son profil.
**Raison :** Respect du droit a l'oubli pour les individus, garantie d'integrite pour les donnees d'interet public.
**Alternatives ecartees :** Tout hash-chaine (viole le droit de suppression), rien hash-chaine (pas de garantie d'integrite).
**Impact :** Deux regimes de donnees distincts, documentes et respectes partout.

### [2026-05-15] Composants reutilisables TOUJOURS (pas de HTML duplique)
**Decision :** Tout element UI qui apparait plus d'une fois doit etre un composant Blade. Pas de copier-coller de classes Tailwind. Utiliser des composants avec variantes (x-card border="amber", x-badge color="green", x-btn variant="primary").
**Raison :** Coherence visuelle, maintenabilite, un contributeur peut modifier un composant sans toucher 15 fichiers.
**Alternatives ecartees :** HTML en dur partout (ingerable, incoherent, cauchemar de maintenance).
**Impact :** 15+ composants dans lafia-app, 9 dans lafia-api. Chaque nouveau ecran reutilise les briques existantes.

### [2026-05-15] UX mobile-first reelle (pas juste responsive)
**Decision :** Toutes les vues sont concues pour le mobile d'abord : safe areas (encoche iPhone, barre Android), press-feedback sur chaque bouton, swipe-to-dismiss sur les modals, transitions de page, pas de zoom sur les inputs iOS, scrollbar invisible. Settings (langue, dark mode) dans une page dediee, pas dans la tab bar.
**Raison :** L'app sera packagee par NativePHP pour mobile. L'experience doit etre indistinguable d'une app native.
**Alternatives ecartees :** Design desktop-first adapte au mobile (mauvaise UX, pas de gestes natifs).
**Impact :** Composants x-mobile-page, x-tab-bar, x-bottom-sheet, x-scroll-row. CSS centralise pour les patterns mobile.

### [2026-05-15] i18n par fichier domaine (pas monolithique)
**Decision :** Un fichier par domaine par langue : nav.php, dashboard.php, ussd.php, pharma.php, vault.php, circle.php, common.php, audio.php. Appel via __('nav.sos'), __('dashboard.title'). Pas de fichier ui.php monolithique.
**Raison :** Un contributeur peut traduire pharma.php sans toucher au reste. Un nouveau module = un nouveau fichier, pas une modification d'un gros fichier.
**Alternatives ecartees :** Un seul ui.php par langue (ingerable a 80+ cles, merge conflicts).
**Impact :** 48 fichiers (6 langues x 8 domaines). Laravel charge automatiquement le bon fichier.

### [2026-05-13] Users avec auto-increment ID (pas ULID)
**Decision :** La table users garde le schema Laravel par defaut (bigint auto-increment). Les modules (Vault) utilisent foreignId pour s'y lier.
**Raison :** Compatibilite avec l'ecosysteme Laravel (auth, factories, seeders). Migration vers ULID possible plus tard si necessaire.
**Alternatives ecartees :** Migrer users vers ULID (breaking change premature).
**Impact :** Les foreign keys vers users sont des foreignId, pas foreignUlid.

### [2026-05-15] Auth locale = biometrie systeme, pas de PIN custom
**Decision :** L'app utilise NativePHP System::promptTouchID() pour declencher le verrou natif du telephone (Face ID, empreinte, PIN systeme, pattern). Aucun PIN custom dans l'app.
**Raison :** L'user a deja configure son verrou. Lui en demander un deuxieme = friction inutile. Comportement identique a WhatsApp.
**Alternatives ecartees :** PIN custom 4 chiffres avec clavier numerique (code ecrit puis supprime — surcharge inutile pour l'user).
**Impact :** Trait RequiresAuth, toggle ON/OFF dans Settings, intervalle configurable. Si NativePHP absent (dev web) = pas de gate.

### [2026-05-15] Report = bottom sheet global unique, pas de dropdown
**Decision :** Un seul composant x-report-sheet dans le layout. Les boutons flag dispatch un evenement Alpine. Pas de dropdown positionne en absolute par bouton.
**Raison :** Sur mobile, les menus d'action sont des bottom sheets (iOS action sheet). Un dropdown par bouton causait des problemes de positionnement, z-index, et backdrop fantomes avec x-teleport.
**Alternatives ecartees :** Dropdown absolute par bouton (problemes z-index, backdrop blur global, pas mobile-native).
**Impact :** Communication via Alpine events (open-report) + Livewire.dispatch (submit-report).

### [2026-05-15] Enums = source unique de verite (labels, icons, couleurs)
**Decision :** Chaque Enum PHP possede des methodes label() (via __() i18n), icon(), color(), badgeClass(). Les vues appellent ces methodes, jamais de match/switch hardcode dans les Blade.
**Raison :** Scalable, maintenable, traductible. Ajouter une valeur = modifier uniquement l'Enum + le fichier de traduction.
**Alternatives ecartees :** Arrays de mapping dans les vues Blade (fragile, duplique, non traduit).
**Impact :** EmergencyCategory, DeviceStatus, GuardianStatus, ReportStatus, EmergencyCenterType enrichis.

### [2026-05-15] 2 repos Git separes (lafia-app + lafia-api)
**Decision :** Deux repos independants. lafia-app = app mobile (NativePHP build). lafia-api = backend (Docker deploy).
**Raison :** Cycles de vie differents, deploiements differents. L'app est sur le phone de l'user, l'API sur un serveur.
**Alternatives ecartees :** Monorepo (complique Docker + CI/CD pour rien).
**Impact :** Chaque repo a son propre .env, ses propres tests, son propre deploy.

### [2026-05-15] Pas de scraping — communaute + partenariats
**Decision :** Aucun scraping automatique de sites tiers. Les donnees sont alimentees par (1) la communaute via le systeme de propositions/validations, (2) la saisie manuelle via le dashboard, (3) des partenariats institutionnels officiels (ONPB, operateurs, SBEE/SONEB).
**Raison :** Respect de la loi 2017-20 (numerique au Benin) et de l'APDP. Meme si les donnees sont publiques, la voie correcte est le partenariat ou la contribution communautaire. Lafia doit etre irreprochable juridiquement.
**Alternatives ecartees :** Bots/scraping automatique (risque juridique, dependance sur la structure des sites tiers, charge sur leurs serveurs).
**Impact :** La communaute est le plan A. Le systeme Trust Score + consensus est deja en place. Les partenariats institutionnels viendront renforcer.

### [2026-05-15] Contributions communautaires avec consensus geolocalise
**Decision :** N'importe qui peut proposer une nouvelle donnee (pharmacie, numero, code USSD). La proposition est validee par consensus communautaire : 3 confirmations d'utilisateurs proches geographiquement, ponderees par Trust Score. GPS obligatoire pour proposer ET valider. Une fois approuvee, la donnee entre dans la hash chain.
**Raison :** Lafia doit etre autonome, ne dependre d'aucune institution. Les vrais experts du terrain, ce sont les citoyens. Le GPS + Trust Score + consensus garantissent la fiabilite sans admin central.
**Alternatives ecartees :** Validation par admin unique (point de defaillance), accepter sans validation (donnees corrompues), validation sans GPS (quelqu'un a Parakou valide une pharmacie a Cotonou).
**Impact :** Nouveau module Proposals (api) + formulaire proposition + section validation dans l'app.

### [2026-05-15] Cercle de Confiance : gardien = verrou humain, pas porteur de secret
**Decision :** Les fragments Shamir sont chiffres cote client puis stockes sur lafia-api. Le serveur ne peut pas les lire (coffre aveugle). Les gardiens ne stockent rien, ne retiennent rien. Leur seul role est de CONFIRMER l'identite du demandeur (bouton "Confirmer" in-app, ou lien SMS/WhatsApp/email avec token unique). 2/3 confirmations = l'API libere les fragments chiffres, le nouveau device les dechiffre localement.
**Raison :** Un humain oublie, perd son telephone, ne comprend pas la crypto. Un fragment perdu = donnees perdues pour toujours. La securite parfaite que personne n'utilise est pire qu'une securite solide adoptee par tous. Modele identique a Apple Account Recovery / Google Trusted Contacts.
**Alternatives ecartees :** Fragments stockes chez les gardiens (QR code, 12 mots, papier) — trop fragile, depend de la memoire humaine. Fragments uniquement sur le device — perdus avec le telephone.
**Impact :** Les fragments sont sur lafia-api (chiffres). Ajouter un gardien = nom + telephone/email. Le gardien recoit une notif, accepte en 1 tap. La recuperation se fait sans effort du gardien. Canaux de confirmation : notification Lafia in-app, SMS avec token, WhatsApp, email. Token unique, expire en 30 min, impossible a deviner.

### [2026-05-18] NativePHP Android = arm64-v8a uniquement (pas de support 32-bit)
**Decision :** L'APK Lafia ne supporte que les appareils Android 64-bit (arm64-v8a). Les phones 32-bit (armeabi-v7a), notamment les modeles Android Go (Infinix Smart 8 Pro, etc.), ne peuvent pas installer l'app.
**Raison :** NativePHP ne fournit `libphp.a` (PHP compile pour Android) que pour arm64-v8a. Aucun binaire 32-bit n'est disponible dans `android-3.1.0-php8.3.31.zip`. C'est une limitation upstream de NativePHP, pas un choix Lafia.
**Alternatives ecartees :** Compiler PHP pour armeabi-v7a nous-memes (complexe, non maintenu par NativePHP), passer a Flutter/React Native/Ionic (ces frameworks supportent les 2 ABIs nativement — a reconsiderer si la couverture 32-bit devient critique pour le public beninois).
**Impact :** Exclut les phones Android Go en mode 32-bit (frequents au Benin sur le segment budget). A surveiller : si NativePHP ajoute le support armeabi-v7a dans une future version, l'activer immediatement. En attendant, documenter clairement la config minimum : Android 8+ (API 26) + processeur 64-bit.

### [2026-05-18] Build APK : exclure nativephp/ du laravel_bundle.zip
**Decision :** Le rsync vers /tmp/lafia-build/ exclut `nativephp/`, `node_modules/`, `.git/`, et les fichiers de cache. Le `.env` est INCLUS (obligatoire). Le zip doit etre supprime avant recreation (zip -r en mode update garde les anciennes entrees).
**Raison :** Inclure `nativephp/` (3.3 Go : projet Gradle, binaires PHP, ancien APK) dans le bundle creait une boucle — l'APK contenait le projet qui genere l'APK. Resultat : 807 Mo au lieu de 41 Mo. Exclure `.env` empechait Laravel de booter (paths non resolus, erreur "/logs" en lecture seule).
**Alternatives ecartees :** Garder le build bloated (inacceptable pour distribution mobile au Benin avec reseau faible).
**Impact :** APK final = ~41 Mo. Procedure de build documentee dans MEMORY.md.

### [2026-05-15] Module 229 Citoyen (signalements civiques)
**Decision :** Lafia integre un module de signalements civiques inspire du concept "229 Citoyen". Les utilisateurs signalent des problemes (route cassee, inondation, coupure, insecurite, dechets) avec photo + GPS. La communaute confirme. L'historique trace signalement -> confirmation -> resolution.
**Raison :** Lafia est deja l'app du quotidien beninois. Ajouter les signalements civiques renforce l'usage quotidien et la valeur sociale. Le systeme de Trust Score + consensus est deja pret pour ca.
**Alternatives ecartees :** App separee (fragmente l'audience, un seul Trust Score est plus puissant).
**Impact :** Nouveau module Citizen avec categories, photos, carte, meme pipeline Trust Score + consensus.
