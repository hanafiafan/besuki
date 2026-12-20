@extends('layouts.app')

@section('title', $brand['name'] . ' | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Halaman merek placeholder CV Besuki Jaya Hanuris Sejahtera.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs')

@section('robots', 'noindex,follow')

@section('content')
<x-hero :title="$brand['name']" :lead="$brand['tagline']" />

<div class="wrap lift">
    <img class="banner" src="{{ asset('assets/besuki/foto/merek.jpg') }}" alt="" width="1370" height="440">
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
                <img src="{{ asset('assets/besuki/foto/produk-' . (($loop->index % 3) + 1) . '.jpg') }}" alt="" width="370" height="370" loading="lazy">
                <div>
                    <h2>{{ $product['name'] }}</h2>
                    <dl>
                        <dt>Komposisi</dt>
                        <dd>{{ $product['composition'] }}</dd>
                        <dt>Ukuran kemasan</dt>
                        <dd>{{ $product['sizes'] }}</dd>
                    </dl>
                    <x-order :message="'Halo Besuki, saya ingin memesan ' . $product['name'] . '.'" />
                </div>
            </div>
        @endforeach
    </div>
</section>
@endsection
