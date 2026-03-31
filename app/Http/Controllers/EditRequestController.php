<?php

namespace App\Http\Controllers;

use App\Models\Note;
use App\Models\EditRequest as NoteEditRequest;
use Illuminate\Http\Request;

class EditRequestController extends Controller
{
    public function store(Request $request, Note $note)
    {
        $validated = $request->validate([
            'suggested_content' => 'required|string',
        ]);

        $note->editRequests()->create([
            'user_id' => $request->user()->id,
            'suggested_content' => $validated['suggested_content'],
            'status' => 'pending',
        ]);

        return back()->with('success', 'Edit request submitted!');
    }

    public function accept(Request $request, NoteEditRequest $editRequest)
    {
        $note = $editRequest->note;

        if ($note->user_id !== $request->user()->id) {
            abort(403);
        }

        $note->update(['content' => $editRequest->suggested_content]);
        
        $editRequest->update(['status' => 'accepted']);
        $note->editRequests()->where('id', '!=', $editRequest->id)->where('status', 'pending')->update(['status' => 'rejected']);

        return back()->with('success', 'Edit accepted!');
    }

    public function reject(Request $request, NoteEditRequest $editRequest)
    {
        $note = $editRequest->note;

        if ($note->user_id !== $request->user()->id) {
            abort(403);
        }

        $editRequest->update(['status' => 'rejected']);

        return back()->with('success', 'Edit rejected.');
    }
}
