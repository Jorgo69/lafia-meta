<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Supprimer un brouillon jamais publié.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Shared\Bus\Command;

final readonly class DeleteEntry implements Command
{
    public function __construct(public string $entryId, public string $edition) {}
}
