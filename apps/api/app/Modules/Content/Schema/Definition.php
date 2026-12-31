<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Une nature de contenu : ses noms, ses champs, et si l'équipe doit confirmer l'information.
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

use App\Modules\Content\Enums\ContentType;
use JsonSerializable;

final readonly class Definition implements JsonSerializable
{
    /**
     * @param  string  $group  rubrique de l'admin
     * @param  string  $label  nom au pluriel, ou nom de l'élément unique
     * @param  list<Field>  $fields  le premier nomme l'élément dans les listes
     * @param  bool  $single  un seul élément, jamais ajouté ni retiré
     * @param  bool  $confirmed  porte une date de confirmation
     */
    public function __construct(
        public ContentType $type,
        public string $group,
        public string $label,
        public array $fields,
        public bool $single = false,
        public bool $confirmed = false,
        public string $help = '',
    ) {}

    /** @return array<string, mixed> forme lue par l'admin */
    public function jsonSerialize(): array
    {
        return ['type' => $this->type->value, 'group' => $this->group, 'label' => $this->label, 'help' => $this->help, 'single' => $this->single, 'confirmed' => $this->confirmed, 'fields' => $this->fields];
    }
}
