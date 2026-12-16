@extends('layouts.app')

@section('title', 'Maklon | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Layanan maklon abon dan dendeng dari CV Besuki Jaya Hanuris Sejahtera di Boyolali.')
@section('keywords', 'besuki, maklon abon, maklon dendeng, maklon pangan boyolali')

@section('content')
<x-hero kicker="LAYANAN" title="Maklon" lead="Produksi pangan olahan dengan merek Anda" />

<section class="section">
    <div class="wrap split">
        <img src="{{ asset('assets/besuki/placeholder/maklon.jpg') }}" alt="Produksi maklon (foto placeholder)" width="800" height="640">
        <div>
            <h2 class="title">Apa itu maklon</h2>
            <p>Maklon berarti Besuki memproduksi abon, dendeng, atau pangan olahan untuk dijual dengan merek mitra.</p>
            <p>Placeholder. Tambahkan jenis produk, jumlah pesanan minimum, pilihan kemasan, dan perkiraan waktu produksi.</p>
        </div>
    </div>
</section>

<section class="section maklon">
    <div class="wrap">
        <h2 class="title">Alur kerja sama</h2>
        @include('partials.maklon-steps')
    </div>
</section>

@include('partials.home-contact')
@endsection
