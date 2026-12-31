<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Crée un brouillon, avec une adresse tirée de son nom.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\CreateEntry;
use App\Modules\Content\Enums\RevisionAction;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\ContentChecker;
use App\Modules\Content\Services\RevisionLog;
use App\Modules\Content\Services\SlugMaker;
use App\Shared\Exceptions\RuleBroken;

final readonly class CreateEntryHandler
{
    public function __construct(private ContentSchema $schema, private ContentChecker $checker, private SlugMaker $slugs, private RevisionLog $log) {}

    /** @throws RuleBroken si l'élément est unique ou mal formé */
    public function handle(CreateEntry $command): Entry
    {
        $definition = $this->schema->of($command->type);
        if ($definition->single) {
            throw new RuleBroken('Cet élément existe déjà et reste unique.');
        }
        $data = $this->checker->check($definition, $command->data, complete: false)->orFail();
        $entry = Entry::query()->create([
            'type' => $command->type,
            'slug' => $this->slugs->make($definition, $data),
            'position' => (int) Entry::query()->where('type', $command->type)->max('position') + 1,
            'draft' => $data,
        ]);
        $this->log->write($entry, RevisionAction::Created, $command->userId);

        return $entry;
    }
}
