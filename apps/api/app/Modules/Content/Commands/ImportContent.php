<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Remplir une base vide avec les contenus de départ.
 */

declare(strict_types=1);

namespace App\Modules\Content\Commands;

use App\Modules\Content\Enums\ContentType;
use App\Shared\Bus\Command;

final readonly class ImportContent implements Command
{
    /** @param list<array{slug: string, checkedOn: string, data: array<string, mixed>}> $rows */
    public function __construct(public ContentType $type, public array $rows) {}
}
