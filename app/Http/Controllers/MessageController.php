<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Message;

class MessageController extends Controller
{
    // Show form
    public function index()
    {
        return view('form');
    }

    // Handle form submit
    public function store(Request $request)
    {
        $request->validate([
            'message' => 'required'
        ]);

        Message::create([
            'message' => $request->message
        ]);

        return redirect('/')->with('success', 'Message saved!');
    }

    // Show all messages
    public function all()
    {
        $messages = Message::latest()->get();

        return view('messages', [
            'messages' => $messages
        ]);
    }

    public function destroy($id)
    {
        $message = Message::findOrFail($id);
        $message->delete();

        return redirect('/messages')->with('success', 'Message deleted!');
    }
}