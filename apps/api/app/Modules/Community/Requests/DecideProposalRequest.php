<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Forme d'une décision de l'équipe.
 */

declare(strict_types=1);

namespace App\Modules\Community\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class DecideProposalRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'accept' => ['required', 'boolean'],
            'text' => ['nullable', 'string', 'max:5000'],
        ];
    }
}
