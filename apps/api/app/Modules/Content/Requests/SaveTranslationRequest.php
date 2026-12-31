<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Traduction d'un texte.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

declare(strict_types=1);

namespace App\Modules\Content\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class SaveTranslationRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'language' => ['required', 'string', 'max:12'],
            'path' => ['required', 'string', 'max:190'],
            'source' => ['required', 'string', 'max:5000'],
            'text' => ['present', 'nullable', 'string', 'max:5000'],
            'validated' => ['required', 'boolean'],
            'shown' => ['sometimes', 'boolean'],
        ];
    }
}
