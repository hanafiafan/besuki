@props(['title', 'lead' => null, 'photo' => null])
<section class="hero{{ $photo ? ' has-photo' : '' }}">
    <div class="hero-head">
        <h1>{{ $title }}</h1>
        @if ($lead)<p>{{ $lead }}</p>@endif
    </div>
    @if ($photo)<img src="{{ asset('assets/besuki/foto/' . $photo) }}" alt="">@endif
</section>
