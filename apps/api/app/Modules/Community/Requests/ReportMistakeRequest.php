<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Forme d'une erreur signalée.
 */

declare(strict_types=1);

namespace App\Modules\Community\Requests;

use App\Modules\Community\Enums\CorrectionReason;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

final class ReportMistakeRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            // Une page du site, sans rien derrière
            'page' => ['required', 'string', 'max:190', 'regex:#^/[a-z0-9/-]*$#'],
            'reason' => ['required', Rule::enum(CorrectionReason::class)],
            'text' => ['nullable', 'string', 'max:1000', 'required_if:reason,other'],
            // Numéro tiré au hasard par le téléphone
            'phone' => ['required', 'uuid'],
        ];
    }
}
