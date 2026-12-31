<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:57
 * @ Description: Action sur un élément : publier, retirer, abandonner un brouillon, supprimer.
 */

declare(strict_types=1);

namespace App\Modules\Content\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class ChangeEntryRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            // Ce que la personne avait sous les yeux
            'edition' => ['required', 'string'],
            'archived' => ['sometimes', 'boolean'],
        ];
    }
}
