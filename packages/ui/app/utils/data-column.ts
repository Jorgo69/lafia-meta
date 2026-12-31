/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 17:10
 * @ Description: Colonnes et tri d'un tableau. Le tri est fait par l'API ; ici, on dit seulement ce qui est demandé.
 */

export interface DataColumn<Row> {
  key: string;
  label: string;
  /** Texte de la cellule ; un dessin particulier passe par le slot `cell-<key>`. */
  value: (row: Row) => string | number;
  sortable?: boolean;
  /** Nombre : aligné à droite, chiffres de même largeur. */
  numeric?: boolean;
}

export interface SortState {
  key: string;
  descending: boolean;
}

/** Tri demandé par un appui : croissant, décroissant, puis l'ordre d'origine. */
export function nextSort(sort: SortState | null, key: string): SortState | null {
  if (sort?.key !== key) return { key, descending: false };

  return sort.descending ? null : { key, descending: true };
}

/** Trie des lignes déjà chargées, sans toucher à la liste reçue. Les accents ne changent pas l'ordre. */
export function sortRows<Row>(rows: readonly Row[], columns: readonly DataColumn<Row>[], sort: SortState | null): Row[] {
  const column = columns.find((item) => item.key === sort?.key);
  if (!column || !sort) return [...rows];
  const way = sort.descending ? -1 : 1;

  return [...rows].sort((one, other) => {
    const [a, b] = [column.value(one), column.value(other)];

    return way * (typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), 'fr', { numeric: true, sensitivity: 'base' }));
  });
}

/** Lignes montrées sur une page : premier et dernier rang, nombre de pages. */
export function pageRange(page: number, size: number, total: number): { from: number; to: number; pages: number } {
  const pages = Math.max(1, Math.ceil(total / size));

  return { from: total === 0 ? 0 : (page - 1) * size + 1, to: Math.min(page * size, total), pages };
}
