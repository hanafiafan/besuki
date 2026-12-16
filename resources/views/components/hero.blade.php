@props(['kicker', 'title', 'lead' => null])
<section class="hero">
    <p class="kicker">{{ $kicker }}</p>
    <h1>{{ $title }}</h1>
    @if ($lead)<p>{{ $lead }}</p>@endif
</section>
