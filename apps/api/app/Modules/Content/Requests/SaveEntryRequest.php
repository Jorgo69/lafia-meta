<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Contenu d'un élément ; ses champs sont contrôlés par ContentChecker.
 */

declare(strict_types=1);

namespace App\Modules\Content\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class SaveEntryRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'edition' => ['required', 'string'],
            'data' => ['required', 'array'],
        ];
    }
}
