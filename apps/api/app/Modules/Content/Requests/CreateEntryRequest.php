<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Nature et contenu d'un nouvel élément.
 */

declare(strict_types=1);

namespace App\Modules\Content\Requests;

use App\Modules\Content\Enums\ContentType;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class CreateEntryRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'type' => ['required', Rule::enum(ContentType::class)],
            'data' => ['required', 'array'],
        ];
    }
}
