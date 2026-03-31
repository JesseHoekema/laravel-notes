<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('dashboard');
});

Route::get('/dashboard', [App\Http\Controllers\NoteController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::get('/community', [App\Http\Controllers\CommunityController::class, 'index'])->name('community.index');

Route::get('/notes/{note}', [App\Http\Controllers\NoteController::class, 'show'])->name('notes.show');

Route::resource('notes', App\Http\Controllers\NoteController::class)
    ->only(['store', 'update', 'destroy'])
    ->middleware(['auth', 'verified']);

Route::middleware('auth')->group(function () {
    Route::post('/notes/{note}/edit-requests', [App\Http\Controllers\EditRequestController::class, 'store'])->name('edit-requests.store');
    Route::patch('/edit-requests/{editRequest}/accept', [App\Http\Controllers\EditRequestController::class, 'accept'])->name('edit-requests.accept');
    Route::delete('/edit-requests/{editRequest}/reject', [App\Http\Controllers\EditRequestController::class, 'reject'])->name('edit-requests.reject');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
