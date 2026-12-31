<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Donne le contenu au site public. Lecture seule, sans compte ni trace de la personne.
 */

declare(strict_types=1);

namespace App\Modules\Site\Controllers;

use App\Modules\Site\Queries\ReadSite;
use App\Shared\Bus\Bus;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

final readonly class SiteController
{
    /** Une minute de mémoire en chemin, puis une réponse « rien de neuf » de quelques octets. */
    private const string CACHE = 'public, max-age=60';

    public function __construct(private Bus $bus) {}

    public function __invoke(Request $request, string $path): Response
    {
        $json = $this->bus->ask(new ReadSite($path, $request->string('language')->toString()));
        abort_if($json === null, 404);
        $response = new Response($json, 200, ['Content-Type' => 'application/json', 'Cache-Control' => self::CACHE]);
        $response->setEtag(hash('xxh128', $json));
        $response->isNotModified($request);

        return $response;
    }
}
