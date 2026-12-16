@extends('layouts.app')

@section('title', 'Kebijakan K3L | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Kebijakan K3L CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'csr no-alert')

@section('robots', 'noindex,follow')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">KEBERLANJUTAN</p>
        <h1>Kebijakan K3L</h1>
        <span></span>
    </div>
</section>
<section class="wrappers">
    <div class="wrappers-box">
        @include('partials.empty-state')
    </div>
</section>
@endsection
