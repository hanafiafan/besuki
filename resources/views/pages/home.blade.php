@extends('layouts.app')

@section('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen pangan olahan terkemuka di Indonesia yang berbasis di Boyolali, Jawa Tengah, dengan spesialisasi abon sapi, abon ayam, dendeng, dan layanan maklon pangan berkualitas.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')

@section('content')
<div class="hero-slider">
    <section class="home-slider" aria-label="Sorotan">
        @foreach (config('besuki.slides') as $n)
            <picture class="slide{{ $loop->first ? ' on' : '' }}" @unless ($loop->first) aria-hidden="true" @endunless>
                <source media="(max-width: 575px)" srcset="{{ asset("assets/besuki/placeholder/slide-$n-small.jpg") }}" width="375" height="375">
                <source media="(max-width: 991px)" srcset="{{ asset("assets/besuki/placeholder/slide-$n-medium.jpg") }}" width="830" height="782">
                <img src="{{ asset("assets/besuki/placeholder/slide-$n-large.jpg") }}" alt="Hero banner {{ $n }} (placeholder)" width="1920" height="730" @unless ($loop->first) loading="lazy" @endunless>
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
        <p>Diproduksi di Ampel, Boyolali, untuk merek sendiri dan maklon.</p>
        <a class="pill pill-light" href="{{ url('/produk') }}">Lihat produk</a>
        <a class="pill pill-ghost" href="{{ url('/maklon') }}">Layanan maklon</a>
    </div>
</div>

<section class="about">
    <div class="wrap">
        <div class="about-content">
            <h2>Kebanggaan <span class="script">Indonesia</span></h2>
            <p>
                CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah perusahaan manufaktur dan pengolahan pangan terkemuka di Indonesia yang berakar dari sentra industri pangan di Dukuh Besuki, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah.
            </p>
            <p>
                Berbekal pengalaman panjang dalam mengolah bahan pangan pilihan, Besuki menghadirkan rangkaian produk unggulan seperti abon sapi, abon ayam, dendeng, serta produk pangan olahan siap saji yang diproduksi dengan standar higienitas ketat, izin edar BPOM RI, dan sertifikasi Halal. Selain memproduksi merek mandiri, BJHS juga dipercaya sebagai mitra maklon (contract manufacturing) bagi berbagai merek nasional melalui distribusi ritel maupun kanal digital di seluruh Indonesia.
            </p>
            <a class="more" href="{{ url('/filosofi') }}">Baca Selengkapnya</a>
        </div>
    </div>
</section>

@include('partials.home-advantages')
@include('partials.home-sections')
@include('partials.home-contact')
@endsection
