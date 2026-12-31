<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Une règle du métier empêche l'action (« ce rôle sert encore »). Le texte est montré tel quel à l'équipe.
 */

declare(strict_types=1);

namespace App\Shared\Exceptions;

use Illuminate\Http\JsonResponse;
use RuntimeException;

final class RuleBroken extends RuntimeException
{
    /** @param array<string, string> $errors défaut par champ (« blocks.0.title ») */
    public function __construct(string $message, public readonly array $errors = [])
    {
        parent::__construct($message);
    }

    /** Réponse lue par l'admin : un message, et les champs en cause. */
    public function render(): JsonResponse
    {
        return new JsonResponse(['message' => $this->getMessage(), 'errors' => (object) $this->errors], 422);
    }

    /** Une règle refusée n'est pas une panne : rien dans le journal d'erreurs. */
    public function report(): bool
    {
        return true;
    }
}
