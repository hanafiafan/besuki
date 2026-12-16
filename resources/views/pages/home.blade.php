@extends('layouts.app')

@section('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen pangan olahan terkemuka di Indonesia yang berbasis di Boyolali, Jawa Tengah, dengan spesialisasi abon sapi, abon ayam, dendeng, dan layanan maklon pangan berkualitas.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')

@section('body', 'home')

@section('content')
<section class="lead-hero">
    <picture>
        <source media="(max-width: 767px)" srcset="{{ asset('assets/besuki/foto/serat-tegak.jpg') }}">
        <img src="{{ asset('assets/besuki/foto/serat.jpg') }}" alt="Serat abon sapi diangkat dengan sendok (ilustrasi)" width="1920" height="1080">
    </picture>
    <div class="lead-text">
        <h1>Abon &amp; dendeng dari Dukuh Besuki</h1>
        <p>Dibuat di Ampel, Boyolali. Untuk meja makan Anda, atau untuk merek Anda sendiri.</p>
        <div class="lead-actions">
            <a class="pill pill-light" href="#produk">Lihat produk</a>
            <a class="pill pill-ghost" href="{{ url('/maklon') }}">Buat merek sendiri</a>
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
        <a class="pill pill-light" href="{{ url('/maklon') }}">Mulai maklon</a>
    </div>
</section>
@endsection
