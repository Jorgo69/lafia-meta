# Lafia

## Stack
- **Backend** : Laravel (PHP 8.3+) — Architecture Modulaire + CQRS
- **Frontend natif** : NativePHP (Electron/Tauri) — app self-contained
- **Base de donnees** : SQLite (locale, sur l'appareil)
- **Chiffrement** : Zero-Knowledge — cles asymetriques, chiffrement cote client
- **Cible** : Mobile/Desktop, Offline-First, public beninois (incluant analphabetes)

## Contexte
Lafia est une application de secours et de protection civile pour le Benin. Elle permet aux citoyens d'acceder rapidement aux numeros d'urgence (118 regionalise par commune et par operateur MTN/Moov/Celtiis), de stocker des donnees de sante chiffrees, et de fonctionner hors-ligne. L'app doit etre accessible a un public varie, incluant des personnes analphabetes (interactions audio/biometriques).

## Regles strictes du projet

- **Typage integral** : proprietes, arguments, retours — tout est type.
- **CQRS** : Commands, Queries, DTOs, Services. ZERO logique metier dans les Controllers ou Models.
- **DB agnostique** : pas d'ENUMS SQL. Utiliser string/int + Enums PHP 8.3 + casting Laravel.
- **Zero-Knowledge** : les donnees sensibles (sante, identite) sont chiffrees/dechiffrees cote client (NativePHP) ou via cles asymetriques. Le backend est un Vault qui ne lit JAMAIS les donnees en clair.
- **Offline-First** : tout doit fonctionner sans connexion internet.
- **Accessibilite** : prevoir audio, biometrique, interface simple pour public analphabete.

## Fichiers de memoire du projet

A consulter selon la situation :

- **TASKS.md** — etat d'avancement, a lire en debut de session et a mettre a jour en fin de tache.
- **DECISIONS.md** — choix d'architecture faits. A lire AVANT de proposer un changement structurel. A completer quand une decision importante est prise.
- **PATTERNS.md** — bouts de code recurrents du projet. A consulter avant d'ecrire du code similaire pour rester coherent.
- **ERRORS.md** — bugs deja rencontres + solutions. A consulter AVANT de debugger un symptome.

## Regles de travail

- Lire `TASKS.md` avant de commencer.
- Mettre a jour `TASKS.md` apres chaque tache finie (case cochee + ligne d'historique).
- Avant un gros changement, utiliser `/plan` et attendre validation avant de coder.
- Pas de nouvelle dependance sans demander.
- Quand un bug est resolu, proposer de l'ajouter a `ERRORS.md`.
- Quand une decision d'archi est prise, proposer de l'ajouter a `DECISIONS.md`.

## Regles de code

- **PHP 8.3+** : readonly properties, typed properties, Enums, match(), named arguments.
- **Laravel** : Form Requests pour validation, Resources pour output API, pas de facades dans la couche metier.
- **Architecture** : Controller -> Command/Query -> Service -> Repository. Les Controllers sont des pass-through.
- **DTOs** : objets immutables (readonly class) pour transporter les donnees entre couches.
- **Enums PHP** : pour tous les statuts, types, categories. Jamais de magic strings.
- **Nommage** : anglais, PascalCase pour classes, camelCase pour methodes/variables, snake_case pour colonnes DB.
- Code minimal et lisible. Pas de commentaires qui repetent le code.
- Pas de dd(), dump(), Log::debug() oublies dans le code final.
- Gestion d'erreur explicite (pas de `catch` vide).
- Pas de `mixed` ou `array` non type — utiliser des DTOs ou des collections typees.

## Regles d'economie de tokens (important)

- Si le sujet change completement, suggerer `/clear` a l'utilisateur.
- Si la conversation devient longue sans changer de sujet, suggerer `/compact`.
- Ne pas relire des fichiers deja lus dans la meme session sauf s'ils ont ete modifies.
- Reponses concises par defaut. Details uniquement si demandes.
- Pour les taches specialisees (review, tests, archi), utiliser les sub-agents — leur contexte est isole et n'encombre pas la conversation principale.

## Sub-agents disponibles

Claude Code peut invoquer automatiquement :
- **reviewer** — pour toute relecture de code
- **testeur** — pour ecrire/maintenir les tests
- **architecte** — pour les decisions d'architecture

Tu peux aussi les appeler explicitement : "utilise l'agent architecte pour...".
