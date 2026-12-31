<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Natures de contenu du site. Leurs champs sont décrits dans Schema/.
 */

declare(strict_types=1);

namespace App\Modules\Content\Enums;

enum ContentType: string
{
    case Settings = 'settings';
    case Language = 'language';
    case Theme = 'theme';
    case Texts = 'texts';
    case Home = 'home';
    case More = 'more';
    case Page = 'page';
    case Emergency = 'emergency';
    case EmergencyGroup = 'emergency-group';
    case EmergencyNumber = 'emergency-number';
    case FireStation = 'fire-station';
    case Citizen = 'citizen';
    case Topic = 'topic';
    case Guide = 'guide';
    case Law = 'law';
    case Ussd = 'ussd';
    case Network = 'network';
    case UssdCode = 'ussd-code';
    case Pharmacies = 'pharmacies';
    case Pharmacy = 'pharmacy';
    case Tips = 'tips';
    case TipCategory = 'tip-category';
    case Tip = 'tip';
}
