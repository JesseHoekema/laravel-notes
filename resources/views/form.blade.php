<!-- resources/views/form.blade.php -->

<h1>Send a message</h1>

@if(session('success'))
  <p>{{ session('success') }}</p>
@endif

<form method="POST" action="/submit">
  @csrf

  <textarea name="message" placeholder="Your message"></textarea>
  <br><br>

  <button type="submit">Send</button>
</form>