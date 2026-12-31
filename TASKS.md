# Suivi du projet

## A faire

### Relance web + PWA (en cours, depuis le 2026-12-31)
- [x] Design system lot 1 : couleurs, police, formes, icones, illustrations (`packages/ui`)
- [x] Design system lot 2 : boutons, boutons icones, audio, liens, SOS
- [x] Tests sur WebKit (moteur de Safari, bureau et iPhone) : 20 sur 20 le 31/12/2026. Pour les relancer sur ce PC, installer avant : `sudo apt-get install libevent-2.1-7t64 libavif16`
- [x] Lot 3 : champs, recherche, choix, filtres (valide le 31/12/2026)
- [x] Lot 4 : cartes, listes, badges, etapes d'une fiche (valide le 31/12/2026)
- [x] Lot 5 : chargement, vide, erreur, hors ligne, messages, fenetres (valide le 31/12/2026)
- [ ] Essayer sur un vrai Android et un vrai iPhone : tirer un panneau, bouton Retour, retour du curseur apres fermeture (Safari)
- [ ] Vraie ecoute de la voix dans la recherche (micro simule dans le catalogue)
- [x] Lot 6 : barre du bas, menu a gauche, en-tete, cadre des ecrans (valide le 31/12/2026 ; essai sur `/essai`)
- [x] Lot 7 : admin (tableaux, editeur de blocs, traductions) (valide le 31/12/2026 ; catalogue sur `/design-admin`)
- [x] Ecrans, lot A : `apps/web`, socle, accueil, recherche, bouton SOS (valide le 31/12/2026 ; `npm run dev:web`, port 3300)
- [x] Ecrans, lot B : urgences, tous les numeros, quoi dire au telephone (valide le 31/12/2026)
- [x] Ecrans, lot C : 229 Citoyen (rubriques, fiches, nouvelles lois), pompiers par commune, transitions entre ecrans (valide le 31/12/2026 ; 3 fiches d'essai sur 20)
- [x] Ecrans, lot D : codes USSD, pharmacies (177, annuaire), conseils (valide le 31/12/2026)
- [x] Ecrans, lot E : Plus (langue, affichage, fiches gardees, effacer mes traces, a propos, vie privee, mentions legales) (valide le 31/12/2026)
- [ ] Mentions legales : nom de l'editeur, contact, hebergeur a fournir par Jorgo avant le lancement ; faire relire la page Vie privee
- [x] Ecrans, lot F : PWA (installation, hors ligne, partage avec image) (fait le 31/12/2026)
- [x] API Laravel (`apps/api`) : contenus, traductions, confirmation, veille des lois, equipe et roles, copie de secours (fait le 31/12/2026)
- [x] Admin (`apps/admin`, `npm run dev:admin`, port 3400) : tout se modifie, y compris couleurs, textes et menu (fait le 31/12/2026)
- [x] 20 fiches de droits ecrites avec leurs sources officielles (fait le 31/12/2026) ; aucune n'est confirmee
- [x] Mise en ligne preparee (`deploy/`, Docker) (31/12/2026)
- [ ] Jorgo : creer son compte (`php artisan lafia:manager` dans `apps/api`), puis confirmer les numeros dans l'admin
- [ ] Jorgo : choisir un serveur et un nom de domaine, puis suivre `deploy/README.md`
- [ ] Faire relire les 20 fiches par un juriste (liste des points douteux : `docs/a-verifier-juriste.md`)
- [x] Sept langues sur le site, arabe de droite a gauche, avancement affiche (31/12/2026)
- [x] Aide des visiteurs : proposer, confirmer, signaler ; page Propositions dans l'admin (31/12/2026)
- [ ] Faire relire l'anglais et l'arabe (complets, jamais relus)
- [ ] Traduire en fon, yoruba, dendi et bariba (fon et yoruba : 4 % repris de l'ancienne app), puis enregistrer les voix
- [ ] Rendre `lafia-meta` public : licence, guide et verification de l'historique prets ; accord de Jorgo attendu
- [ ] Plus tard, admin : brouillon enregistre tout seul, prevenir aussi quand on change de page dans l'admin sans enregistrer
- [ ] Numeros d'urgence : l'ARCEP publie sa liste officielle (PDF du 01/06/2026, arcep.bj/les-ressources-en-numerotation), identique a la notre pour les 10 numeros. Jorgo decide de retirer la mention
- [ ] Codes USSD : a essayer un par un sur chaque reseau. *889# : la presse le donne a Celtiis Cash, l'ARCEP a Coris Bank. Retires : *612# (attribue a l'ASIN), *400# (absent de la liste ARCEP), et ceux qui demandaient le code secret
- [ ] Pharmacies : liste de l'Ordre encore incomplete (tours de garde du 23 au 29/11/2026). Completer avec les autres semaines. Les numeros de l'ancienne app ne sont pas repris, plusieurs semblent inventes
- [x] Admin : chaque numero, code et pharmacie se modifie, porte sa source et une date de confirmation ; confirmer fait disparaitre la mention du site
- [ ] Pompiers : les 26 centres et 78 numeros sont repris (liste publiee par le ministere, fournie par Jorgo). A verifier : Pobe et Bohicon ont le meme numero Celtiis, et cnsr.bj affiche d'autres numeros par commune

### App (prochaines etapes)
- [ ] Enregistrer les vrais fichiers audio .mp3 (Fon, Dendi, FR simplifie)
- [ ] Dockeriser lafia-api (Dockerfile + docker-compose)

### A tester sur Android (APK compile — ADB reconnexion necessaire)
- [ ] Verifier USSD : clic sur code → ouvre le clavier d'appel (plus d'increment inutile)
- [ ] Tester "Appel direct" : activer dans Parametres → clic 118 → appel immediat (demande permission CALL_PHONE au 1er usage)
- [ ] Verifier dark mode persist : toggle → changer d'onglet → reste en dark
- [ ] Verifier donnees offline : urgences, USSD, pharmacies visibles sans connexion

### Cercle de Confiance (UX a refaire — gardien = verrou humain)
- [ ] Ajouter gardien : nom + telephone + email (optionnel). Plus d'alias seul.
- [ ] Fragment chiffre cote client → stocke sur lafia-api (coffre aveugle)
- [ ] Notifier le gardien (SMS/WhatsApp/email/notif Lafia) : "Vous etes gardien de X" → [Accepter]
- [ ] Supprimer/revoquer un gardien + re-decoupage Shamir
- [ ] Recuperation : user demande → les 3 gardiens recoivent notif → [Confirmer] en 1 tap
- [ ] Canaux de confirmation : in-app Lafia, SMS avec lien+token, WhatsApp, email
- [ ] Token unique par gardien par demande, expire 30 min, impossible a deviner
- [ ] 2/3 confirmations → API libere les blobs → nouveau device dechiffre localement
- [ ] Ecran gardien dans Lafia : "Vous etes gardien de X" + historique des demandes

### Navigation (termine — routes completes)
- [x] /coffre, /plus, /conseils, /citoyen routes enregistrees
- [x] Legacy /profil-vital et /cercle conserves

### Contributions communautaires (priorite haute)
- [x] Module Proposals (lafia-api) : table proposals (type, data JSON, status, proposer_id, trust_score) + table proposal_votes (proposal_id, voter_id, vote, GPS)
- [x] Consensus sur propositions : 3 validations ponderees par Trust Score = auto-approve (ProposalConsensusService), hash chain apres approbation (incrementVersion)
- [ ] Formulaire "Proposer" dans l'app : bouton "+" sur Pharmacies/USSD/Urgences, GPS auto-detecte, offline-first (SQLite queue)
- [ ] Section "A valider pres de chez vous" : propositions proches (rayon GPS), swipe confirm/deny, seuls les utilisateurs proches peuvent valider
- [ ] Gardes-fous : GPS obligatoire (proposer + valider), Trust Score pondere, proximite geographique

### Module 229 Citoyen (signalements civiques)
- [ ] Nouveau module Citizen : signaler un probleme (route cassee, inondation, coupure eau/electricite, insecurite, dechets...)
- [ ] Categories de signalement : infrastructure, securite, sante publique, environnement, services publics
- [ ] Photo optionnelle + GPS auto + description
- [ ] Confirmation communautaire (meme systeme Trust Score + consensus)
- [ ] Carte des signalements actifs pres de chez soi
- [ ] Historique : probleme signale -> confirme -> resolu (signalement de resolution par la communaute)

### Partenariats institutionnels
- [ ] Contacter ONPB pour acces officiel aux listes de garde hebdomadaires
- [ ] Contacter operateurs (MTN, Moov, Celtiis) pour partenariat codes USSD
- [ ] Contacter SBEE/SONEB pour acces API ou autorisation
- [ ] En attendant : saisie manuelle + communaute (systeme deja en place)

### Deploiement
- [ ] AGPL-3.0 + CONTRIBUTING.md sur les 2 repos
- [ ] Heberger lafia-api (Railway/Fly.io/VPS) via Docker
- [ ] Connecter lafia-app en production vers l'API hebergee

## Termine
- [x] i18n : 7e langue arabe ajoutee (RTL, police Noto Sans Arabic, 10 fichiers de traduction)
- [x] Community : systeme de vote sur propositions (SubmitVoteCommand/Handler, GetNearbyProposalsQuery, ProposalConsensusService)
- [x] Android : bug DB connection (NativeServiceProvider override) — fix AppServiceProvider::booted()
- [x] Android : seeding automatique au 1er lancement (AppServiceProvider verifie emergency_centers vide)
- [x] Dark mode : fix persistance cross-navigation (localStorage + script livewire:navigated, hors Alpine)
- [x] USSD : fix lancement codes (window.open → window.location.href)
- [x] Feature "Appel direct" : setting call_mode, tel-direct: scheme, CALL_PHONE permission, WebViewManager
- [x] Tab-bar refactorise : 5 onglets SOS|USSD|Pharma|Coffre|Plus, multi-route matching, indicateurs actifs
- [x] Page /coffre : onglets Sante/Gardiens avec CoffreTab enum, embeds ProfilVital + CercleConfiance
- [x] Page /plus : menu hub (229 Citoyen, Conseils, Parametres)
- [x] Page /conseils : liste tips avec filtres categorie (accordeon, chips)
- [x] Page /citoyen : stub "bientot disponible" avec categories prevues
- [x] Bug root tag Livewire corrige (profil-vital + cercle-confiance embedded)
- [x] Enum CoffreTab (label/icon/activeColor), Coffre.php mis a jour
- [x] minSdk 33->26 (Android 8+ compatible)
- [x] Installation Laravel 12 + NativePHP + Halite
- [x] Architecture CQRS (CommandBus/QueryBus) — lafia-app ET lafia-api
- [x] Service Crypto libsodium (independant APP_KEY)
- [x] Module Emergency complet (4 endpoints, 26 centres, 5 numeros courts)
- [x] Module Vault complet (Zero-Knowledge, DB::transaction)
- [x] Module Identity complet (Shamir Secret Sharing, Social Recovery, DB::transaction)
- [x] Module Sync (RemoteConfigService, SyncManager, 5 handlers, protection crowdsource)
- [x] Module USSD Guide (36 codes, 3 modes: liste/guide/favoris)
- [x] Module Pharmacies de garde (28 pharmacies, 12 zones, 3 modes, GPS Haversine)
- [x] Module Tips pratiques (13 infos, 6 categories)
- [x] Paiement factures SBEE/SONEB (integre USSD, flows guides)
- [x] lafia-api : Modules/Datasets + Modules/Community, CQRS complet
- [x] API protegee : Form Requests, Enum, UUID, XSS, rate limiting, CORS, ForceJSON
- [x] Trust Score + Consensus (auto-moderation, 3 reports = auto-approve)
- [x] Hash chain blockchain-like (SHA-256, tamper detection, ChainVerificationService)
- [x] Dashboard contributeurs (5 pages Livewire, 9 composants reutilisables)
- [x] Auth dashboard : login Livewire, middleware auth, admin seeder, logout
- [x] Connexion lafia-app <-> lafia-api (SyncManager, formats alignes)
- [x] DB::transaction + try-catch + Log::error dans TOUS les Handlers
- [x] i18n : 6 langues, 9 fichiers/langue (nav, dashboard, ussd, pharma, vault, circle, common, audio, emergency)
- [x] i18n complete : 140 cles ajoutees (yo, fon, ddn, bba) — toutes les pages traduites
- [x] Selecteur de langue persistant SQLite + detection Accept-Language
- [x] Separation donnees publiques vs personnelles documentee
- [x] UX mobile : x-mobile-page, x-mobile-header, x-tab-bar, x-bottom-sheet, x-scroll-row, x-chip, x-segment
- [x] Page Settings : langue, dark mode, securite (lock toggle+intervalle), donnees (rollback), a propos
- [x] CSS mobile : safe areas, press-feedback, page-enter, sheet, scroll-hide, list-fade-in, animate-shake, x-cloak
- [x] File d'attente offline (PendingReport, OfflineReportQueue, FlushPendingReportsJob)
- [x] Report : bottom sheet global unique (x-report-sheet) + bouton flag sur pharmacies ET urgences
- [x] Toast unifie : Alpine event bus, 4 variantes (success/error/warning/info), stackable, auto-dismiss
- [x] Rollback local : snapshot avant sync, validation (ratio min 50%), undo toast, Settings > Donnees
- [x] Dark mode : instant via Alpine x-bind sur html, transition fluide, theme-color dynamique
- [x] Persistance UI SQLite : operateur, categorie, onglet, zone, viewMode — l'app se souvient
- [x] Auth locale : biometrie systeme (NativePHP promptTouchID) + toggle/intervalle dans Settings
- [x] Back navigation : history.back() natif (comme mobile)
- [x] Enums enrichis : label() i18n, icon(), color(), badgeClass() — source unique de verite
- [x] Filtres avec reset "Tous" : Dashboard categories, USSD categories
- [x] 60+ icones SVG inline dans x-icon (star, flag, cog, chevron, alert, etc.)
- [x] Tests : 133 tests / 284 assertions / 0 fails (lafia-app 88 + lafia-api 45)
- [x] Packaging NativePHP Android : APK debug build OK (83 Mo)
- [x] Init 2 repos Git : lafia-mobile (Jorgo69) + lafia-server (Jorgo69) — push OK
- [x] BUILD.md : guide build Android + iOS

---

## Historique des sessions

### Session 2026-12-31 (langues et aide des visiteurs)
- Sept langues, arabe de droite a gauche, francais a cote tant que rien n'est relu. Module `Community`, ecrans `/plus/aider`, `/plus/traduire` et `/propositions` (admin).
- Depot pret a devenir public : `LICENSE`, `CONTRIBUTING.md`, notes personnelles retirees.

### Session 2026-12-31 (relance web + PWA : design system)
- `apps/web` : site public (Nuxt), contenu d'essai servi par `server/api/v1` en attendant Laravel. `apps/admin` et `apps/api` a venir.
- `packages/ui` : couche Nuxt partagee, lots 1 a 7 valides. Catalogue sur `/design-system`, ecran d'essai sur `/essai`.
- Aucune valeur en dur : mesures, couleurs, durees et textes nommes, tests qui refusent tout ecart.

### Session 2026-07-21 (sync multi-machine + i18n arabe + votes communautaires)
- Creation repo Jorgo69/lafia-meta : versionne les fichiers de suivi a la racine Lafia/, pour continuite Linux <-> Mac (boulot)
- lafia-app : commit+push langue arabe (RTL, Noto Sans Arabic, 10 fichiers lang/ar/)
- lafia-api : commit+push module vote/consensus sur propositions (Trust Score pondere, hash chain)

### Session 2026-05-17 (Android debug + fixes UX)
- Fix critique DB Android : NativeServiceProvider override database.default → fix AppServiceProvider::booted()
- Seeding automatique au premier lancement (AppServiceProvider → runMigrationsIfNeeded)
- Fix dark mode persistance : suppression Alpine sur html, script pur localStorage + livewire:navigated
- Fix USSD lancement : window.open → window.location.href (meme pattern que Dashboard)
- Feature "Appel direct" : setting call_mode (dial/direct), scheme tel-direct:, CALL_PHONE permission Android, WebViewManager gere ACTION_CALL vs ACTION_VIEW
- APK compile, en attente installation (ADB no permissions → reconnexion USB requise)

### Session 2026-05-17 (Navigation complete + bug fixes)
- Tab-bar 5 onglets avec indicateurs actifs (multi-route matching)
- Page Coffre (onglets Sante/Gardiens via CoffreTab enum)
- Page Plus (hub menu), Conseils (tips filtres), Citoyen (stub)
- Bug root tag Livewire embedded corrige (profil-vital + cercle-confiance)
- Partials extraits pour les vues embedded
- minSdk 33->26 pour APK compatible Android 8+

### Session 2026-05-15 (UX polish + auth + enums + i18n complete)
- Report button refait en bottom sheet global (x-report-sheet) — plus de dropdown web
- Fix backdrop blur qui cassait toute la page (x-cloak + composant global unique)
- i18n complete : 140 cles ajoutees dans yo/fon/ddn/bba, 0 texte hardcoded restant
- Fichier emergency.php cree dans les 6 langues (categories + types centres)
- Enums enrichis avec label() i18n + icon() + color() + badgeClass()
- Back navigation : history.back() au lieu de url()->previous()
- Dark mode : fix instant Alpine + fix valeur incohérente ('1' vs 'true')
- Persistance UI SQLite : tous les filtres memorises
- Auth locale : biometrie systeme NativePHP (promptTouchID) + fallback, pas de PIN custom
- Rollback local + auth dashboard API + report sur urgences

### Session 2026-05-15 (UX mobile + offline queue + i18n)
- Refactorisation UX mobile complete : 7 composants core, CSS centralise, Settings page.
- File d'attente offline : PendingReport, OfflineReportQueue, FlushPendingReportsJob, HandlesReports trait.
- Bouton signalement 1-tap integre sur pharmacies puis urgences.
- Toast unifie (Alpine event bus). i18n 6 langues.

### Session 2026-05-15 (API + dashboard + hash chain)
- lafia-api complete : CQRS, Form Requests, protections, hash chain, dashboard 5 pages.
- Connexion lafia-app <-> lafia-api validee. Separation donnees publiques vs personnelles.

### Session 2026-05-15 (architecture communautaire)
- Architecture communautaire : Trust Score, consensus, offline reports, AGPL-3.0.

### Session 2026-05-14
- Pivot vision : app du quotidien beninois. USSD + Sync + Design System.

### Session 2026-05-13
- Installation + Emergency + Vault + Identity + UI + AudioGuide + GPS.
