<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Compose les urgences : numéros, pompiers, quoi dire.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Site\Services;

use App\Modules\Content\Enums\ContentType as T;
use App\Modules\Site\DTOs\PublishedEntry;

final class EmergencyPage
{
    /** @return array<string, mixed> */
    public function build(PublishedContent $content): array
    {
        $page = $content->single(T::Emergency);
        $numbers = $content->all(T::EmergencyNumber)->groupBy(fn (PublishedEntry $one): string => $one->text('group'));

        return [
            'title' => $page->text('title'),
            // Sans groupe : danger immédiat
            'numbers' => $numbers->get('', collect())->map($this->number(...))->values()->all(),
            'groups' => $content->all(T::EmergencyGroup)->filter(fn (PublishedEntry $group): bool => $numbers->has($group->slug))
                ->map(fn (PublishedEntry $group): array => ['title' => $group->text('title'), 'numbers' => $numbers->get($group->slug, collect())->map($this->number(...))->values()->all()])->values()->all(),
            'fireStations' => [
                'title' => $page->text('fireTitle'),
                'hint' => $page->text('fireHint'),
                'source' => $page->text('fireSource'),
                'stations' => $content->all(T::FireStation)->map(fn (PublishedEntry $station): array => [...$station->data, 'checkedOn' => $station->checkedOn])->values()->all(),
            ],
            'call' => ['title' => $page->text('callTitle'), 'steps' => $page->data['callSteps'] ?? [], 'original' => $page->original['callSteps'] ?? []],
            'source' => $this->source($page),
        ];
    }

    /** @return array<string, string> */
    public function number(PublishedEntry $one): array
    {
        // Le nom français reste à côté d'une traduction pas encore relue : c'est lui qu'on entend au téléphone
        $original = (string) ($one->original['label'] ?? '');

        return array_filter([...$one->only('number', 'label', 'hint'), 'original' => $original === $one->text('label') ? '' : $original], fn (string $text): bool => $text !== '') + ['checkedOn' => $one->checkedOn];
    }

    /** @return array<string, string> d'où vient une page */
    public function source(PublishedEntry $page): array
    {
        return ['title' => $page->text('sourceTitle'), 'reference' => $page->text('sourceReference'), 'to' => $page->text('sourceTo'), 'linkText' => $page->text('sourceLinkText'), 'checkedOn' => $page->checkedOn];
    }
}
