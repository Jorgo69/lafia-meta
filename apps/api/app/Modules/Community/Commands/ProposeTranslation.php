<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Un visiteur traduit un texte du site.
 */

declare(strict_types=1);

namespace App\Modules\Community\Commands;

use App\Shared\Bus\Command;

final readonly class ProposeTranslation implements Command
{
    public function __construct(public string $entryId, public string $language, public string $path, public string $source, public string $text, public string $voter) {}
}
