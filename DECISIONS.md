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

### [2026-12-31] Pivot web : PWA Nuxt + API Laravel
**Decision :** L'app mobile NativePHP est abandonnee pour le lancement. Front Nuxt (shadcn-vue / Reka UI) en PWA, API Laravel, contrats types de bout en bout (OpenAPI -> types TypeScript). Pas de compte visiteur. Design entierement refait.
**Raison :** Partage par simple lien, mises a jour sans dependre des stores, typage fort des deux cotes.
**Alternatives ecartees :** NativePHP (distribution et mises a jour), Blade + Alpine (moins adapte a une app hors-ligne).
**Impact :** Coffre, Cercle de Confiance et biometrie sortent de la V1.

### [2026-12-31] Admin entierement configurable
**Decision :** Tout le contenu, les menus, pages, modules et le theme se gerent dans un admin type CMS, a base de blocs types. Roles des le premier jour (admin, redacteur, juriste, traducteur, moderateur).
**Raison :** Corriger une information sensible immediatement, et pouvoir accueillir une equipe des le lendemain du lancement.
**Alternatives ecartees :** Contenu en dur dans les seeders (chaque correction demande un deploiement).
**Impact :** Seul un nouveau type de bloc demande du code.

### [2026-12-31] Depot unique `lafia`
**Decision :** Un seul depot public (`web`, `api`, `docs`), notes internes gardees privees. L'ancien `lafia-mobile` sera archive.
**Raison :** Une evolution de l'API et son contrat front partent dans la meme PR.
**Alternatives ecartees :** Trois depots relies par submodules (lourd pour une personne).
**Impact :** Migration a faire au demarrage du code. Rien n'est encore modifie sur GitHub.

