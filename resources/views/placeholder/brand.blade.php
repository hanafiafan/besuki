@extends('layouts.app')

@section('title', $brand['name'] . ' | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Halaman merek placeholder CV Besuki Jaya Hanuris Sejahtera.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs')

@section('robots', 'noindex,follow')

@section('content')
<x-hero kicker="MEREK" :title="$brand['name']" :lead="$brand['tagline']" />

<div class="wrap lift">
    <img class="banner" src="{{ asset('assets/besuki/placeholder/brand-banner.jpg') }}" alt="" width="1370" height="440">
</div>

<section class="section">
    <div class="wrap brand-about">
        <img src="{{ asset('assets/besuki/placeholder/brand-' . $brand['id'] . '.png') }}" alt="{{ $brand['name'] }}" width="250" height="118">
        <div>
            @foreach ($brand['about'] as $para)
                <p>{{ $para }}</p>
            @endforeach
        </div>
    </div>
    <div class="wrap cards">
        @foreach ($brand['products'] as $product)
            <div class="card">
                <img src="{{ asset('assets/besuki/placeholder/product.jpg') }}" alt="" width="370" height="370" loading="lazy">
                <div><h2>{{ $product }}</h2></div>
            </div>
        @endforeach
    </div>
</section>
@endsection
