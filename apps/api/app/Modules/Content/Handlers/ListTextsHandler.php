<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Met face à face chaque texte publié et sa traduction.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\DTOs\TextToTranslate;
use App\Modules\Content\Enums\TextStatus;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Queries\ListTexts;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Services\TranslatableTexts;

final readonly class ListTextsHandler
{
    public function __construct(private ContentSchema $schema, private TranslatableTexts $texts) {}

    /** @return list<TextToTranslate> */
    public function handle(ListTexts $query): array
    {
        $list = [];
        foreach ($this->schema->all() as $definition) {
            if ($query->type !== null && $definition->type !== $query->type) {
                continue;
            }
            $entries = Entry::query()->where('type', $definition->type)->where('archived', false)->whereNotNull('data')->orderBy('position')
                ->with(['translations' => fn ($found) => $found->where('language', $query->language)])->get();
            foreach ($entries as $entry) {
                $known = $entry->translations->keyBy('path');
                $name = $definition->single ? $definition->label : (string) $entry->data[$definition->fields[0]->name];
                foreach ($this->texts->list($definition, $entry->data ?? []) as $path => $text) {
                    $translation = $known->get($path);
                    $status = $translation?->statusFor($text['text']) ?? TextStatus::Missing;
                    if ($query->status === null || $query->status === $status) {
                        $list[] = new TextToTranslate($entry->id, $definition->type, $path, "{$name}, {$text['label']}", $text['text'], $translation->text ?? '', $status, $translation?->isShownFor($text['text']) ?? false);
                    }
                }
            }
        }

        return $list;
    }
}
