@extends('layouts.app')

@section('title', 'Info Karir | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Info Karir CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'career')

@section('robots', 'noindex,follow')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">KARIR</p>
        <h1>Info Karir</h1>
        <span></span>
    </div>
</section>
<section class="wrappers">
    <div class="wrappers-box">
        @include('partials.empty-state')
    </div>
</section>
@endsection
