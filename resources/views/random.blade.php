<h1>🎲 Random Message</h1>

@if($message)
    <p>{{ $message->message }}</p>
@else
    <p>No messages found.</p>
@endif

<a href="/random">Get another random message</a>