<!DOCTYPE html>
<html lang="@yield('lang', 'id')">
<head>
    <base href="{{ url('/') }}/">
    <meta charset="utf-8">
    <link rel="icon" type="image/svg+xml" href="{{ asset('assets/logo/07-ikon-aplikasi.svg') }}">
    <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1">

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
    <link rel="preload" as="font" type="font/woff2" href="{{ asset('assets/fonts/pxiByp8kv8JHgFVrLDD4Z1xlFQ.woff2') }}" crossorigin>
    <link rel="stylesheet" href="{{ asset('css/e6ea3d65fbfb93887e78553e.css') }}">
    <link rel="stylesheet" href="{{ asset('css/besuki-theme.css') }}">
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
<body class="@yield('body_class', 'no-alert')">
    <div class="body">
        <a class="skip" href="{{ url()->current() }}#konten">Lompat ke konten</a>
        @include('partials.header')

        <main id="konten" tabindex="-1">
            @yield('content')
        </main>

        @include('partials.footer')
    </div>

    <a class="bjhs-fab" href="{{ url('/hubungi-kami') }}">Hubungi Besuki</a>

    <script>window.images_url = "";</script>
    <script>(function(){
      document.querySelectorAll('.slick-initialized').forEach(function(el){
        try {
          el.querySelectorAll('.slick-cloned').forEach(function(n){ n.remove(); });
          el.querySelectorAll('.slick-dots').forEach(function(n){ n.remove(); });
          el.querySelectorAll('.slick-arrow').forEach(function(n){ n.remove(); });
          el.querySelectorAll('.slick-list').forEach(function(list){
            var track = list.querySelector('.slick-track');
            var source = track || list;
            while (source.firstChild) el.appendChild(source.firstChild);
            list.remove();
          });
          el.querySelectorAll('.slick-slide').forEach(function(s){
            s.classList.remove('slick-active','slick-current','slick-center','slick-cloned');
            s.removeAttribute('style');
            ['tabindex','role','aria-hidden','id','aria-describedby','data-slick-index'].forEach(function(a){ s.removeAttribute(a); });
          });
          el.classList.remove('slick-initialized','slick-slider','slick-dotted');
          el.removeAttribute('style');
        } catch (e) {}
      });
    })();</script>
    <script src="{{ asset('js/main.min.js') }}"></script>
    @stack('scripts')
    <script src="{{ asset('app.js') }}"></script>
</body>
</html>
