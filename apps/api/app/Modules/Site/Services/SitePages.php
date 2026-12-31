<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Compose chaque contenu du site, dans la forme fixée par le contrat (apps/web/shared/types/content.ts).
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Site\Services;

use App\Modules\Content\Enums\ContentType as T;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Site\DTOs\PublishedEntry;
use Illuminate\Support\Collection;

final readonly class SitePages
{
    private const string RIGHTS = '/citoyen/';

    private const int RELATED = 3;

    public function __construct(private ContentVersion $version, private EmergencyPage $emergency, private SearchIndex $search, private LanguageProgress $languages) {}

    /** @return array<string, mixed>|list<mixed>|null vide : cette adresse n'existe pas */
    public function page(PublishedContent $content, string $path): ?array
    {
        [$name, $slug] = [...explode('/', $path, 2), null];

        return match (true) {
            $path === 'site' => $this->site($content),
            $path === 'home' => $this->home($content),
            $path === 'search' => $this->search->build($content),
            $path === 'citizen' => $this->citizen($content),
            $path === 'ussd' => $this->ussd($content),
            $path === 'pharmacies' => $this->pharmacies($content),
            $path === 'tips' => $this->tips($content),
            $path === 'more' => $content->single(T::More)->data,
            $path === 'offline' => $this->offline($content),
            $name === 'topics' && $slug !== null => $this->topic($content, $slug),
            $name === 'guides' && $slug !== null => $this->guide($content, $slug),
            $name === 'pages' && $slug !== null => $this->information($content, $slug),
            default => null,
        };
    }

    /** @return array<string, mixed> */
    private function site(PublishedContent $content): array
    {
        $texts = $content->single(T::Texts)->data;

        return [
            ...$content->single(T::Settings)->only('name', 'menu'),
            // Réglage plus récent que certaines bases : ouvert tant que l'équipe ne ferme pas
            'community' => (bool) ($content->single(T::Settings)->data['communityOpen'] ?? true),
            'languages' => $this->languages->build($content),
            'language' => $content->servedLanguage(),
            'emergency' => $this->emergency->build($content),
            // Objets même vides : le contrat attend des clés, pas une liste
            'texts' => ['site' => (object) ($texts['site'] ?? []), 'components' => (object) ($texts['components'] ?? [])],
            'colors' => $content->single(T::Theme)->data['colors'] ?? [],
        ];
    }

    /** @return array<string, mixed> */
    private function home(PublishedContent $content): array
    {
        $home = $content->single(T::Home);

        return [
            'seo' => ['title' => $home->text('seoTitle'), 'description' => $home->text('seoDescription')],
            ...$home->only('title', 'illustration', 'searchPlaceholder', 'topicsTitle', 'servicesTitle', 'services'),
            'topics' => $this->topics($content),
        ];
    }

    /** @return list<array<string, mixed>> */
    private function topics(PublishedContent $content): array
    {
        return $content->all(T::Topic)->map(fn (PublishedEntry $topic): array => ['to' => self::RIGHTS.$topic->slug, ...$topic->data])->values()->all();
    }

    /** @return array<string, mixed> */
    private function citizen(PublishedContent $content): array
    {
        return [...$content->single(T::Citizen)->data, 'topics' => $this->topics($content), 'laws' => $content->all(T::Law)->map(fn (PublishedEntry $law): array => $law->data)->values()->all()];
    }

    /** @return Collection<int, array{to: string, title: string, hint: string, icon: string}> */
    private function guides(PublishedContent $content, string $topic): Collection
    {
        return $content->all(T::Guide)->filter(fn (PublishedEntry $guide): bool => $guide->text('topic') === $topic)
            ->map(fn (PublishedEntry $guide): array => ['to' => self::RIGHTS."{$topic}/{$guide->slug}", ...$guide->only('title', 'hint', 'icon')])->values();
    }

    /** @return array<string, mixed>|null */
    private function topic(PublishedContent $content, string $slug): ?array
    {
        $topic = $content->find(T::Topic, $slug);

        return $topic === null ? null : ['to' => self::RIGHTS.$slug, ...$topic->data, 'guides' => $this->guides($content, $slug)->all()];
    }

    /** @return array<string, mixed>|null */
    private function guide(PublishedContent $content, string $slug): ?array
    {
        $guide = $content->find(T::Guide, $slug);
        $topic = $guide === null ? null : $content->find(T::Topic, $guide->text('topic'));
        if ($guide === null || $topic === null) {
            return null;
        }
        $address = self::RIGHTS."{$topic->slug}/{$slug}";

        return [
            'title' => $guide->text('title'),
            'illustration' => $topic->text('illustration'),
            'topic' => ['to' => self::RIGHTS.$topic->slug, 'title' => $topic->text('title')],
            'blocks' => $guide->data['blocks'],
            'original' => $guide->original['blocks'] ?? [],
            'numbers' => collect($guide->data['numbers'])->map(fn (string $number): ?PublishedEntry => $content->find(T::EmergencyNumber, $number))->filter()->map($this->emergency->number(...))->values()->all(),
            // Confirmer une fiche, c'est dire qu'un juriste l'a relue
            'verified' => $guide->checkedOn !== '',
            'sensitive' => $guide->data['sensitive'],
            'related' => $this->guides($content, $topic->slug)->reject(fn (array $other): bool => $other['to'] === $address)->take(self::RELATED)->values()->all(),
        ];
    }

    /** @return array<string, mixed> */
    private function ussd(PublishedContent $content): array
    {
        $page = $content->single(T::Ussd);
        $codes = $content->all(T::UssdCode)->groupBy(fn (PublishedEntry $code): string => $code->text('network'));

        return [
            ...$page->only('title', 'illustration'),
            'warning' => ['title' => $page->text('warningTitle'), 'text' => $page->text('warningText')],
            'networks' => $content->all(T::Network)->map(fn (PublishedEntry $network): array => [
                'value' => $network->slug,
                'label' => $network->text('label'),
                'groups' => $codes->get($network->slug, collect())->groupBy(fn (PublishedEntry $code): string => $code->text('group'))
                    ->map(fn (Collection $list, string $title): array => ['title' => $title, 'codes' => $list->map($this->code(...))->values()->all()])->values()->all(),
            ])->values()->all(),
            'source' => $this->emergency->source($page),
        ];
    }

    /** @return array<string, mixed> */
    private function code(PublishedEntry $code): array
    {
        return [...array_filter($code->only('code', 'dial'), fn (string $text): bool => $text !== ''), ...$code->only('label', 'hint'), 'checkedOn' => $code->checkedOn];
    }

    /** @return array<string, mixed> */
    private function pharmacies(PublishedContent $content): array
    {
        $page = $content->single(T::Pharmacies);

        return [
            ...$page->only('title', 'illustration'),
            'notice' => ['title' => $page->text('noticeTitle'), 'text' => $page->text('noticeText')],
            'pharmacies' => $content->all(T::Pharmacy)->map(fn (PublishedEntry $one): array => [
                ...$one->data,
                // Sans position relevée, la carte cherche le nom et le quartier
                'mapTo' => 'https://www.google.com/maps/search/?api=1&query='.rawurlencode(implode(', ', array_filter([$one->text('name'), $one->text('area'), $one->text('commune'), 'Bénin']))),
            ])->values()->all(),
            'source' => $this->emergency->source($page),
        ];
    }

    /** @return array<string, mixed> */
    private function tips(PublishedContent $content): array
    {
        $page = $content->single(T::Tips);

        return [
            ...$page->data,
            'checkedOn' => $page->checkedOn,
            'categories' => $content->all(T::TipCategory)->map(fn (PublishedEntry $one): array => ['value' => $one->slug, ...$one->data])->values()->all(),
            'tips' => $content->all(T::Tip)->map(fn (PublishedEntry $tip): array => ['id' => $tip->slug, ...$tip->only('category', 'title', 'text'), ...array_filter($tip->only('to', 'linkText'), fn (string $text): bool => $text !== ''), ...($tip->original === [] ? [] : ['original' => array_intersect_key($tip->original, ['title' => 1, 'text' => 1])])])->values()->all(),
        ];
    }

    /** @return array<string, mixed>|null */
    private function information(PublishedContent $content, string $slug): ?array
    {
        $page = $content->find(T::Page, $slug);

        return $page === null ? null : [...$page->data, 'original' => $page->original['blocks'] ?? [], 'checkedOn' => $page->checkedOn];
    }

    /** @return array{version: string, savedOn: string, paths: list<string>} */
    private function offline(PublishedContent $content): array
    {
        $version = $this->version->current();
        $under = fn (string $folder, T $type): array => $content->all($type)->keys()->map(fn (string|int $slug): string => "{$folder}/{$slug}")->all();

        // Une fiche sans sa rubrique n'a pas de page : l'annoncer bloquerait la mise à jour de tous les téléphones
        $guides = $content->all(T::Guide)->filter(fn (PublishedEntry $guide): bool => $content->find(T::Topic, $guide->text('topic')) !== null)->keys()->map(fn (string|int $slug): string => "guides/{$slug}")->all();

        return ['version' => (string) $version['number'], 'savedOn' => $version['day'], 'paths' => ['site', 'home', 'search', 'citizen', 'ussd', 'pharmacies', 'tips', 'more', ...$under('topics', T::Topic), ...$guides, ...$under('pages', T::Page)]];
    }
}
