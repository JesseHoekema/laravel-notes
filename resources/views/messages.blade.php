@foreach($messages as $message)
    <div style="margin-bottom: 1rem; border: 1px solid #ccc; padding: 0.5rem;">
        <p>{{ $message->message }}</p>
        <small>{{ $message->created_at->diffForHumans() }}</small>

        <form action="{{ route('messages.destroy', $message->id) }}" method="POST" style="display:inline;">
            @csrf
            @method('DELETE')
            <button type="submit" onclick="return confirm('Are you sure?')">Delete</button>
        </form>
    </div>
@endforeach     