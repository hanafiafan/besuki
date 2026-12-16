@extends('layouts.app')

@section('title', 'Informasi Berita dan Kegiatan | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Informasi Berita dan Kegiatan CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')

@section('robots', 'noindex,follow')

@section('content')
<x-hero kicker="BERITA DAN KEGIATAN" title="Informasi Berita dan Kegiatan" />

<section class="section">
    <div class="wrap cards">
        @foreach (config('besuki.news') as $news)
            <article class="card news-card">
                <img src="{{ asset('assets/besuki/placeholder/news-thumb.jpg') }}" alt="" width="370" height="370" loading="lazy">
                <div>
                    <p class="meta">{{ $news['date'] }} | {{ $news['category'] }}</p>
                    <h2><a href="{{ url('/berita/' . $news['id']) }}">{{ $news['title'] }}</a></h2>
                </div>
            </article>
        @endforeach
    </div>
</section>
@endsection
