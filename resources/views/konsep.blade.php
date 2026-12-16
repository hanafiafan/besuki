<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>Konsep beranda | Besuki</title>
    <link rel="stylesheet" href="{{ asset('css/konsep.css') }}">
</head>
<body>
<header class="top">
    <a href="{{ url('/konsep') }}"><img class="logo" src="{{ asset('assets/logo/05-horizontal-navy.svg') }}" alt="CV Besuki Jaya Hanuris Sejahtera"></a>
    <nav aria-label="Utama">
        <a href="{{ url('/produk') }}">Produk</a>
        <a href="{{ url('/maklon') }}">Maklon</a>
        <a href="{{ url('/filosofi') }}">Filosofi</a>
        <a href="{{ url('/hubungi-kami') }}">Hubungi</a>
    </nav>
</header>

<main>
    <section class="hero">
        <picture>
            <source media="(max-width: 767px)" srcset="{{ asset('assets/besuki/foto/serat-tegak.jpg') }}">
            <img src="{{ asset('assets/besuki/foto/serat.jpg') }}" alt="Serat abon sapi diangkat dengan sendok (ilustrasi)" width="1920" height="1080">
        </picture>
        <div class="hero-text">
            <h1>Abon &amp; dendeng dari Dukuh Besuki</h1>
            <p>Dibuat di Ampel, Boyolali. Untuk meja makan Anda, atau untuk merek Anda sendiri.</p>
            <div class="actions">
                <a class="btn solid" href="#produk">Lihat produk</a>
                <a class="btn" href="{{ url('/maklon') }}">Buat merek sendiri</a>
            </div>
        </div>
    </section>

    <section class="range" id="produk" aria-label="Produk">
        @foreach (['Abon sapi' => 'produk-1', 'Abon ayam' => 'produk-2', 'Dendeng' => 'produk-3'] as $name => $file)
            <a href="{{ url('/produk') }}">
                <img src="{{ asset("assets/besuki/foto/$file.jpg") }}" alt="" width="600" height="600" loading="lazy">
                <h2>{{ $name }}</h2>
            </a>
        @endforeach
    </section>

    <section class="craft">
        <h2>Dari daging jadi abon</h2>
        <ol>
            @foreach ([
                ['artikel-foto', 'Rebus dan suwir', 'Daging direbus sampai empuk, lalu dipisahkan menjadi serat.'],
                ['bumbu', 'Bumbui', 'Serat daging dicampur bumbu dan rempah.'],
                ['dapur', 'Goreng', 'Digoreng sambil terus diaduk sampai kering, lalu dipres.'],
                ['maklon', 'Kemas', 'Ditimbang dan ditutup rapat dalam kemasan.'],
            ] as [$file, $title, $text])
                <li>
                    <img src="{{ asset("assets/besuki/foto/$file.jpg") }}" alt="" width="800" height="640" loading="lazy">
                    <h3>{{ $title }}</h3>
                    <p>{{ $text }}</p>
                </li>
            @endforeach
        </ol>
    </section>

    <section class="partner">
        <img src="{{ asset('assets/besuki/foto/pengiriman.jpg') }}" alt="Kardus dan kemasan polos siap kirim (ilustrasi)" width="800" height="560" loading="lazy">
        <div>
            <h2>Resep kami, merek Anda.</h2>
            <p>Besuki memproduksi abon dan dendeng untuk dijual dengan nama Anda: dari sampel rasa sampai kemasan siap kirim.</p>
            <a class="btn solid" href="{{ url('/maklon') }}">Mulai maklon</a>
        </div>
    </section>
</main>

<footer>
    <p class="word" aria-hidden="true">Besuki</p>
    <p>CV Besuki Jaya Hanuris Sejahtera, Dukuh Besuki, Kec. Ampel, Kab. Boyolali, Jawa Tengah.</p>
    <p><a href="{{ url('/hubungi-kami') }}">Hubungi Besuki</a></p>
    <p>Foto di situs ini adalah ilustrasi.</p>
</footer>
</body>
</html>
