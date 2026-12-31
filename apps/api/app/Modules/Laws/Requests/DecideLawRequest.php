<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Garder ou ignorer un texte repéré.
 */

declare(strict_types=1);

namespace App\Modules\Laws\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class DecideLawRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'keep' => ['required', 'boolean'],
        ];
    }
}
