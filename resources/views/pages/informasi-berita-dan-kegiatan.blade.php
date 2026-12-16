@extends('layouts.app')

@section('title', 'Informasi Berita dan Kegiatan | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Informasi Berita dan Kegiatan CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'news-event no-alert')

@section('robots', 'noindex,follow')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
        <p class="kicker">BERITA DAN KEGIATAN</p>
        <h1>Informasi Berita dan Kegiatan</h1>
        <span></span>
    </div>
</section>
<section class="wrappers news">
    <div class="wrappers-box">
        <div class="news-list">
            @foreach (config('besuki.news') as $news)
                <div class="news-box">
                    <div>
                        <div class="overlay"></div>
                        <div class="img"><img loading="lazy" src="assets/besuki/placeholder/news-thumb.jpg" alt=""></div>
                        <a class="read" href="{{ url('/berita/' . $news['id']) }}">Baca Selengkapnya</a>
                        <div class="news-content">
                            <span class="news-headline">{{ $news['date'] }}<span>{{ $news['category'] }}</span></span>
                            <span class="news-title"><a href="{{ url('/berita/' . $news['id']) }}">{{ $news['title'] }}</a></span>
                        </div>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
@endsection
