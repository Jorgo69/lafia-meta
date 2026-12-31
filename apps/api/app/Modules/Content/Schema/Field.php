<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un champ : son nom, sa nature, ce que l'équipe lit au-dessus. Le contrôle, le formulaire et la traduction en découlent.
 */

declare(strict_types=1);

namespace App\Modules\Content\Schema;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\FieldKind;
use JsonSerializable;

final readonly class Field implements JsonSerializable
{
    /**
     * @param  array<string, string>  $options  valeur => mot lu, pour un choix
     * @param  list<Field>  $fields  champs de chaque ligne, pour des lignes
     */
    private function __construct(
        public string $name,
        public FieldKind $kind,
        public string $label,
        public string $help = '',
        public bool $required = true,
        public bool $translated = false,
        public ?ContentType $of = null,
        public array $options = [],
        public array $fields = [],
    ) {}

    /** Texte court, traduit. */
    public static function text(string $name, string $label, string $help = '', bool $required = true): self
    {
        return new self($name, FieldKind::Text, $label, $help, $required, translated: true);
    }

    /** Texte de plusieurs lignes, traduit. */
    public static function long(string $name, string $label, string $help = '', bool $required = true): self
    {
        return new self($name, FieldKind::LongText, $label, $help, $required, translated: true);
    }

    /** Phrases en liste, traduites. */
    public static function lines(string $name, string $label, string $help = ''): self
    {
        return new self($name, FieldKind::Lines, $label, $help, required: false, translated: true);
    }

    /** Nom propre, référence : le même dans toutes les langues. */
    public static function name(string $name, string $label, string $help = '', bool $required = true): self
    {
        return new self($name, FieldKind::Text, $label, $help, $required);
    }

    /** Toute autre nature simple. */
    public static function of(FieldKind $kind, string $name, string $label, string $help = '', bool $required = true): self
    {
        return new self($name, $kind, $label, $help, $required);
    }

    /** Un ou plusieurs éléments d'une autre nature. */
    public static function link(ContentType $of, string $name, string $label, string $help = '', bool $required = true, bool $many = false): self
    {
        return new self($name, $many ? FieldKind::References : FieldKind::Reference, $label, $help, $required, of: $of);
    }

    /** @param list<Field> $fields */
    public static function rows(string $name, string $label, array $fields, string $help = '', bool $required = true): self
    {
        return new self($name, FieldKind::Rows, $label, $help, $required, fields: $fields);
    }

    /** @return array<string, mixed> forme lue par l'admin */
    public function jsonSerialize(): array
    {
        return ['name' => $this->name, 'kind' => $this->kind->value, 'label' => $this->label, 'help' => $this->help, 'required' => $this->required,
            'translated' => $this->translated, 'of' => $this->of?->value, 'fields' => $this->fields];
    }
}
