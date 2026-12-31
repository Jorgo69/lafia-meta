<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Résultat d'un contrôle : contenu propre, défauts par champ.
 */

declare(strict_types=1);

namespace App\Modules\Content\DTOs;

use App\Shared\Exceptions\RuleBroken;

final readonly class CheckedContent
{
    /**
     * @param  array<string, mixed>  $data
     * @param  array<string, string>  $errors
     */
    public function __construct(public array $data, public array $errors) {}

    /**
     * @return array<string, mixed> le contenu propre
     *
     * @throws RuleBroken s'il reste un défaut
     */
    public function orFail(): array
    {
        if ($this->errors !== []) {
            throw new RuleBroken('Il reste quelque chose à corriger.', $this->errors);
        }

        return $this->data;
    }
}
