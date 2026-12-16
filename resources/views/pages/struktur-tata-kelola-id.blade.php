@extends('layouts.app')

@section('title', 'Struktur Tata Kelola | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Struktur Tata Kelola CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'corporate no-alert')

@section('robots', 'noindex,follow')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">TATA KELOLA PERUSAHAAN</p>
        <h1>Struktur Tata Kelola</h1>
        <span></span>
    </div>
</section>
<section class="wrappers">
    <div class="wrappers-box">
        @include('partials.empty-state')
    </div>
</section>
@endsection
