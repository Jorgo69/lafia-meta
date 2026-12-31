<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Garde la trace de chaque action sur un élément : qui, quand, et le contenu à ce moment.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use App\Modules\Content\Enums\RevisionAction;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Revision;

final class RevisionLog
{
    /** @param string|null $userId vide : le système (import, veille) */
    public function write(Entry $entry, RevisionAction $action, ?string $userId): void
    {
        Revision::query()->create([
            'entry_id' => $entry->id,
            'user_id' => $userId,
            'action' => $action,
            'data' => $action === RevisionAction::Created ? $entry->draft : $entry->data,
            'number' => (int) Revision::query()->where('entry_id', $entry->id)->max('number') + 1,
        ]);
    }
}
