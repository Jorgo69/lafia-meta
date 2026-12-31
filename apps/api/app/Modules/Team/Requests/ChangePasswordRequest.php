<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Ancien mot de passe et nouveau.
 */

declare(strict_types=1);

namespace App\Modules\Team\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

final class ChangePasswordRequest extends FormRequest
{
    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'current' => ['required', 'string'],
            'next' => ['required', 'string', 'different:current', Password::defaults()],
        ];
    }
}
