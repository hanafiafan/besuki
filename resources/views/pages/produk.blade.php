@extends('layouts.app')

@section('title', 'Produk | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Merek dan produk CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'no-alert')

@section('robots', 'noindex,follow')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">PRODUK</p>
        <h1>Merek Kami</h1>
        <span></span>
    </div>
</section>
<section class="wrappers">
    <div class="wrappers-box">
        <div class="ph-brand-grid">
            @foreach (config('besuki.brands') as $brand)
                <a href="{{ url('/merek/' . $brand['id']) }}">
                    <img loading="lazy" src="assets/besuki/placeholder/brand-{{ $brand['id'] }}.png" alt="{{ $brand['name'] }}">
                    <span>{{ $brand['name'] }}</span>
                </a>
            @endforeach
        </div>
    </div>
</section>
@endsection
