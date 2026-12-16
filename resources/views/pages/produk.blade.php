@extends('layouts.app')

@section('title', 'Produk | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Merek dan produk CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')

@section('robots', 'noindex,follow')

@section('content')
<x-hero title="Merek Kami" photo="merek.jpg" />

<section class="section">
    <div class="wrap cards">
        @foreach (config('besuki.brands') as $brand)
            <a class="card brand-card" href="{{ url('/merek/' . $brand['id']) }}">
                <img src="{{ asset('assets/besuki/placeholder/brand-' . $brand['id'] . '.png') }}" alt="" width="250" height="118" loading="lazy">
                <span>{{ $brand['name'] }}</span>
            </a>
        @endforeach
    </div>
</section>
@endsection
