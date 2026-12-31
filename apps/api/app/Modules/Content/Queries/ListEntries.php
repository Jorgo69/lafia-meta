<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Éléments d'une nature, avec recherche et filtres.
 */

declare(strict_types=1);

namespace App\Modules\Content\Queries;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\EntryStatus;
use App\Shared\Bus\Query;

final readonly class ListEntries implements Query
{
    public function __construct(public ContentType $type, public string $search = '', public ?EntryStatus $status = null, public ?bool $confirmed = null) {}
}
