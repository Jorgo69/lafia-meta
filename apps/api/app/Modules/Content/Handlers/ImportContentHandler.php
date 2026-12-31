<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ajoute les contenus de départ, déjà publiés. Ne touche jamais à un élément qui existe : le travail de l'équipe passe avant.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\ImportContent;
use App\Modules\Content\Enums\RevisionAction;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\ContentChecker;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Content\Services\RevisionLog;
use Illuminate\Support\Carbon;

final readonly class ImportContentHandler
{
    public function __construct(private ContentSchema $schema, private ContentChecker $checker, private RevisionLog $log, private ContentVersion $version) {}

    /** @return int nombre d'éléments ajoutés */
    public function handle(ImportContent $command): int
    {
        $added = 0;
        foreach ($command->rows as $index => $row) {
            if (Entry::query()->where('type', $command->type)->where('slug', $row['slug'])->exists()) {
                continue;
            }
            $data = $this->checker->check($this->schema->of($command->type), $row['data'], complete: true)->orFail();
            $entry = Entry::query()->create(['type' => $command->type, 'slug' => $row['slug'], 'position' => $index + 1, 'data' => $data, 'checked_on' => $row['checkedOn'] ?: null, 'published_at' => Carbon::now()]);
            $this->log->write($entry, RevisionAction::Published, null);
            $added++;
        }
        if ($added > 0) {
            $this->version->advance();
        }

        return $added;
    }
}
