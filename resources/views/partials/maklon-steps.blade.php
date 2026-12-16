<ol class="ph-steps">
    @foreach (config('besuki.maklon_steps') as $step)
        <li>
            <h3>{{ $step['title'] }}</h3>
            <p>{{ $step['text'] }}</p>
        </li>
    @endforeach
</ol>
