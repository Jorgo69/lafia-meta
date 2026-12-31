<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Range les changements à côté du contenu publié.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\SaveDraft;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\ContentChecker;
use App\Modules\Content\Services\EditionGuard;

final readonly class SaveDraftHandler
{
    public function __construct(private EditionGuard $guard, private ContentSchema $schema, private ContentChecker $checker) {}

    public function handle(SaveDraft $command): Entry
    {
        $entry = Entry::query()->findOrFail($command->entryId);
        $this->guard->check($entry, $command->edition);
        $data = $this->checker->check($this->schema->of($entry->type), $command->data, complete: false)->orFail();
        // Revenu au même contenu que le site : plus rien n'attend
        $entry->update(['draft' => $data == $entry->data ? null : $data]);

        return $entry;
    }
}
