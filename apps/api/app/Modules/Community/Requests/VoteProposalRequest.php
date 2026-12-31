<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 21:45
 * @ Description: Forme d'un avis.
 */

declare(strict_types=1);

namespace App\Modules\Community\Requests;

use Illuminate\Foundation\Http\FormRequest;

final class VoteProposalRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'agrees' => ['required', 'boolean'],
            // Numéro tiré au hasard par le téléphone
            'phone' => ['required', 'uuid'],
        ];
    }
}
