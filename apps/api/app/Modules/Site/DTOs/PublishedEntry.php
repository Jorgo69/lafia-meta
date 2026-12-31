<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Un élément tel que le site le montre.
 */

declare(strict_types=1);

namespace App\Modules\Site\DTOs;

final readonly class PublishedEntry
{
    /**
     * @param  array<string, mixed>  $data
     * @param  bool  $translated  tous ses textes sont dans la langue demandée
     */
    public function __construct(public string $slug, public array $data, public string $checkedOn, public bool $translated) {}

    public function text(string $field): string
    {
        $value = $this->data[$field] ?? '';

        return is_string($value) ? $value : '';
    }

    /** @return array<string, mixed> quelques champs seulement */
    public function only(string ...$fields): array
    {
        return array_intersect_key($this->data, array_flip($fields));
    }
}
