<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Éléments à confirmer, ou à ne plus confirmer.
 */

declare(strict_types=1);

namespace App\Modules\Content\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class ConfirmEntriesRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'editions' => ['required', 'array', 'max:500'],
            'editions.*' => ['required', 'string'],
            'confirmed' => ['required', 'boolean'],
        ];
    }
}
