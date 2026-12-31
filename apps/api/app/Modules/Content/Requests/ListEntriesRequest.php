<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Nature, recherche et filtres d'une liste.
 */

declare(strict_types=1);

namespace App\Modules\Content\Requests;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\EntryStatus;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class ListEntriesRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'type' => ['required', Rule::enum(ContentType::class)],
            'search' => ['nullable', 'string', 'max:200'],
            'status' => ['nullable', Rule::enum(EntryStatus::class)],
            'confirmed' => ['nullable', 'boolean'],
        ];
    }
}
