@extends('layouts.app')

@section('title', 'Produk | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Lini produk abon sapi, abon ayam, dendeng sapi, dan merek CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) bersertifikat BPOM RI MD & Halal BPJPH.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')

@section('content')
<x-hero title="Produk &amp; Merek Kami" lead="Rangkaian abon sapi, abon ayam, dan dendeng sapi berstandar CPPOB dengan izin edar BPOM RI MD serta Sertifikat Halal BPJPH (62 produk)." />

<section class="section">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">Kategori Utama</span>
                <h2 class="title">Lini Produk Bersertifikat</h2>
            </div>
        </div>
        <div class="product-grid">
            @foreach (config('besuki.product_lines') as $item)
                <article class="product-card">
                    <img src="{{ asset($item['img']) }}" alt="{{ $item['name'] }}" width="640" height="400" loading="lazy">
                    <div class="product-card-body">
                        <span class="product-group">{{ $item['group'] }}</span>
                        <h3>{{ $item['name'] }}</h3>
                        <p>{{ $item['text'] }}</p>
                        <dl>
                            @foreach ($item['facts'] as $label => $val)
                                <dt>{{ $label }}</dt>
                                <dd>{{ $val }}</dd>
                            @endforeach
                        </dl>
                    </div>
                </article>
            @endforeach
        </div>
    </div>
</section>

<section class="section tint">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">Portofolio Merek</span>
                <h2 class="title">Lini Produk &amp; Merek</h2>
            </div>
        </div>
        <div class="cards">
            @foreach (config('besuki.brands') as $brand)
                <a class="card brand-card" href="{{ url('/merek/' . $brand['id']) }}">
                    <img src="{{ asset('assets/besuki/placeholder/brand-' . $brand['id'] . '.png') }}" alt="{{ $brand['name'] }}" width="250" height="118" loading="lazy">
                    <span>{{ $brand['name'] }}</span>
                </a>
            @endforeach
        </div>
    </div>
</section>
@endsection
