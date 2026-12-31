<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Base des tests : base vide en mémoire, contenus de départ, personnes de l'équipe, contrôle du contrat.
 */

declare(strict_types=1);

namespace Tests;

use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Models\Entry;
use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\Role;
use App\Modules\Team\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Testing\TestResponse;
use Opis\JsonSchema\Errors\ErrorFormatter;
use Opis\JsonSchema\Validator;

abstract class TestCase extends BaseTestCase
{
    use RefreshDatabase;

    protected bool $seed = true;

    /** @var class-string */
    protected string $seeder = ContentSeeder::class;

    /** Connecte une personne qui a ces droits (tous, sans précision). */
    protected function signIn(Permission ...$permissions): User
    {
        $role = Role::query()->create(['label' => 'Rôle '.uniqid(), 'permissions' => array_column($permissions ?: Permission::cases(), 'value')]);
        $user = User::query()->create(['name' => 'Personne', 'email' => uniqid().'@example.com', 'password' => 'mot-de-passe-long', 'role_id' => $role->id, 'active' => true]);
        $this->actingAs($user->load('role'));

        return $user;
    }

    protected function entry(ContentType $type, string $slug): Entry
    {
        return Entry::query()->where('type', $type)->where('slug', $slug)->firstOrFail();
    }

    /** Édition actuelle, comme si la page venait d'être rechargée. */
    protected function edition(string $id): string
    {
        return Entry::query()->findOrFail($id)->edition();
    }

    /** La réponse a exactement la forme promise dans contract/openapi.json. */
    protected function assertContract(string $name, TestResponse $response, bool $list = false): void
    {
        $response->assertOk();
        $contract = json_decode(str_replace('#/components/schemas/', '#/$defs/', (string) file_get_contents(base_path('contract/openapi.json'))));
        $schema = (object) ['$defs' => $contract->components->schemas, ...($list ? ['type' => 'array', 'items' => (object) ['$ref' => "#/\$defs/{$name}"]] : ['$ref' => "#/\$defs/{$name}"])];
        $result = (new Validator)->validate(json_decode((string) $response->getContent()), $schema);
        $error = $result->error();
        $this->assertTrue($result->isValid(), $name.' : '.($error === null ? '' : (string) json_encode((new ErrorFormatter)->format($error), JSON_UNESCAPED_UNICODE)));
    }
}
