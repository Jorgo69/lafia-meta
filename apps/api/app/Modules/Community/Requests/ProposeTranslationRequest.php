<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Forme d'une traduction proposée.
 */

declare(strict_types=1);

namespace App\Modules\Community\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class ProposeTranslationRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'entryId' => ['required', 'uuid'],
            'language' => ['required', 'string', 'max:12'],
            'path' => ['required', 'string', 'max:190'],
            'source' => ['required', 'string', 'max:5000'],
            'text' => ['required', 'string', 'max:5000'],
            // Numéro tiré au hasard par le téléphone
            'phone' => ['required', 'uuid'],
        ];
    }
}
