<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Charge un élément et ses dernières actions.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Models\Entry;
use App\Modules\Content\Queries\FindEntry;
use Illuminate\Database\Eloquent\Relations\HasMany;

final class FindEntryHandler
{
    private const int HISTORY = 30;

    public function handle(FindEntry $query): Entry
    {
        return Entry::query()->with(['revisions' => fn (HasMany $list): HasMany => $list->latest('number')->limit(self::HISTORY)->with('user')])->findOrFail($query->entryId);
    }
}
