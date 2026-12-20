@props(['title', 'lead' => null])
<section class="hero">
    <div class="wrap">
        <nav aria-label="Breadcrumb">
            <ol class="breadcrumb">
                <li><a href="{{ url('/') }}">Beranda</a></li>
                <li aria-current="page">{{ $title }}</li>
            </ol>
        </nav>
        <h1>{{ $title }}</h1>
        @if ($lead)<p>{{ $lead }}</p>@endif
    </div>
</section>
