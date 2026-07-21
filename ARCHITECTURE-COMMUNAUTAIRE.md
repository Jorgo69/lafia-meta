# Architecture Communautaire — Lafia

## Principe fondateur

"Aidons-nous a vous aider."

Lafia vit grace a sa communaute. Pas d'admin unique. Pas de point de defaillance.
Le systeme s'auto-modere par la confiance collective.

---

## Les 3 sources de donnees

### Source 1 : Bots / IA (automatique)
- Scrape les sites officiels : ONPB (pharmacies de garde), ARCEP (reglementation), SBEE (tarifs), operateurs
- Parse les documents (images WhatsApp, PDF) via OCR/IA quand possible
- Propose les changements comme n'importe quel contributeur
- Auto-approuve si la source est officielle ET le format est reconnu
- Frequence : quotidienne a hebdomadaire selon le type de donnee

### Source 2 : Contributeurs (humains volontaires)
- Proposent des modifications via GitHub (PR) ou via l'app
- Exemples : developeur beninois, pharmacien, agent de protection civile
- Leurs propositions passent par le systeme de validation (consensus ou review)
- Pas besoin de compte complexe — un identifiant simple suffit

### Source 3 : Utilisateurs lambda (signalements terrain)
- Signalent ce qu'ils voient : pharmacie fermee, numero qui ne repond pas, nouveau service
- 1 tap suffit pour signaler
- Pas de validation requise — le poids du signalement depend du Trust Score
- 3 signalements concordants = affichage automatique dans l'app

---

## Le Trust Score (score de confiance silencieux)

### Principes
- Invisible pour l'utilisateur (pas de badge, pas de gamification)
- Calcule automatiquement a partir de l'historique
- Utilise pour ponderer les signalements
- Pas de punition visible : le menteur n'est pas banni, son poids diminue

### Calcul du score

| Evenement | Effet |
|---|---|
| Signalement confirme par 2+ autres utilisateurs | +10 |
| Signalement confirme par une source officielle | +20 |
| Signalements reguliers (1+ par semaine) | +5 (plafonne) |
| Signalement contredit par 3+ utilisateurs fiables | -15 |
| Signalements contradictoires dans un court laps | -20 |
| Nouveau compte (pas d'historique) | Score initial = 50/100 |

### Utilisation du score pour le consensus

| Scenario | Action |
|---|---|
| 3 signalements identiques, score moyen > 70 | Auto-approuve |
| 1 signalement d'un score > 90 | Affiche comme "probable", attend confirmation |
| 1 signalement d'un score < 30 | Ignore silencieusement |
| Signalements contradictoires | Poids au plus recent + meilleur score |

---

## Cycle de vie d'un signalement

```
1. CONSTAT (terrain, offline ou online)
   L'utilisateur voit quelque chose → tape 1 bouton
   Donnees capturees : type, cible, timestamp_constat, GPS (si autorise)

2. STOCKAGE LOCAL (offline-first)
   Sauvegarde immediate en SQLite (table pending_reports)
   Fonctionne sans aucune connexion

3. ENVOI SILENCIEUX (background sync)
   Des que la connexion revient, envoi automatique
   Meme si l'app est fermee (NativePHP background task)
   L'utilisateur n'a rien a faire

4. NOTIFICATION (transparence)
   A la reouverture de l'app : "Votre signalement a ete envoye. Merci !"
   Si le signalement a deja ete confirme : "3 personnes ont confirme, la donnee est mise a jour"

5. TRAITEMENT SERVEUR
   Horodate (observed_at vs received_at)
   Associe au Trust Score du contributeur
   Verifie le consensus avec les autres signalements

6. PUBLICATION (si consensus atteint)
   La donnee est mise a jour dans le dataset concerne
   Version incrementee
   Toutes les apps synchronisent au prochain check

7. HISTORIQUE (rollback possible)
   L'ancienne valeur est gardee (versionning)
   Si la nouvelle donnee s'avere fausse, retour arriere automatique ou manuel
```

---

## Donnees temporelles

Un signalement n'est PAS un booleen. C'est un fait date.

Exemple : "Pharmacie Haie Vive — fermee"

| Champ | Valeur |
|---|---|
| observed_at | 2026-05-15 15:30 |
| reported_at | 2026-05-15 16:45 (envoi differe, etait offline) |
| expires_at | 2026-05-16 08:00 (pertinent jusqu'au lendemain matin) |
| status | closed |
| confirmed_by | 2 autres utilisateurs |

### Affichage dans l'app
- Meme jour : "Signale ferme a 15h30 (2 confirmations)"
- Lendemain : plus affiche comme alerte, passe en historique
- Apres plusieurs semaines : "Cette pharmacie est souvent signalee fermee le mardi apres-midi"

### Patterns detectes
Au fil du temps, l'app accumule des donnees temporelles et peut :
- Prevenir : "Attention, cette pharmacie est souvent fermee a cette heure"
- Suggerer : "3 pharmacies de garde sont ouvertes pres de vous en ce moment"

---

## Architecture technique

### Backend API (Laravel)

```
Tables principales :
- datasets        : nom, version, derniere_maj (emergency_contacts v15, pharmacies v8...)
- proposals       : qui propose quoi, source, statut, diff JSON
- reports         : signalements terrain (observed_at, type, target, status, gps)
- contributors    : identifiant, trust_score, total_reports, confirmed_count
- data_versions   : historique complet pour rollback (dataset, version, snapshot JSON)
```

### Endpoints API

```
GET  /api/sync/{dataset}?v={version}  → 304 si a jour, sinon diff JSON
POST /api/reports                     → soumettre un signalement
GET  /api/reports/{target}            → signalements recents sur une cible
POST /api/proposals                   → proposer un changement (contributeurs)
```

### App (NativePHP)

```
Tables locales supplementaires :
- pending_reports  : file d'attente offline (synced_at nullable)
- sync_log         : historique des syncs pour transparence
- local_cache      : derniere version de chaque dataset + version precedente (rollback)
```

### Flux de synchronisation

```
App demarre → SyncManager verifie chaque dataset
  ├─ Serveur joignable ?
  │   ├─ Oui → envoie pending_reports + check versions
  │   │         ├─ 304 Not Modified → rien a faire
  │   │         └─ 200 + diff → applique, garde ancienne version
  │   └─ Non → continue sur donnees locales (graceful)
  └─ Notifie l'utilisateur des changements ("2 pharmacies mises a jour")
```

---

## Open Source

### Licence : AGPL-3.0
- Tout le code est public (app + API + dashboard)
- Toute modification redistribuee doit etre partagee
- Les donnees sensibles (cles, tokens) restent en .env (jamais dans le repo)

### Ce qu'un fork ne peut PAS voler
- La communaute d'utilisateurs
- Les Trust Scores accumules
- La reputation "Lafia"
- Les donnees terrain des utilisateurs

### Ce qu'un fork PEUT faire (et c'est bien)
- Adapter pour un autre pays (Togo, Cote d'Ivoire...)
- Ameliorer le code et proposer des PR
- Creer un ecosysteme d'apps de service public en Afrique

---

## Resume

| Principe | Implementation |
|---|---|
| Pas d'admin unique | Consensus communautaire + Trust Score |
| Offline-first | File d'attente locale + background sync |
| Transparence | Notifications de chaque action |
| Donnees vivantes | Bots + contributeurs + signalements |
| Anti-fraude | Trust Score silencieux + consensus |
| Rollback | Versionning de chaque dataset |
| Open source | AGPL-3.0, contributions bienvenues |
| Facilite | 1 tap pour signaler, zero friction |
