@extends('layouts.app')

@section('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen pangan olahan terkemuka di Indonesia yang berbasis di Boyolali, Jawa Tengah, dengan spesialisasi abon sapi, abon ayam, dendeng, dan layanan maklon pangan berkualitas.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')

@section('content')
<div class="hero-slider">
    <section class="home-slider" aria-label="Sorotan">
        @foreach (config('besuki.slides') as $n)
            <picture class="slide{{ $loop->first ? ' on' : '' }}" @unless ($loop->first) aria-hidden="true" @endunless>
                <source media="(max-width: 575px)" srcset="{{ asset("assets/besuki/foto/slide-$n-small.jpg") }}" width="375" height="375">
                <source media="(max-width: 991px)" srcset="{{ asset("assets/besuki/foto/slide-$n-medium.jpg") }}" width="830" height="782">
                <img src="{{ asset("assets/besuki/foto/slide-$n-large.jpg") }}" alt="" width="1920" height="730" @unless ($loop->first) loading="lazy" @endunless>
            </picture>
        @endforeach
        <div class="dots">
            @foreach (config('besuki.slides') as $n)
                <button type="button" aria-label="Slide {{ $n }}" @if ($loop->first) aria-current="true" @endif></button>
            @endforeach
        </div>
        <button type="button" class="slide-pause" aria-pressed="false">Jeda slide</button>
    </section>
    <div class="hero-copy">
        <h1>Abon dan dendeng dari Dukuh Besuki</h1>
        <p>Diproduksi di Ampel, Boyolali, untuk merek sendiri dan mitra maklon di seluruh Indonesia.</p>
        <div class="hero-actions">
            <a class="pill pill-light" href="{{ url('/produk') }}">Lihat produk</a>
            <a class="pill pill-ghost" href="{{ url('/maklon') }}">Layanan maklon</a>
        </div>
    </div>
</div>

<div class="hero-strip">
    <div class="wrap strip-grid" data-reveal-group>
        <div>
            <strong>Sentra Pangan Boyolali</strong>
            <span>Dukuh Besuki, Kec. Ampel, Jawa Tengah</span>
        </div>
        <div>
            <strong>Abon &amp; Dendeng Pilihan</strong>
            <span>Olahan daging sapi dan ayam berbumbu rempah</span>
        </div>
        <div>
            <strong>Merek Mandiri &amp; Maklon</strong>
            <span>Kapasitas produksi fleksibel untuk mitra usaha</span>
        </div>
    </div>
</div>

<section class="about about-modern">
    <div class="wrap about-grid">
        <div class="about-content" data-reveal>
            <h2>Kebanggaan <span class="script">Indonesia</span></h2>
            <p>
                CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah perusahaan manufaktur dan pengolahan pangan yang berakar dari sentra industri pangan di Dukuh Besuki, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah.
            </p>
            <p>
                Berbekal pengalaman panjang dalam mengolah bahan pangan pilihan, Besuki menghadirkan rangkaian produk unggulan seperti abon sapi, abon ayam, dendeng, serta produk pangan olahan siap saji dengan standar higienitas ketat. Selain memproduksi merek mandiri, BJHS juga dipercaya sebagai mitra maklon (contract manufacturing) bagi berbagai merek nasional melalui distribusi ritel maupun kanal digital.
            </p>
            <a class="more" href="{{ url('/filosofi') }}">Baca Selengkapnya</a>
        </div>
        <div class="about-media" data-reveal>
            <figure class="about-frame">
                <div class="frame-img">
                    <img src="{{ asset('assets/besuki/foto/serat.jpg') }}" alt="Serat abon sapi Besuki (ilustrasi)" width="800" height="600" loading="lazy">
                </div>
                <figcaption>
                    <strong>Dukuh Besuki, Boyolali</strong>
                    <span>Tekstur serat panjang hasil pengolahan terkontrol dan higienis.</span>
                </figcaption>
            </figure>
        </div>
    </div>
</section>

@include('partials.home-craft')
@include('partials.home-advantages')
@include('partials.home-sections')
@include('partials.home-contact')
@endsection
