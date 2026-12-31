<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Langue et filtres des textes à traduire.
 */

declare(strict_types=1);

namespace App\Modules\Content\Requests;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\TextStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class ListTextsRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'language' => ['required', 'string', 'max:12'],
            'type' => ['nullable', Rule::enum(ContentType::class)],
            'status' => ['nullable', Rule::enum(TextStatus::class)],
        ];
    }
}
