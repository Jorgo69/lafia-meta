Delegue cette tache au sub-agent **reviewer** (si disponible), sinon traite-la directement.

Relis les fichiers modifies dans la session (pas tout le projet).

Verifie :
1. Respect des regles listees dans `CLAUDE.md`.
2. Coherence avec les patterns de `PATTERNS.md`.
3. Problemes classiques : imports inutiles, console.log oublies, `any` TypeScript, fonctions mortes, TODO laisses.
4. Gestion d'erreur (pas de catch vide, pas de promesse non geree).

Format de sortie :
- Liste de problemes, severite (🔴 bloquant / 🟡 a corriger / 🟢 suggestion).
- PAS de reecriture automatique. Attends mon feu vert pour corriger.

Si tout est propre, une seule phrase : "Tout est clean."
