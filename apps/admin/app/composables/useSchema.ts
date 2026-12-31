/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Natures de contenu et leurs champs, décrits par l'API : un champ ajouté dans Laravel apparaît ici sans rien écrire.
 */

import type { ContentType, Schema } from '#shared/types/admin';

/** Natures réservées au droit « Régler le site ». */
const SETTINGS = ['settings', 'language', 'texts', 'theme'];

/** Chargé une fois : il ne change qu'avec une nouvelle version. */
export async function useSchema() {
  const schema = useState<Schema | undefined>('schema', () => undefined);
  const { can } = useSession();
  schema.value ??= await callApi<Schema>('schema');
  const loaded = schema.value;
  const types = loaded.types.filter((type) => can('settings') || !SETTINGS.includes(type.type));

  /** @throws page introuvable si cette nature n'existe pas ou n'est pas permise */
  function typeOf(name: string): ContentType {
    const found = types.find((type) => type.type === name);
    if (!found) throw createError({ statusCode: 404, fatal: true });

    return found;
  }

  return { types, typeOf, texts: loaded.texts };
}
