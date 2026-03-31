<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CommunityController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->query('search');

        $notes = Note::with('user')
            ->where('visibility', 'public')
            ->when($search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                      ->orWhere('content', 'like', "%{$search}%");
                });
            })
            ->latest()
            ->get();

        return Inertia::render('Community/Index', [
            'notes' => $notes,
            'filters' => $request->only(['search']),
        ]);
    }
}
