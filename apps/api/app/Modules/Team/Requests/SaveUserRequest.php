<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Une personne de l'équipe. Le mot de passe n'est obligatoire que pour une nouvelle.
 */

declare(strict_types=1);

namespace App\Modules\Team\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;

final class SaveUserRequest extends FormRequest
{
    /** Une adresse s'écrit toujours en minuscules : « Ama@ » et « ama@ » sont la même personne. */
    protected function prepareForValidation(): void
    {
        $this->merge(['email' => $this->string('email')->lower()->trim()->toString()]);
    }

    /** @return array<string, mixed> */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($this->route('user'))],
            'roleId' => ['required', 'uuid', Rule::exists('roles', 'id')],
            'active' => ['required', 'boolean'],
            'password' => [$this->route('user') === null ? 'required' : 'nullable', 'string', Password::defaults()],
        ];
    }
}
