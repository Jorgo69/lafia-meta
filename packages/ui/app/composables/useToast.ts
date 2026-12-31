/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 16:30
 * @ Description: Messages passagers : n'importe quel écran en envoie, LaToaster les affiche. Repris de MetArt.
 */

import { MessageTone } from '../enums/MessageTone';
import { addToast, type Toast } from '../utils/toast-queue';

let nextId = 1;

/** Envoie et retire des messages passagers. À appeler après un geste, jamais pendant le rendu du serveur. */
export function useToast() {
  const toasts = useState<Toast[]>('lafia-toasts', () => []);

  /** Affiche un message et rend son numéro. */
  function push(toast: Omit<Toast, 'id'>): number {
    const id = nextId++;
    toasts.value = addToast(toasts.value, { ...toast, id });

    return id;
  }

  /** Retire un message. */
  function dismiss(id: number): void {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }

  return {
    toasts,
    push,
    dismiss,
    success: (title: string) => push({ tone: MessageTone.Success, title }),
    info: (title: string) => push({ tone: MessageTone.Info, title }),
    warning: (title: string) => push({ tone: MessageTone.Warning, title }),
    error: (title: string) => push({ tone: MessageTone.Danger, title }),
  };
}
