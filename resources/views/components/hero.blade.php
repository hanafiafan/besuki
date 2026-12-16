@props(['title', 'lead' => null])
<section class="hero">
    <div class="wrap">
        <h1>{{ $title }}</h1>
        @if ($lead)<p>{{ $lead }}</p>@endif
    </div>
</section>
