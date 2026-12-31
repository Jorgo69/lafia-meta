<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Lit la liste des lois du Secrétariat général du gouvernement. Une page qui ne ressemble plus à ce qu'on attend est une erreur, jamais une liste vide passée sous silence.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Services;

use DOMDocument;
use DOMElement;
use DOMXPath;
use Illuminate\Http\Client\Factory;
use Illuminate\Support\Str;
use RuntimeException;

final readonly class OfficialLawList
{
    private const int TIMEOUT_SECONDS = 30;

    private const array MONTHS = ['janv' => 'janvier', 'fév' => 'février', 'fevr' => 'février', 'févr' => 'février', 'mars' => 'mars', 'avr' => 'avril', 'mai' => 'mai', 'juin' => 'juin', 'juil' => 'juillet', 'août' => 'août', 'aout' => 'août', 'sept' => 'septembre', 'sep' => 'septembre', 'oct' => 'octobre', 'nov' => 'novembre', 'déc' => 'décembre', 'dec' => 'décembre'];

    public function __construct(private Factory $http) {}

    /**
     * @param  string  $url  page de liste du site officiel
     * @return list<array{reference: string, title: string, url: string}>
     */
    public function fetch(string $url): array
    {
        $laws = $this->read($this->http->timeout(self::TIMEOUT_SECONDS)->get($url)->throw()->body(), $url);
        if ($laws === []) {
            throw new RuntimeException("Aucune loi lue sur {$url} : la page a sans doute changé.");
        }

        return $laws;
    }

    /** @return list<array{reference: string, title: string, url: string}> */
    public function read(string $html, string $url): array
    {
        $page = new DOMDocument;
        @$page->loadHTML('<?xml encoding="utf-8"?>'.$html, LIBXML_NONET);
        $search = new DOMXPath($page);
        $origin = parse_url($url, PHP_URL_SCHEME).'://'.parse_url($url, PHP_URL_HOST);
        $laws = [];
        foreach ($search->query('//a[contains(concat(" ", @class, " "), " doc-title ")]') ?: [] as $link) {
            $path = $link instanceof DOMElement ? $link->getAttribute('href') : '';
            // Seulement une page du même site : l'adresse finira sur le nôtre
            if (preg_match('#^/doc/[\w-]+/?$#', $path) !== 1) {
                continue;
            }
            $text = $search->query('ancestor::div[1]//p[contains(@class, "doc-desc")]', $link);
            $laws[] = ['reference' => $this->reference($link->textContent), 'title' => Str::ucfirst(Str::squish($text === false ? '' : (string) $text->item(0)?->textContent)), 'url' => $origin.$path];
        }

        return $laws;
    }

    /** « Loi N° 2026-18 du 10 nov. 2026 » devient « Loi n° 2026-18 du 10 novembre 2026 ». */
    private function reference(string $text): string
    {
        $clean = str_replace('N°', 'n°', Str::squish($text));

        return (string) preg_replace_callback('/(\d{1,2}|1er) (\p{L}+)\.? (\d{4})$/u', fn (array $date): string => ltrim($date[1], '0').' '.(self::MONTHS[Str::lower($date[2])] ?? $date[2])." {$date[3]}", $clean);
    }
}
