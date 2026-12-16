@extends('layouts.app')

@section('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen pangan olahan terkemuka di Indonesia yang berbasis di Boyolali, Jawa Tengah, dengan spesialisasi abon sapi, abon ayam, dendeng, dan layanan maklon pangan berkualitas.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'homepage no-alert')

@section('content')
<div class="ph-hero">
<section class="home-slider">
@foreach (config('besuki.slides') as $n)
    <div class="slider-box img-slide">
                    <div class="img">
                <img data-img-large="assets/besuki/placeholder/slide-{{ $n }}-large.jpg" data-img-medium="assets/besuki/placeholder/slide-{{ $n }}-medium.jpg" data-img-small="assets/besuki/placeholder/slide-{{ $n }}-small.jpg" alt="Hero banner {{ $n }} (placeholder)" src="assets/besuki/placeholder/slide-{{ $n }}-large.jpg">
                <div class="slider-content"></div>
            </div>
    </div>
@endforeach
</section>
    <button type="button" class="ph-slide-pause" aria-pressed="false">Jeda slide</button>
    <div class="ph-hero-copy">
        <h1>Abon dan dendeng dari Dukuh Besuki</h1>
        <p>Diproduksi di Ampel, Boyolali, untuk merek sendiri dan maklon.</p>
        <a class="ph-pill ph-pill-light" href="{{ url('/produk') }}">Lihat produk</a>
        <a class="ph-pill ph-pill-ghost" href="{{ url('/maklon') }}">Layanan maklon</a>
    </div>
</div>
<section class="home-about">
	<div class="bg">
        <img src="assets/besuki/besuki-about-bg.jpg" alt="">
	</div>
	<div class="wrapper">
        <div class="about-content">
            <h2 data-title="about us">Kebanggaan <span class="script">Indonesia</span></h2>
            <p>
                CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah perusahaan manufaktur dan pengolahan pangan terkemuka di Indonesia yang berakar dari sentra industri pangan di Dukuh Besuki, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah.
            </p>
            <p>
                Berbekal pengalaman panjang dalam mengolah bahan pangan pilihan, Besuki menghadirkan rangkaian produk unggulan seperti abon sapi, abon ayam, dendeng, serta produk pangan olahan siap saji yang diproduksi dengan standar higienitas ketat, izin edar BPOM RI, dan sertifikasi Halal. Selain memproduksi merek mandiri, BJHS juga dipercaya sebagai mitra maklon (contract manufacturing) bagi berbagai merek nasional melalui distribusi ritel maupun kanal digital di seluruh Indonesia.
            </p>
                            <a href="/filosofi" class="readmore">Baca Selengkapnya <hr></a>
                    </div>
    </div>
	<img loading="lazy" src="assets/besuki/besuki-decor-abon.png" alt="" class="floatingTop" style="top: -14px;">
	<img loading="lazy" src="assets/besuki/besuki-decor-dendeng.png" alt="" class="floatingBot" style="bottom: -13px;">
</section>
@include('partials.home-advantages')
@include('partials.home-sections')
@include('partials.home-contact')
@endsection
