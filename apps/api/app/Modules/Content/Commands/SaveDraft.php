<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Enregistrer des changements sans les montrer aux visiteurs.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Shared\Bus\Command;

final readonly class SaveDraft implements Command
{
    /** @param array<string, mixed> $data */
    public function __construct(public string $entryId, public string $edition, public array $data) {}
}
