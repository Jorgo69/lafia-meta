<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Pose les traductions de départ, montrées mais pas relues. Ne touche jamais à une traduction qui existe : le travail de l'équipe passe avant.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Commands\ImportTranslations;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Models\Translation;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Schema\OriginalTexts;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Content\Services\TranslatableTexts;

final readonly class ImportTranslationsHandler
{
    public function __construct(private ContentSchema $schema, private TranslatableTexts $texts, private ContentVersion $version) {}

    /** @return int nombre de textes ajoutés */
    public function handle(ImportTranslations $command): int
    {
        $added = 0;
        $entries = Entry::query()->whereNotNull('data')->where('archived', false)->with(['translations' => fn ($found) => $found->where('language', $command->language)])->get();
        foreach ($entries as $entry) {
            $known = $entry->translations->keyBy('path');
            foreach ($this->texts->list($this->schema->of($entry->type), $entry->data ?? []) as $path => $original) {
                $text = $command->texts[$original['text']] ?? null;
                if ($text === null || $known->has($path) || OriginalTexts::missingWord($original['text'], $text) !== null) {
                    continue;
                }
                Translation::query()->create(['entry_id' => $entry->id, 'language' => $command->language, 'path' => $path, 'text' => $text, 'source' => $original['text'], 'shown_text' => $text, 'shown_source' => $original['text'], 'shown_reviewed' => false]);
                $added++;
            }
        }
        if ($added > 0) {
            $this->version->advance();
        }

        return $added;
    }
}
