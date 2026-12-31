/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Passe les demandes de l'admin à Laravel. Le navigateur ne parle qu'à l'admin : les cookies de session restent chez elle, sans réglage entre domaines.
 */

export default defineEventHandler((event) => {
  const url = getRequestURL(event);

  return proxyRequest(event, `${useRuntimeConfig(event).apiOrigin}${url.pathname}${url.search}`, {
    // Laravel compte les essais de mot de passe par adresse : il lui faut la vraie, pas celle de ce serveur
    headers: { 'x-forwarded-for': getRequestIP(event, { xForwardedFor: true }) ?? '', 'x-forwarded-proto': url.protocol.replace(':', '') },
  });
});
