/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Passe à Laravel l'aide des visiteurs, sans rien garder en chemin.
 */

export default defineEventHandler((event) => {
  const { apiOrigin } = useRuntimeConfig(event);
  // Le site vit sur sa copie embarquée : personne pour recevoir une proposition
  if (!apiOrigin) throw createError({ statusCode: 503 });
  const url = getRequestURL(event);

  return proxyRequest(event, `${apiOrigin}${url.pathname}${url.search}`, {
    // Laravel limite les envois par connexion : il lui faut la vraie, pas celle de ce serveur
    headers: { 'x-forwarded-for': getRequestIP(event, { xForwardedFor: true }) ?? '', 'x-forwarded-proto': url.protocol.replace(':', ''), cookie: '' },
  });
});
