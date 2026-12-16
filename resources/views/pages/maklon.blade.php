@extends('layouts.app')

@section('title', 'Maklon | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Layanan maklon abon dan dendeng dari CV Besuki Jaya Hanuris Sejahtera di Boyolali.')
@section('keywords', 'besuki, maklon abon, maklon dendeng, maklon pangan boyolali')
@section('body_class', 'no-alert')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">LAYANAN</p>
        <h1>Maklon</h1>
        <span>Produksi pangan olahan dengan merek Anda</span>
    </div>
</section>
<section class="ph-section ph-split">
    <div class="wrapper ph-split-grid">
        <img src="assets/besuki/placeholder/maklon.jpg" alt="Produksi maklon (foto placeholder)">
        <div>
            <h2 class="ph-title">Apa itu maklon</h2>
            <p>Maklon berarti Besuki memproduksi abon, dendeng, atau pangan olahan untuk dijual dengan merek mitra.</p>
            <p>Placeholder. Tambahkan jenis produk, jumlah pesanan minimum, pilihan kemasan, dan perkiraan waktu produksi.</p>
        </div>
    </div>
</section>
<section class="ph-section ph-maklon">
    <div class="wrapper">
        <h2 class="ph-title">Alur kerja sama</h2>
        @include('partials.maklon-steps')
    </div>
</section>
@include('partials.home-contact')
@endsection
