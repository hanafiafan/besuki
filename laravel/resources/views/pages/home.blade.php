@extends('layouts.app')

@section('title', 'Besuki | CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) adalah produsen abon sapi, abon ayam, dendeng sapi, dan mitra maklon pangan berstandar CPPOB di Boyolali sejak 1984.')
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
        <div class="wrap">
            <div class="hero-copy-in">
                <span class="kicker kicker-light">CV Besuki Jaya Hanuris Sejahtera · Sejak {{ config('besuki.founded') }}</span>
                <h1>Manufaktur Abon &amp; Dendeng Terstandar untuk Pasar Nasional</h1>
                <p>Berbasis di Dukuh Besuki, Ampel, Boyolali. Memproduksi lini merek mandiri serta melayani maklon (OEM &amp; White Label) dengan izin edar BPOM RI MD, Halal BPJPH, dan standar CPPOB.</p>
                <div class="hero-actions">
                    <a class="pill pill-light" href="{{ url('/produk') }}">Katalog Produk</a>
                    <a class="pill pill-ghost" href="{{ url('/maklon') }}">Layanan Maklon (OEM)</a>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="facts-bar">
    <div class="wrap facts-grid">
        @foreach (config('besuki.company_metrics') as $metric)
            <div class="fact-cell">
                <span class="fact-val">{{ $metric['value'] }}</span>
                <span class="fact-label">{{ $metric['label'] }}</span>
                <span class="fact-desc">{{ $metric['desc'] }}</span>
            </div>
        @endforeach
    </div>
</div>

<section class="section tint">
    <div class="wrap about-grid">
        <div>
            <span class="kicker">Sekilas Perusahaan</span>
            <h2 class="title">Warisan Pengolahan Pangan Boyolali Sejak 1984</h2>
            <p>
                CV Besuki Jaya Hanuris Sejahtera (BJHS) adalah perusahaan manufaktur pengolahan daging yang berakar dari sentra industri pangan di Dukuh Besuki, Desa Tanduk, Kecamatan Ampel, Kabupaten Boyolali, Jawa Tengah.
            </p>
            <p>
                Dirintis oleh Bapak Winoto sejak 1984, kami memadukan konsistensi resep rempah nusantara dengan disiplin keamanan pangan modern (CPPOB &amp; kontrol CCP). Selain memasarkan merek sendiri, Besuki dipercaya sebagai mitra maklon (OEM &amp; White Label) bagi distributor, ritel, dan pemilik merek di seluruh Indonesia.
            </p>
            <a class="more" href="{{ url('/filosofi') }}">Profil, Visi &amp; Tata Kelola Perusahaan</a>
        </div>
        <figure class="about-frame">
            <img src="{{ asset('img/generated/abon-frying-fibers.jpg') }}" alt="Serat panjang renyah abon sapi Besuki" width="800" height="600" loading="lazy">
            <figcaption>
                <strong>Sentra Produksi Dukuh Besuki, Boyolali</strong>
                <span>Pengolahan serat panjang dengan pengepresan minyak dan uji kadar air terukur.</span>
            </figcaption>
        </figure>
    </div>
</section>

@include('partials.home-craft')

<section class="section tint">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">Kepatuhan &amp; Registrasi</span>
                <h2 class="title">Sertifikasi &amp; Legalitas Resmi</h2>
            </div>
            <p class="section-lead">Dokumen legalitas usaha dan izin edar aktif yang mendukung distribusi ritel modern maupun kemitraan maklon nasional.</p>
        </div>
        <div class="table-wrap">
            <table class="corp-table">
                <thead>
                    <tr>
                        <th>Jenis Sertifikasi</th>
                        <th>Nomor Registrasi</th>
                        <th>Lingkup &amp; Keterangan</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach (config('besuki.certifications') as $cert)
                        <tr>
                            <td>{{ $cert['category'] }}</td>
                            <td class="code">{{ $cert['code'] }}</td>
                            <td>{{ $cert['detail'] }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>
    </div>
</section>

@include('partials.home-advantages')
@include('partials.home-sections')
@include('partials.home-contact')
@endsection
