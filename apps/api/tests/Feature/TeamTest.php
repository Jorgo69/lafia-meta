<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Entrer dans l'admin, gérer l'équipe et les rôles.
 */

declare(strict_types=1);

namespace Tests\Feature;

use App\Modules\Team\Enums\Permission;
use App\Modules\Team\Models\Role;
use App\Modules\Team\Models\User;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

final class TeamTest extends TestCase
{
    private const string PASSWORD = 'mot-de-passe-long';

    private function person(bool $active = true): User
    {
        $this->seed();

        return User::query()->create(['name' => 'Ama', 'email' => 'ama@example.com', 'password' => self::PASSWORD, 'role_id' => Role::query()->where('label', 'Responsable')->firstOrFail()->id, 'active' => $active]);
    }

    public function test_entrer_puis_sortir(): void
    {
        $this->person();
        $this->postJson('/api/v1/admin/session', ['email' => 'ama@example.com', 'password' => 'faux'])->assertUnprocessable();
        $this->assertContract('TeamUser', $this->postJson('/api/v1/admin/session', ['email' => 'ama@example.com', 'password' => self::PASSWORD]));
        $this->getJson('/api/v1/admin/session')->assertOk()->assertJsonPath('name', 'Ama')->assertJsonMissingPath('password');
        $this->deleteJson('/api/v1/admin/session')->assertNoContent();
        $this->getJson('/api/v1/admin/session')->assertUnauthorized();
    }

    public function test_un_compte_ferme_n_entre_pas(): void
    {
        $this->person(active: false);
        $this->postJson('/api/v1/admin/session', ['email' => 'ama@example.com', 'password' => self::PASSWORD])->assertUnprocessable()->assertJsonPath('message', 'Adresse ou mot de passe incorrect.');
    }

    public function test_trop_d_essais_bloquent(): void
    {
        $this->person();
        for ($try = 0; $try < 5; $try++) {
            $this->postJson('/api/v1/admin/session', ['email' => 'ama@example.com', 'password' => 'faux'])->assertUnprocessable();
        }
        $this->postJson('/api/v1/admin/session', ['email' => 'ama@example.com', 'password' => self::PASSWORD])->assertTooManyRequests();
    }

    public function test_ajouter_une_personne(): void
    {
        $this->actingAs($this->person());
        $role = Role::query()->where('label', 'Traduction')->firstOrFail();
        $new = ['name' => 'Kofi', 'email' => 'Kofi@Example.com', 'roleId' => $role->id, 'active' => true, 'password' => self::PASSWORD];
        $this->postJson('/api/v1/admin/team/users', [...$new, 'password' => 'court'])->assertUnprocessable()->assertJsonValidationErrors('password');
        $this->postJson('/api/v1/admin/team/users', $new)->assertSuccessful()->assertJsonPath('email', 'kofi@example.com');
        $this->postJson('/api/v1/admin/team/users', $new)->assertUnprocessable()->assertJsonValidationErrors('email');
        $this->assertContract('Team', $this->getJson('/api/v1/admin/team'));
        $this->deleteJson("/api/v1/admin/team/roles/{$role->id}")->assertUnprocessable();
    }

    public function test_il_reste_toujours_un_responsable(): void
    {
        $user = $this->person();
        $this->actingAs($user);
        $this->putJson("/api/v1/admin/team/users/{$user->id}", ['name' => 'Ama', 'email' => $user->email, 'roleId' => $user->role_id, 'active' => false])->assertUnprocessable();
        $this->assertTrue($user->fresh()->active, 'Le refus annule tout.');
        $this->putJson("/api/v1/admin/team/roles/{$user->role_id}", ['label' => 'Responsable', 'permissions' => [Permission::Edit->value]])->assertUnprocessable();
    }

    public function test_changer_son_mot_de_passe(): void
    {
        $user = $this->person();
        $this->actingAs($user);
        $this->putJson('/api/v1/admin/session/password', ['current' => 'faux', 'next' => 'un-nouveau-mot-long'])->assertUnprocessable();
        DB::table('sessions')->insert(['id' => 'ailleurs', 'user_id' => $user->id, 'payload' => '', 'last_activity' => time()]);
        $this->putJson('/api/v1/admin/session/password', ['current' => self::PASSWORD, 'next' => 'un-nouveau-mot-long'])->assertNoContent();
        $this->assertDatabaseMissing('sessions', ['id' => 'ailleurs']);
        $this->assertTrue(password_verify('un-nouveau-mot-long', $user->fresh()->password));
    }
}
