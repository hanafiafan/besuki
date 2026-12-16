<!DOCTYPE html>
<html lang="@yield('lang', 'id')">
<head>
        <meta charset="utf-8">
    <link rel="icon" type="image/svg+xml" href="{{ asset('assets/logo/07-ikon-aplikasi.svg') }}">
    
    <title>@yield('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')</title>
    <meta name="title" content="@yield('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')">
    <meta name="description" content="@yield('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen pangan olahan terkemuka di Indonesia yang berbasis di Boyolali, Jawa Tengah.')">
    <meta name="keywords" content="@yield('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')">
    <meta name="url" content="{{ url()->current() }}">
    <meta name="image" content="{{ asset('assets/besuki/og-image.jpg') }}">

    <meta property="og:type" content="website">
    <meta property="og:title" content="@yield('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')">
    <meta property="og:description" content="@yield('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen pangan olahan terkemuka di Indonesia yang berbasis di Boyolali, Jawa Tengah.')">
    <meta property="og:url" content="{{ url()->current() }}">
    <meta property="og:image" content="{{ asset('assets/besuki/og-image.jpg') }}">

    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="@yield('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')">
    <meta name="twitter:description" content="@yield('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen pangan olahan terkemuka di Indonesia yang berbasis di Boyolali, Jawa Tengah.')">
    <meta name="twitter:image" content="{{ asset('assets/besuki/og-image.jpg') }}">

    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="@yield('robots', 'index,follow')">
    <link rel="canonical" href="{{ url()->current() }}">

    <link rel="preload" as="font" type="font/woff2" href="{{ asset('assets/fonts/pxiEyp8kv8JHgFVrJJfecg.woff2') }}" crossorigin>
    <link rel="preload" as="font" type="font/woff2" href="{{ asset('assets/fonts/pxiByp8kv8JHgFVrLCz7Z1xlFQ.woff2') }}" crossorigin>
    <link rel="stylesheet" href="{{ asset('css/besuki.css') }}">
    @stack('styles')
    <meta property="og:locale" content="id_ID">
    <meta property="og:site_name" content="Besuki">
    @php
        $organization = [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => 'CV Besuki Jaya Hanuris Sejahtera',
            'alternateName' => ['Besuki', 'BJHS'],
            'url' => url('/'),
            'logo' => asset('assets/logo/02-putih-di-atas-navy.png'),
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => 'Jl. Besuki RT 02/RW 03, Dukuh Besuki, Desa Tanduk, Kecamatan Ampel',
                'addressLocality' => 'Boyolali',
                'addressRegion' => 'Jawa Tengah',
                'postalCode' => '57352',
                'addressCountry' => 'ID',
            ],
        ];
    @endphp
    <script type="application/ld+json">{!! json_encode($organization, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) !!}</script>
</head>
<body>
    <div class="scroll-progress" aria-hidden="true"></div>
    <a class="skip" href="#konten">Lompat ke konten</a>
    @include('partials.header')

    <main id="konten" tabindex="-1">
        @yield('content')
    </main>

    @include('partials.footer')

    <a class="fab" href="{{ url('/hubungi-kami') }}">Hubungi Besuki</a>
    <script src="{{ asset('app.js') }}"></script>
</body>
</html>
