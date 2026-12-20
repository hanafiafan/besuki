@extends('layouts.app')

@section('title', $article['title'] . ' | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', $article['body'][0] ?? 'Berita dan kegiatan CV Besuki Jaya Hanuris Sejahtera.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, ' . strtolower($article['tag'] ?? 'berita'))

@section('robots', 'noindex,follow')

@section('content')
<article class="section article wrap">
    <p class="meta">{{ $article['tag'] ?? 'Berita' }} · {{ $article['date'] }}</p>
    <h1>{{ $article['title'] }}</h1>
    <img src="{{ asset($article['img']) }}" alt="{{ $article['title'] }}" width="1200" height="520">
    @foreach ($article['body'] as $para)
        <p>{{ $para }}</p>
    @endforeach
    <p style="margin-top:32px">
        <a class="more" href="{{ url('/informasi-berita-dan-kegiatan') }}">Kembali ke semua berita &amp; kegiatan</a>
    </p>
</article>
@endsection
