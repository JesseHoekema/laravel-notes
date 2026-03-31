<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\Note;
use Inertia\Inertia;

class NoteController extends Controller
{
    public function index(Request $request)
    {
        return Inertia::render('Dashboard', [
            // only get the user's notes for the dashboard
            'notes' => $request->user()->notes()->latest()->get()
        ]);
    }

    public function show(Request $request, Note $note)
    {
        // If private, only the owner can see it.
        $isOwner = $request->user()?->id === $note->user_id;

        if (!$isOwner && $note->visibility === 'private') {
            abort(404);
        }

        return Inertia::render('Notes/Show', [
            'note' => $note->load('user', 'editRequests.user'),
            'canEdit' => $isOwner,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'visibility' => 'nullable|in:private,public,unlisted',
        ]);

        $note = $request->user()->notes()->create($validated);

        return redirect()->route('notes.show', $note);
    }

    public function update(Request $request, Note $note)
    {
        if ($note->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|string',
            'visibility' => 'nullable|in:private,public,unlisted',
        ]);

        $note->update($validated);

        return redirect()->route('notes.show', $note);
    }

    public function destroy(Request $request, Note $note)
    {
        if ($note->user_id !== $request->user()->id) {
            abort(403);
        }

        $note->delete();

        return redirect()->route('dashboard');
    }
}
