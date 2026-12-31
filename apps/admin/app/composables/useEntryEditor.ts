/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un élément en cours d'écriture : brouillon, enregistrement, publication, et les problèmes rendus par l'API, champ par champ.
 */

import type { ContentType, Entry, EntryData } from '#shared/types/admin';

/**
 * @param type - nature de l'élément
 * @param id - identifiant, ou NEW_ENTRY
 */
export function useEntryEditor(type: ContentType, id: string) {
  const entry = shallowRef<Entry>();
  const data = ref<EntryData>(fillData(type.fields, {}));
  const saved = ref(JSON.stringify(data.value));
  const message = ref('');
  const errors = ref<Readonly<Record<string, string>>>({});
  const dirty = computed(() => JSON.stringify(data.value) !== saved.value);

  /** Reprend ce que rend l'API, sans écraser ce qui a été écrit pendant l'envoi. */
  function receive(next: Entry, sent?: string): void {
    const clean = fillData(type.fields, next.data);
    const untouched = sent === undefined || JSON.stringify(data.value) === sent;
    entry.value = next;
    saved.value = JSON.stringify(clean);
    if (untouched) data.value = clean;
  }

  /** Mène une action et garde le refus de l'API pour l'afficher. */
  async function attempt(action: () => Promise<void>): Promise<void> {
    message.value = '';
    errors.value = {};
    try {
      await action();
    } catch (error) {
      if (error instanceof ApiRefusal) {
        message.value = error.message;
        errors.value = error.errors;
      }
      throw error;
    }
  }

  /** Envoie le brouillon s'il a changé ; crée l'élément la première fois. */
  async function send(): Promise<void> {
    if (entry.value && !dirty.value) return;
    const sent = JSON.stringify(data.value);
    const body = { data: data.value };
    receive(await (entry.value
      ? callApi<Entry>(`entries/${entry.value.id}`, { method: 'PUT', body: { ...body, edition: entry.value.edition } })
      : callApi<Entry>('entries', { method: 'POST', body: { ...body, type: type.type } })), sent);
  }

  /** Un nouvel élément a maintenant sa propre adresse. */
  async function settle(): Promise<void> {
    if (id === NEW_ENTRY && entry.value) await navigateTo(`/contenus/${type.type}/${entry.value.id}`, { replace: true });
  }

  const save = () => attempt(async () => {
    await send();
    await settle();
  });

  /** Publier enregistre d'abord : ce qui sort est ce qu'on voit. */
  const publish = () => attempt(async () => {
    await send();
    receive(await callApi<Entry>(`entries/${entry.value?.id}/publish`, { method: 'POST', body: { edition: entry.value?.edition } }));
    await settle();
  });

  /** Action de l'API qui rend l'élément à jour (« archive », « draft »). */
  const change = (path: string, method: 'POST' | 'DELETE', body: Record<string, unknown> = {}) => attempt(async () => {
    receive(await callApi<Entry>(`entries/${entry.value?.id}/${path}`, { method, body: { ...body, edition: entry.value?.edition } }));
  });

  /** Confirme l'information, ou retire la confirmation. */
  const confirm = (confirmed: boolean) => attempt(async () => {
    await callApi('entries/confirm', { method: 'POST', body: { editions: { [entry.value?.id ?? '']: entry.value?.edition }, confirmed } });
    receive(await callApi<Entry>(`entries/${entry.value?.id}`));
  });

  const remove = () => attempt(async () => {
    await callApi(`entries/${entry.value?.id}`, { method: 'DELETE', body: { edition: entry.value?.edition } });
    saved.value = JSON.stringify(data.value);
    await navigateTo(`/contenus/${type.type}`);
  });

  return { entry, data, dirty, message, errors, receive, save, publish, change, confirm, remove };
}
