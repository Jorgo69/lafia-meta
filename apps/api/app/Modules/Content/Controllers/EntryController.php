<?php

/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 19:36
 * @ Description: Éléments de contenu : lister, écrire, publier, confirmer, ranger.
 */

declare(strict_types=1);

namespace App\Modules\Content\Controllers;

use App\Modules\Content\Commands\ArchiveEntry;
use App\Modules\Content\Commands\ConfirmEntries;
use App\Modules\Content\Commands\CreateEntry;
use App\Modules\Content\Commands\DeleteEntry;
use App\Modules\Content\Commands\DropDraft;
use App\Modules\Content\Commands\PublishEntry;
use App\Modules\Content\Commands\ReorderEntries;
use App\Modules\Content\Commands\SaveDraft;
use App\Modules\Content\Enums\ContentType;
use App\Modules\Content\Enums\EntryStatus;
use App\Modules\Content\Models\Entry;
use App\Modules\Content\Queries\FindEntry;
use App\Modules\Content\Queries\ListEntries;
use App\Modules\Content\Requests\ChangeEntryRequest;
use App\Modules\Content\Requests\ConfirmEntriesRequest;
use App\Modules\Content\Requests\CreateEntryRequest;
use App\Modules\Content\Requests\ListEntriesRequest;
use App\Modules\Content\Requests\ReorderEntriesRequest;
use App\Modules\Content\Requests\SaveEntryRequest;
use App\Modules\Content\Resources\EntryResource;
use App\Modules\Content\Resources\EntryRow;
use App\Modules\Content\Services\EntryAccess;
use App\Shared\Bus\Bus;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;

final readonly class EntryController
{
    public function __construct(private Bus $bus, private EntryAccess $access) {}

    public function index(ListEntriesRequest $request): AnonymousResourceCollection
    {
        $confirmed = $request->validated('confirmed') === null ? null : $request->boolean('confirmed');

        return EntryRow::collection($this->bus->ask(new ListEntries($request->enum('type', ContentType::class), $request->validated('search') ?? '', $request->enum('status', EntryStatus::class), $confirmed)));
    }

    public function show(string $entry): EntryResource
    {
        return new EntryResource($this->bus->ask(new FindEntry($entry)));
    }

    public function store(CreateEntryRequest $request): EntryResource
    {
        $type = $request->enum('type', ContentType::class);
        $this->access->check($request->user(), $type);

        return $this->show($this->bus->run(new CreateEntry($type, $request->validated('data'), $request->user()->id))->id);
    }

    public function update(SaveEntryRequest $request, Entry $entry): EntryResource
    {
        $this->access->check($request->user(), $entry->type);
        $this->bus->run(new SaveDraft($entry->id, $request->validated('edition'), $request->validated('data')));

        return $this->show($entry->id);
    }

    public function dropDraft(ChangeEntryRequest $request, Entry $entry): EntryResource
    {
        $this->access->check($request->user(), $entry->type);
        $this->bus->run(new DropDraft($entry->id, $request->validated('edition')));

        return $this->show($entry->id);
    }

    public function publish(ChangeEntryRequest $request, Entry $entry): EntryResource
    {
        $this->access->check($request->user(), $entry->type);
        $this->bus->run(new PublishEntry($entry->id, $request->validated('edition'), $request->user()->id));

        return $this->show($entry->id);
    }

    public function archive(ChangeEntryRequest $request, Entry $entry): EntryResource
    {
        $this->access->check($request->user(), $entry->type);
        $this->bus->run(new ArchiveEntry($entry->id, $request->validated('edition'), $request->boolean('archived'), $request->user()->id));

        return $this->show($entry->id);
    }

    public function destroy(ChangeEntryRequest $request, Entry $entry): Response
    {
        $this->access->check($request->user(), $entry->type);
        $this->bus->run(new DeleteEntry($entry->id, $request->validated('edition')));

        return new Response(status: 204);
    }

    public function confirm(ConfirmEntriesRequest $request): JsonResponse
    {
        return new JsonResponse(['count' => $this->bus->run(new ConfirmEntries($request->validated('editions'), $request->boolean('confirmed'), $request->user()->id))]);
    }

    public function reorder(ReorderEntriesRequest $request): Response
    {
        $type = $request->enum('type', ContentType::class);
        $this->access->check($request->user(), $type);
        $this->bus->run(new ReorderEntries($type, $request->validated('ids')));

        return new Response(status: 204);
    }
}
