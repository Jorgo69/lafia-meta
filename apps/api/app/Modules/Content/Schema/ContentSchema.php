<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Toutes les natures de contenu. Ajouter un champ ici suffit : l'admin, le contrôle et la traduction suivent.
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

use App\Modules\Content\Enums\ContentType;

final class ContentSchema
{
    /** @var array<string, Definition> */
    private array $definitions = [];

    public function __construct()
    {
        foreach ([...ServiceDefinitions::all(), ...SiteDefinitions::all()] as $definition) {
            $this->definitions[$definition->type->value] = $definition;
        }
    }

    public function of(ContentType $type): Definition
    {
        return $this->definitions[$type->value];
    }

    /** @return list<Definition> dans l'ordre du menu de l'admin */
    public function all(): array
    {
        return array_values($this->definitions);
    }
}
