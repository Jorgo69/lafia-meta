<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Changer l'ordre des éléments d'une même nature.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Modules\Content\Enums\ContentType;
use App\Shared\Bus\Command;

final readonly class ReorderEntries implements Command
{
    /** @param list<string> $entryIds tous les éléments, dans le nouvel ordre */
    public function __construct(public ContentType $type, public array $entryIds) {}
}
