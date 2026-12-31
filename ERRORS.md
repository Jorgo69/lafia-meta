# Journal des bugs

Bugs rencontres et leurs solutions. A consulter AVANT de debugger un symptome qui semble familier.

---

## Modele d'entree

### [AAAA-MM-JJ] Titre court du symptome
**Symptome :** ce qu'on voyait.
**Cause :** la vraie cause identifiee.
**Solution :** ce qui a corrige.
**Prevention :** comment eviter a l'avenir.

---

## Bugs resolus

(vide pour l'instant — a enrichir au fil du projet)

### [2026-12-31] Front : `nuxi build` echoue avec INVALID_EXTERNAL_ID (unctx)
**Symptome :** le navigateur se construit, le serveur echoue.
**Cause :** Nuxt 4.6.4 incompatible avec Vite 8.4.6, installe par defaut.
**Solution :** Vite fixe a 8.3.8 dans `packages/ui/package.json` et dans `overrides`.

### [2026-12-31] npm : « Cannot read properties of null (reading 'edgesOut') »
**Cause :** defaut de npm 10.9. **Solution :** installer avec npm 11 (Node 24).

### [2026-12-31] Bouton audio : Pause impossible a toucher
**Cause :** l'anneau d'avancement (SVG en position absolue) recouvrait le bouton. **Solution :** `pointer-events-none` sur l'anneau. **Prevention :** test Playwright « audio et fiche gardee ».

### [2026-12-31] Bouton SOS trop etroit, page qui deborde a 390 px
**Cause :** un espacement nomme `block` dans Tailwind 4 : `inline-block` devenait aussi une largeur (`inline-size`). **Solution :** renomme `part`. **Prevention :** test des noms d'espacement, largeur du SOS et debordement a sept largeurs.

### [2026-12-31] Page `/essai` vide sur tous les navigateurs
**Cause :** une page attrape-tout facultative (`[[...page]].vue`) sous un parent ne se dessinait plus. **Solution :** `index.vue` et `[...page].vue`. **Prevention :** lire le resultat de toutes les suites, pas seulement la premiere ligne « passed ».

### [2026-12-31] Barre d'enregistrement de l'admin trop haute ou cachee
**Symptome :** sous le menu au telephone, puis flottante sur ordinateur.
**Cause :** une classe maison `bottom-bar` portait le nom d'une mesure (`--spacing-bar`) : Tailwind en faisait une autre regle.
**Solution :** classe renommee `above-tabbar`. **Prevention :** garde-fou « aucune classe maison ne porte le nom d'une mesure », a lancer apres chaque classe ajoutee.

### [2026-12-31] Un ancien numero pouvait rester dans un telephone hors ligne
**Cause :** le telephone recevait la nouvelle liste et une page vieille d'une minute, puis se croyait a jour. **Solution :** une nouvelle version perime toutes les reponses gardees par le site, et le telephone refuse une copie de secours. **Prevention :** `content-source.test.ts` et `pwa.spec.ts`.

### [2026-12-31] Une fiche publiee sans sa rubrique bloquait le hors ligne de tous
**Cause :** la liste donnee aux telephones annoncait une page qui n'existait pas. **Solution :** on ne publie plus un contenu dont la rubrique ou le groupe n'est pas en ligne, et la liste ne l'annonce plus. **Prevention :** `test_rien_ne_sort_sans_ce_dont_il_depend`.

### [2026-12-31] « database is locked » quand deux personnes enregistrent ensemble
**Cause :** avec PHP 8.3, Laravel ignore `transaction_mode` : deux changements lisaient ensemble, SQLite refusait le second. **Solution :** chaque transaction prend la place d'ecriture des le debut (`QueuedSqliteConnection`). **Prevention :** `together.spec.ts` ; essai de 900 enregistrements simultanes sans refus.
