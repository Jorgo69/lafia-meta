<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Compte ce qui attend l'équipe.
 */

declare(strict_types=1);

namespace App\Modules\Content\Handlers;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\TextStatus;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Queries\ListTexts;
use App\Modules\Content\Queries\Overview;
use App\Modules\Content\Schema\ContentSchema;
use App\Modules\Content\Schema\Definition;

final readonly class OverviewHandler
{
    public function __construct(private ContentSchema $schema, private ListTextsHandler $texts) {}

    /** @return array{unconfirmed: list<array{type: string, label: string, count: int, total: int}>, waiting: list<array{type: string, label: string, count: int}>, languages: list<array{code: string, label: string, valid: int, total: int}>} */
    public function handle(Overview $query): array
    {
        $entries = Entry::query()->where('archived', false)->get(['id', 'type', 'slug', 'data', 'draft', 'archived', 'checked_on', 'position'])->groupBy(fn (Entry $entry): string => $entry->type->value);
        [$unconfirmed, $waiting] = [[], []];
        foreach ($this->schema->all() as $definition) {
            $list = $entries->get($definition->type->value, collect());
            $published = $list->whereNotNull('data');
            $left = $published->whereNull('checked_on')->count();
            if ($definition->confirmed && $left > 0) {
                $unconfirmed[] = [...$this->name($definition), 'count' => $left, 'total' => $published->count()];
            }
            if (($drafts = $list->whereNotNull('draft')->count()) > 0) {
                $waiting[] = [...$this->name($definition), 'count' => $drafts];
            }
        }

        return ['unconfirmed' => $unconfirmed, 'waiting' => $waiting, 'languages' => $this->languages($entries->get(ContentType::Language->value, collect())->sortBy('position')->values()->all())];
    }

    /** @return array{type: string, label: string} */
    private function name(Definition $definition): array
    {
        return ['type' => $definition->type->value, 'label' => $definition->label];
    }

    /**
     * @param  list<Entry>  $languages  la première est l'original
     * @return list<array{code: string, label: string, valid: int, total: int}>
     */
    private function languages(array $languages): array
    {
        return array_map(function (Entry $language): array {
            $texts = $this->texts->handle(new ListTexts($language->slug));

            return ['code' => $language->slug, 'label' => (string) ($language->working()['label'] ?? $language->slug), 'valid' => count(array_filter($texts, fn ($text): bool => $text->status === TextStatus::Valid)), 'total' => count($texts)];
        }, array_slice($languages, 1));
    }
}
