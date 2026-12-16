@extends('layouts.app')

@section('title', 'Sekilas Keberlanjutan | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Sekilas Keberlanjutan CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'csr no-alert')

@section('robots', 'noindex,follow')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">KEBERLANJUTAN</p>
        <h1>Sekilas Keberlanjutan</h1>
        <span></span>
    </div>
</section>
<section class="wrappers">
    <div class="wrappers-box">
        @include('partials.empty-state')
    </div>
</section>
@endsection
