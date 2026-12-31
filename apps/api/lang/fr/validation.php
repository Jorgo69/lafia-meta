<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Refus lus par l'équipe, en mots simples.
 */

declare(strict_types=1);

return [
    'required' => 'Remplis ce champ.',
    'email' => 'Il manque quelque chose. Exemple : nom@gmail.com',
    'unique' => 'Déjà pris.',
    'exists' => 'N\'existe pas ou plus.',
    'enum' => 'Choix inconnu.',
    'uuid' => 'Repère illisible.',
    'boolean' => 'Réponds par oui ou non.',
    'array' => 'Liste attendue.',
    'string' => 'Texte attendu.',
    'distinct' => 'Écrit deux fois.',
    'different' => 'Choisis-en un nouveau.',
    'present' => 'Remplis ce champ.',
    'max' => ['string' => 'C\'est trop long : :max caractères au plus.', 'array' => 'Trop d\'éléments : :max au plus.'],
    'min' => ['string' => 'C\'est trop court : :min caractères au moins.'],
];
