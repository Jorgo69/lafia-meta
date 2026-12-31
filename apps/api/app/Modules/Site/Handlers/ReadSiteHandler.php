<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Rend un contenu, gardé en mémoire tant que rien ne change.
 */

declare(strict_types=1);

namespace App\Modules\Site\Handlers;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Services\ContentVersion;
use App\Modules\Site\Queries\ReadSite;
use App\Modules\Site\Services\PublishedContent;
use App\Modules\Site\Services\SitePages;
use Illuminate\Contracts\Cache\Repository;
use Illuminate\Support\Carbon;

final readonly class ReadSiteHandler
{
    private const int KEPT_HOURS = 24;

    public function __construct(private ContentVersion $version, private PublishedContent $content, private SitePages $pages, private Repository $cache) {}

    /** @return string|null la réponse déjà écrite en JSON ; vide : rien à cette adresse */
    public function handle(ReadSite $query): ?string
    {
        // Le numéro de version dans la clé : une publication se voit tout de suite, sans rien effacer
        $language = $this->known($query->language);
        $key = "site:{$this->version->current()['number']}:{$language}:{$query->path}";
        $kept = $this->cache->get($key);
        if (is_string($kept)) {
            return $kept;
        }
        $page = $this->pages->page($this->content->open($language), $query->path);
        if ($page === null) {
            return null;
        }
        $json = json_encode($page, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
        $this->cache->put($key, $json, Carbon::now()->addHours(self::KEPT_HOURS));

        return $json;
    }

    /** Une langue inventée vaut l'original : elle ne doit pas remplir la mémoire. */
    private function known(string $language): string
    {
        return Entry::query()->where('type', ContentType::Language)->where('slug', $language)->where('archived', false)->exists() ? $language : '';
    }
}
