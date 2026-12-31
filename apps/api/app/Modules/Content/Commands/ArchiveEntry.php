<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Retirer un élément du site, ou l'y remettre.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Shared\Bus\Command;

final readonly class ArchiveEntry implements Command
{
    public function __construct(public string $entryId, public string $edition, public bool $archived, public string $userId) {}
}
