@extends('layouts.app')

@section('title', $brand['name'] . ' | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Halaman merek placeholder CV Besuki Jaya Hanuris Sejahtera.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs')
@section('body_class', 'no-alert')

@section('robots', 'noindex,follow')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">MEREK</p>
        <h1>{{ $brand['name'] }}</h1>
        <span>{{ $brand['tagline'] }}</span>
    </div>
</section>
<section class="contentImg">
    <div class="contentImg-box">
        <img loading="lazy" src="assets/besuki/placeholder/brand-banner.jpg" alt="">
        <div class="contentImg-content">
            <div class="box-left text-center">
                <img loading="lazy" class="ori" src="assets/besuki/placeholder/brand-{{ $brand['id'] }}.png" alt="{{ $brand['name'] }}">
            </div>
            <div class="box-right">
                <span>
                    @foreach ($brand['about'] as $para)
                        <p>{{ $para }}</p>
                    @endforeach
                </span>
            </div>
            <div class="clearfix"></div>
            <div class="box">
                @foreach ($brand['products'] as $product)
                    <div class="boxx">
                        <div>
                            <img loading="lazy" src="assets/besuki/placeholder/product.jpg" alt="">
                            <div class="boxx-content"><h2>{{ $product }}</h2></div>
                        </div>
                    </div>
                @endforeach
            </div>
        </div>
    </div>
</section>
@endsection
