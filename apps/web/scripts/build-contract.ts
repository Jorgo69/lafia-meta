/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Tire des types TypeScript le contrat OpenAPI de l'API (npm run generate:contract). Laravel est testé dessus : une réponse qui s'en écarte fait échouer ses tests.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createGenerator } from 'ts-json-schema-generator';

const root = (path: string): string => fileURLToPath(new URL(`../../../${path}`, import.meta.url));

/** Schémas de tous les types exportés d'un fichier. */
function schemas(path: string): Record<string, unknown> {
  const made = createGenerator({ path: root(path), tsconfig: root('apps/web/scripts/tsconfig.json'), type: '*', skipTypeCheck: true, additionalProperties: false, topRef: true }).createSchema('*');

  // OpenAPI range ses schémas ailleurs que JSON Schema
  return JSON.parse(JSON.stringify(made.definitions ?? {}).replaceAll('#/definitions/', '#/components/schemas/')) as Record<string, unknown>;
}

const ref = (name: string) => ({ $ref: `#/components/schemas/${name}` });
const list = (name: string) => ({ type: 'array', items: ref(name) });
const answer = (schema: object) => ({ 200: { description: 'Réponse', content: { 'application/json': { schema } } } });
const read = (summary: string, schema: object, parameters: object[] = []) => ({ get: { summary, parameters, responses: answer(schema) } });
const language = { name: 'language', in: 'query', schema: { type: 'string' }, description: 'Langue demandée ; ce qui manque reste en français.' };
const slug = { name: 'slug', in: 'path', required: true, schema: { type: 'string' } };
const id = { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } };

const paths = {
  '/site': read('Réglages communs', ref('Site'), [language]),
  '/home': read('Accueil', ref('HomeContent'), [language]),
  '/search': read('Pages trouvables', list('SearchEntry'), [language]),
  '/citizen': read('229 Citoyen', ref('CitizenContent'), [language]),
  '/topics/{slug}': read('Une rubrique', ref('TopicContent'), [slug, language]),
  '/guides/{slug}': read('Une fiche', ref('Guide'), [slug, language]),
  '/ussd': read('Codes USSD', ref('UssdContent'), [language]),
  '/pharmacies': read('Pharmacies', ref('PharmaciesContent'), [language]),
  '/tips': read('Conseils', ref('TipsContent'), [language]),
  '/more': read('Plus', ref('MoreContent'), [language]),
  '/pages/{slug}': read('Page d\'information', ref('PageContent'), [slug, language]),
  '/offline': read('Tout ce que le téléphone garde', ref('OfflineContent'), [language]),
  '/admin/session': read('Personne connectée', ref('TeamUser')),
  '/admin/schema': read('Natures de contenu', ref('Schema')),
  '/admin/overview': read('Tableau de bord', ref('Overview')),
  '/admin/entries': read('Éléments d\'une nature', list('EntryRow'), [{ name: 'type', in: 'query', required: true, schema: { type: 'string' } }]),
  '/admin/entries/{id}': read('Un élément', ref('Entry'), [id]),
  '/admin/texts': read('Textes à traduire', list('TextToTranslate'), [{ ...language, required: true }]),
  '/community/texts': read('Textes à traduire par les visiteurs', ref('TextsToHelp'), [{ ...language, required: true }]),
  '/admin/proposals': read('Propositions des visiteurs', list('Proposal')),
  '/admin/laws': read('Lois repérées', list('LawAlert')),
  '/admin/team': read('Équipe et rôles', ref('Team')),
};

mkdirSync(root('apps/api/contract'), { recursive: true });
writeFileSync(root('apps/api/contract/openapi.json'), `${JSON.stringify({
  openapi: '3.1.0',
  info: { title: 'API de Lafia', version: '1' },
  servers: [{ url: '/api/v1' }],
  paths,
  components: { schemas: { ...schemas('apps/web/shared/types/content.ts'), ...schemas('apps/web/shared/types/community.ts'), ...schemas('apps/admin/shared/types/admin.ts') } },
}, null, 2)}\n`);
