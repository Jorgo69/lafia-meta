<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Quels textes montrer à qui veut aider.
 */

declare(strict_types=1);

namespace App\Modules\Community\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class TextsToHelpRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'language' => ['required', 'string', 'max:12'],
            'skip' => ['sometimes', 'integer', 'min:0', 'max:5000'],
        ];
    }
}
