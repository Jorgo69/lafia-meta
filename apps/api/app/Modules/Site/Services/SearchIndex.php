<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Tout ce que la recherche peut ouvrir. Le tri se fait dans le téléphone : ce que la personne cherche n'arrive jamais ici.
 */

declare(strict_types=1);

namespace App\Modules\Site\Services;

use App\Modules\Content\Enums\ContentType as T;
use App\Modules\Site\DTOs\PublishedEntry;

final class SearchIndex
{
    /** @return list<array<string, string>> */
    public function build(PublishedContent $content): array
    {
        $topics = $content->all(T::Topic);
        $guides = $topics->flatMap(fn (PublishedEntry $topic) => $content->all(T::Guide)->filter(fn (PublishedEntry $guide): bool => $guide->text('topic') === $topic->slug)
            ->map(fn (PublishedEntry $guide): array => ['value' => "/citoyen/{$topic->slug}/{$guide->slug}", 'label' => $guide->text('title'), 'hint' => $topic->text('title'), ...$guide->only('icon', 'keywords')]));
        $about = collect($content->single(T::More)->data['groups'] ?? [])->flatMap(fn (array $group): array => $group['links'])->filter(fn (array $link): bool => str_starts_with($link['to'], '/plus/'));

        return [
            $this->emergency($content),
            ...$guides->values(),
            ...$topics->map(fn (PublishedEntry $topic): array => ['value' => "/citoyen/{$topic->slug}", 'label' => $topic->text('title'), 'hint' => $topic->text('hint'), 'icon' => 'scale'])->values(),
            ...$about->map($this->link(...))->values(),
            ...collect($content->single(T::Home)->data['services'] ?? [])->map($this->link(...)),
        ];
    }

    /** @return array<string, string> les numéros eux-mêmes et leurs services mènent aussi à la page */
    private function emergency(PublishedContent $content): array
    {
        $page = $content->single(T::Emergency);
        $numbers = $content->all(T::EmergencyNumber)->map(fn (PublishedEntry $one): string => "{$one->text('number')} {$one->text('label')} {$one->text('hint')}")->implode(' ');

        return ['value' => '/urgences', 'label' => $page->text('title'), 'icon' => 'phone', 'keywords' => trim("{$page->text('keywords')} {$numbers}")];
    }

    /**
     * @param  array<string, string>  $link
     * @return array<string, string>
     */
    private function link(array $link): array
    {
        return ['value' => $link['to'], 'label' => $link['title'], 'hint' => $link['hint'], 'icon' => $link['icon']];
    }
}