### [2026-12-31] Veille des lois automatique, publication validee par un humain
**Decision :** Un robot surveille chaque jour le SGG (controle par LEGIS). L'app annonce tout de suite le titre officiel et le lien PDF. Le texte issu de l'OCR et les fiches restent en brouillon jusqu'a validation humaine. Toute modification automatique, meme non sensible, laisse une alerte discrete dans l'admin.
**Raison :** La plupart des PDF officiels sont des scans : une erreur d'OCR sur un delai ou un montant peut nuire a quelqu'un.
**Alternatives ecartees :** Publication sans humain (risque d'erreur), API Laws.Africa payante (cout), traitement des 34 898 documents (inutile au depart).
**Impact :** Base de depart : github.com/lexifina/benin-law pour les codes lisibles, a comparer au PDF officiel. OCR limite aux textes utiles aux fiches.

### [2026-12-31] Langues configurables, voix plus tard
**Decision :** Lancement francais + fon. Les langues se gerent dans l'admin (ajout, sens de lecture, etat masque/visible). Chaque texte et chaque audio a un etat par langue : manquant, brouillon, valide, a revoir. Repli sur le francais si la traduction manque. Les voix seront enregistrees plus tard, sans bloquer le lancement.
**Raison :** Le contenu va evoluer en continu : une nouveaute doit pouvoir sortir sans attendre toutes les traductions.
**Alternatives ecartees :** Fichiers de langue dans le code (chaque correction demande un deploiement), attendre toutes les langues avant de lancer.
**Impact :** Remplacee en partie le 31/12/2026 : voir « Sept langues, montrees avant relecture ».

### [2026-12-31] 229 Citoyen = maison des droits, lois et demarches
**Decision :** La rubrique regroupe Mes droits (20 fiches) et les nouvelles lois en V1, demarches et ambassades en V2, signalements et personnes disparues en V3. Toutes les donnees sont reprises de zero : rien de l'ancienne app n'est importe sans verification.
**Raison :** La page etait vide ; elle devient utile des le premier jour. Des numeros actuels sont faux d'apres la liste ARCEP de juin 2026 (SAMU 112 et non 136, police 116/117 et non 160).
**Alternatives ecartees :** Garder la rubrique pour les seuls signalements (inutilisable avant la V3).
**Impact :** Numeros d'urgence a confirmer aupres de l'ARCEP avant le lancement.

### [2026-12-31] Direction visuelle validee
**Decision :** Fusion des trois pistes : images cousues (Applique), organisation et recherche (Reponse directe), panneau SOS (Panneau). Indigo = Lafia, jaune = actif ou a toucher, rouge = urgence et abus. Barre du bas avec onglet actif dans une encoche. Grand ecran concu a part (menu a gauche, colonnes).
**Raison :** Les visuels parlent a ceux qui lisent peu ; un role par piste evite le desordre.
**Alternatives ecartees :** Photos 3D, effets de verre, fonds sombres par defaut (poids, lisibilite en plein soleil).
**Impact :** Le design system se construit avant tout ecran, comme sur MetArt et Kiba.

### [2026-12-31] Design system : bases validees (lot 1)
**Decision :** Police unique Andika (400 et 700). Trois modes : clair, sombre, plein soleil. Couleurs nommees par role, icones Lucide, composants prefixes `La*`. Les pages n'utilisent que ces composants, visibles avec tous leurs etats sur `/design-system`. Construction en 7 lots, chacun valide en maquette avant le code.
**Raison :** Andika couvre le fon et le yoruba, tons compris, et vise les lecteurs debutants. Un composant modifie change partout.
**Alternatives ecartees :** Gabarito (il manque ɖ ɔ ɛ ẹ ọ ṣ), Inter (tons mal places), Noto Sans (valable, plus neutre).
**Impact :** Les premieres maquettes, encore en Gabarito, seront refaites avec les composants.

### [2026-12-31] Design system directement en code
**Decision :** Fin des maquettes en artefacts. Les composants vivent dans `packages/ui` (couche Nuxt partagee par le site et l'admin) et se valident sur `/design-system`. Code de MetArt reutilisable, accord de Jorgo. Police : Andika reduite aux lettres africaines, renommee Lafia Sans (nom Andika reserve par la licence).
**Raison :** Dessiner puis recoder faisait le travail deux fois, et une maquette ne se propage pas.
**Alternatives ecartees :** Continuer en maquettes ; police servie par Google (lettres et tons dans des fichiers separes).
**Impact :** Regles dans `docs/design/design-system.md`. Couleurs modifiables a un seul endroit : `packages/ui/app/tokens/color-tokens.ts`.

### [2026-12-31] Aucune valeur en dur
**Decision :** Un composant ne contient ni couleur, ni mesure chiffree, ni duree, ni texte. Tout est nomme par role : `color-tokens.ts`, `measures.css`, `behavior.ts`, `useUiTexts`. La grille chiffree de Tailwind est retiree et un test refuse tout ecart.
**Raison :** Demande de Jorgo. Des espacements choisis un par un donnaient des ecrans irreguliers et « colles ».
**Alternatives ecartees :** Garder la grille de Tailwind (`p-4`, `h-14`) avec une simple consigne : rien n'empeche l'oubli.
**Impact :** Une mesure changee a un endroit change partout. Une nouvelle mesure se nomme d'abord dans `measures.css` et dans `cn.ts`.

### [2026-12-31] Arborescence `apps/` et `packages/`, comme MetArt
**Decision :** Le site va dans `apps/web`, l'admin dans `apps/admin`, l'API Laravel dans `apps/api`, le design system reste dans `packages/ui`. `lafia-app` et `lafia-api` ne bougent pas pour l'instant.
**Raison :** Demande de Jorgo : meme rangement que MetArt. Precise la decision « Depot unique `lafia` » (web, api, docs a la racine).
**Alternatives ecartees :** `web/` et `api/` a la racine.
**Impact :** Espaces npm : `packages/*` et `apps/web`. Ports : site 3300, catalogue 3200 (MetArt occupe 3100).

### [2026-12-31] La recherche reste dans le telephone
**Decision :** Le mot cherche n'est ni envoye au serveur, ni ecrit dans l'adresse, ni garde. Le site charge la liste des pages et trie sur place.
**Raison :** « viol » ou « mon mari me frappe » dans l'historique d'un telephone partage peut mettre quelqu'un en danger.
**Alternatives ecartees :** `/recherche?q=...` (partageable, mais laisse une trace).
**Impact :** Un resultat de recherche ne se partage pas ; la fiche, si.

### [2026-12-31] Transitions entre ecrans par le navigateur
**Decision :** Le menu vit dans le cadre (`layouts/default.vue`) et ne se refait plus a chaque ecran. Le passage d'un ecran a l'autre utilise les View Transitions du navigateur : la page glisse sur telephone, fond doux sur grand ecran, le rond du menu se deplace. Les contenus deja lus restent en memoire et les ecrans du menu sont prepares d'avance.
**Raison :** Retour de Jorgo : le site etait dur et saccadait. Tout etait reconstruit a chaque appui, sans mouvement.
**Alternatives ecartees :** Bibliotheque d'animation (poids en plus) ; transitions de Vue (deux pages dans le document a la fois).
**Impact :** Regles dans `motion.css`. Navigateur trop ancien ou mouvements reduits : changement immediat. Un ecran utilise `SitePage`, jamais `LaShell`.

### [2026-12-31] Numeros des pompiers par commune
**Decision :** Les 26 centres (78 numeros) de l'ancienne application sont repris, affiches « a confirmer ».
**Raison :** Demande de Jorgo. Ils viennent d'une publication du ministere, a l'origine du projet.
**Alternatives ecartees :** Le 118 seul ; les numeros de cnsr.bj, differents et sans operateur.
**Impact :** `apps/web/shared/utils/fire-stations.ts`, embarque dans le site. Verification a faire avant le lancement.

### [2026-12-31] Confirmation des informations dans l'admin
**Decision :** Chaque numero, centre de pompiers et code USSD porte une date de confirmation (`checkedOn`). Vide : le site affiche « a confirmer ». L'equipe la pose dans l'admin et la mention disparait.
**Raison :** Demande de Jorgo, qui mene lui-meme les verifications (ARCEP, reseaux, ministere).
**Alternatives ecartees :** Un seul oui/non pour toute la liste : un numero douteux bloquait les autres.
**Impact :** Type `Checked` dans `apps/web/shared/types/content.ts`, a reprendre dans l'API et l'admin.

### [2026-12-31] Services : ce que le site ne fait pas
**Decision :** Aucun code USSD ne demande le code secret, un montant ou un destinataire : le site ecrit le code, la personne valide. L'annuaire ne dit jamais quelle pharmacie est ouverte ou de garde ; il renvoie vers la page de l'Ordre.
**Raison :** Un code secret tape dans un site est un risque d'arnaque. Une garde fausse fait perdre du temps a un malade, et l'Ordre ne publie pas toutes les semaines.
**Alternatives ecartees :** Formulaires guides de l'ancienne app ; reprise automatique des tours de garde.
**Impact :** `server/fixtures/ussd.ts`, `server/fixtures/pharmacies/`. Sur iPhone, un code se copie : Safari refuse de le composer.

### [2026-12-31] Fiches gardees et traces
**Decision :** Les fiches gardees vivent dans la memoire du telephone, jamais sur le serveur. Une fiche sensible (violences, viol, enfant en danger, chantage) ne peut pas etre gardee. « Effacer mes traces » remet le telephone a zero.
**Raison :** Un telephone se partage. Une liste qui contient « On me frappe a la maison » peut mettre la personne en danger.
**Alternatives ecartees :** Garder avec un avertissement ; garder par un compte (la V1 n'en a pas).
**Impact :** `useKeptGuides`, `useForget`. La page Vie privee decrit ce que fait le code : la relire a chaque changement (mesure d'audience, formulaire, hebergeur).

### [2026-12-31] L'admin se dessine a partir du modele de l'API
**Decision :** Chaque nature de contenu est decrite une fois, en PHP (`Modules/Content/Schema`). L'admin construit ses listes et ses formulaires a partir de cette description.
**Raison :** Demande de Jorgo : tout configurable, rien en dur. Un champ de plus ne demande aucun ecran.
**Alternatives ecartees :** Filament (autre design, autre langage d'ecran) ; un ecran ecrit a la main par nature.
**Impact :** Ajouter un champ : `Schema/`, puis le type du site, puis `npm run generate:contract -w @lafia/web`.

### [2026-12-31] Le site ne depend jamais de l'API pour repondre
**Decision :** Le site lit l'API, sinon sa derniere bonne reponse, sinon une copie embarquee (`php artisan lafia:snapshot`).
**Raison :** Une panne ne doit jamais cacher un numero d'urgence.
**Alternatives ecartees :** Page d'erreur ; site entierement statique (une publication ne se verrait pas tout de suite).
**Impact :** Une publication se voit en une minute. Lancer `lafia:snapshot` avant chaque nouvelle version.

### [2026-12-31] Un seul serveur, SQLite, Docker
**Decision :** Site, admin et API sur une machine. L'API n'a pas d'adresse publique. Base SQLite, copiee chaque matin.
**Raison :** Une seule equipe ecrit, le site garde les reponses en memoire. Moins de pieces, moins de pannes, moins cher.
**Alternatives ecartees :** PostgreSQL a part (possible plus tard, le code n'en depend pas) ; plusieurs hebergeurs.
**Impact :** `deploy/`. Copier les sauvegardes hors du serveur.

### [2026-12-31] Deux personnes sur le meme contenu
**Decision :** Chaque contenu porte une empreinte (`edition`). L'admin la renvoie avec chaque action ; l'API refuse si le contenu a change entre-temps. Une traduction renvoie aussi le texte d'origine qu'elle traduit.
**Raison :** Sans cela, le second enregistrement effacait le premier, et on pouvait confirmer un numero jamais lu.
**Alternatives ecartees :** Verrouiller une fiche pendant qu'une personne l'ecrit (elle resterait bloquee si la page reste ouverte).
**Impact :** `EditionGuard`. Le droit « equipe » reste complet : qui l'a peut se donner tous les autres. Ne le donner qu'a une personne de confiance.

### [2026-12-31] Sept langues, montrees avant relecture
**Decision :** Francais, fon, anglais, arabe, yoruba, dendi et bariba sont proposes des maintenant, avec leur avancement. Une traduction pas relue se montre avec une mention ; sur les urgences, les fiches et les conseils, le francais reste ecrit a cote. Ce qui manque s'affiche en francais. L'arabe retourne l'ecran.
**Raison :** Demande de Jorgo : l'ancienne app montrait ses langues inachevees, et une langue cachee n'est jamais finie.
**Alternatives ecartees :** Attendre 100 % (rien ne sortait) ; montrer une traduction pas relue seule (dangereux pour un geste d'urgence).
**Impact :** Anglais et arabe sont complets mais ecrits sans relecteur : a faire relire. Un brouillon de l'admin ne se voit sur le site qu'apres « Valider » ou « Montrer sans relecture ». Textes de depart : `apps/api/database/content/translations/`.

### [2026-12-31] Les visiteurs proposent, sans compte
**Decision :** Chacun peut proposer une traduction, confirmer celle d'un autre ou signaler une erreur. Trois accords (moins les desaccords) montrent une traduction de menu, d'accueil ou de rubrique. Numeros, gestes, fiches, conseils et tout texte qui contient un chiffre attendent toujours l'equipe.
**Raison :** Reprend l'idee communautaire du projet. Une erreur sur un menu gene ; une erreur sur un numero ou un droit met en danger.
**Alternatives ecartees :** Comptes (frein, et donnees a proteger) ; tout publier par vote ; score de confiance par appareil (trop pour commencer).
**Impact :** Module `Community` de l'API. Le telephone tire un code au hasard, l'API n'en garde qu'une empreinte ; ni nom, ni adresse IP. Une personne decidee peut voter plusieurs fois en effacant ses traces : c'est pourquoi rien de dangereux ne se publie par vote. L'admin peut fermer les propositions (`communityOpen`) ou la publication par vote (`communityShows`).

### [2026-12-31] Depot public, licence AGPL
**Decision :** `lafia-meta` est public sous AGPL-3.0, `dev` est la branche par defaut. `docs/docs.md` sort du depot, les fichiers de contexte restent.
**Raison :** Un projet communautaire doit pouvoir se lire et se reprendre. L'AGPL oblige qui met une copie en ligne a publier ses changements.
**Alternatives ecartees :** MIT (une copie fermee serait possible) ; rester prive.
**Impact :** `LICENSE`, `CONTRIBUTING.md`. Historique relu avant l'ouverture : aucun secret. Les failles se signalent en prive sur GitHub.
