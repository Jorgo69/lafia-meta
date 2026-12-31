/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Comptes d'essai (les mêmes que apps/api/tests/E2eSeeder.php) et sessions gardées pendant les parcours.
 */

export const API_PORT = 8020;
export const PASSWORD = 'mot-de-passe-d-essai';
export const ACCOUNTS = { manager: 'responsable@example.com', translator: 'traduction@example.com' } as const;
/** Sessions ouvertes par sessions.setup.ts, effacées à chaque lancement. */
export const STATES = { manager: 'e2e/.sessions/manager.json', translator: 'e2e/.sessions/translator.json' } as const;
