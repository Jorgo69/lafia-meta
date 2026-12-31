<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Liste et trie les éléments pour l'admin.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Models\Entry;
use App\Modules\Content\Queries\ListEntries;
use Illuminate\Support\Collection;
use Illuminate\Support\Str;

final class ListEntriesHandler
{
    /** @return Collection<int, Entry> */
    public function handle(ListEntries $query): Collection
    {
        $wanted = self::plain($query->search);

        // Quelques centaines d'éléments au plus : trier ici ignore les accents, quelle que soit la base
        return Entry::query()->where('type', $query->type)->orderBy('position')->get()
            ->filter(fn (Entry $entry): bool => ($query->status === null || $entry->status() === $query->status)
                && ($query->confirmed === null || ($entry->checked_on !== null) === $query->confirmed)
                && ($wanted === '' || str_contains(self::plain((string) json_encode(array_values($entry->working()), JSON_UNESCAPED_UNICODE)), $wanted)))
            ->values();
    }

    /** Minuscules sans accents ni espaces des numéros. */
    private static function plain(string $text): string
    {
        return str_replace(' ', '', Str::lower(Str::ascii($text)));
    }
}
