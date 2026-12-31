<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Trouve tous les textes à traduire d'un contenu, et y replace leurs traductions. Un bloc est repéré par son nom, pas par son rang : le déplacer ne perd pas la traduction.
 */

declare(strict_types=1);

namespace App\Modules\Content\Services;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\FieldKind as K;
use App\Modules\Content\Schema\BlockDefinitions;
use App\Modules\Content\Schema\Definition;
use App\Modules\Content\Schema\Field;
use App\Modules\Content\Schema\OriginalTexts;

final readonly class TranslatableTexts
{
    public function __construct(private OriginalTexts $originals) {}

    /**
     * @param  array<string, mixed>  $data
     * @return array<string, array{label: string, text: string}> textes non vides, par adresse
     */
    public function list(Definition $definition, array $data): array
    {
        $found = [];
        $this->walk($definition->fields, $this->complete($definition, $data), '', '', function (string $path, string $label, string $text) use (&$found): string {
            $found[$path] = ['label' => $label, 'text' => $text];

            return $text;
        });

        return $found;
    }

    /**
     * @param  array<string, mixed>  $data
     * @param  array<string, string>  $translations  par adresse ; un texte absent garde l'original
     * @return array<string, mixed>
     */
    public function apply(Definition $definition, array $data, array $translations): array
    {
        return $this->walk($definition->fields, $this->complete($definition, $data), '', '', fn (string $path, string $label, string $text): string => $translations[$path] ?? $text);
    }

    /**
     * Les boutons et messages vivent dans le code du site : sans cet ajout, seuls ceux déjà changés se traduiraient.
     *
     * @param  array<string, mixed>  $data
     * @return array<string, mixed>
     */
    private function complete(Definition $definition, array $data): array
    {
        return $definition->type === ContentType::Texts ? $this->originals->toTranslate($data) : $data;
    }

    /**
     * @param  list<Field>  $fields
     * @param  array<string, mixed>  $data
     * @param  callable(string, string, string): string  $visit  reçoit l'adresse, le nom lisible et le texte
     * @return array<string, mixed>
     */
    private function walk(array $fields, array $data, string $path, string $name, callable $visit): array
    {
        foreach ($fields as $field) {
            $value = $data[$field->name] ?? null;
            [$here, $label] = [$path.$field->name, $name.$field->label];
            if (is_string($value)) {
                $data[$field->name] = $field->translated && $value !== '' ? $visit($here, $label, $value) : $value;
            } elseif (is_array($value)) {
                $data[$field->name] = $this->nested($field, $value, $here, $label, $visit);
            }
        }

        return $data;
    }

    /**
     * @param  array<int|string, mixed>  $value
     * @param  callable(string, string, string): string  $visit
     * @return array<int|string, mixed>
     */
    private function nested(Field $field, array $value, string $path, string $label, callable $visit): array
    {
        foreach ($value as $key => $item) {
            $rank = is_int($key) ? $key + 1 : $key;
            $value[$key] = match ($field->kind) {
                K::Lines => $item === '' || ! $field->translated ? $item : $visit("{$path}.{$key}", "{$label} {$rank}", $item),
                K::Map => $visit("{$path}.{$key}", $label, $item),
                K::Rows => $this->walk($field->fields, $item, "{$path}.{$key}.", "{$label} {$rank}, ", $visit),
                K::Blocks => $this->walk(BlockDefinitions::all()[$item['kind']] ?? [], $item, "{$path}.#{$item['id']}.", "Bloc {$rank}, ", $visit),
                default => $item,
            };
        }

        return $value;
    }
}
