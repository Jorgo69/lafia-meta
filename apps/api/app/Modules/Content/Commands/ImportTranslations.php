<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Reprendre des traductions de départ dans une langue.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Shared\Bus\Command;

final readonly class ImportTranslations implements Command
{
    /** @param array<string, string> $texts traduction, par texte français */
    public function __construct(public string $language, public array $texts) {}
}
