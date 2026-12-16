@extends('layouts.app')

@section('title', $article['title'] . ' | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Artikel placeholder CV Besuki Jaya Hanuris Sejahtera.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs')

@section('robots', 'noindex,follow')

@section('content')
<article class="section article wrap">
    <p class="meta">{{ $article['date'] }}</p>
    <h1>{{ $article['title'] }}</h1>
    <img src="{{ asset('assets/besuki/placeholder/article-cover.jpg') }}" alt="" width="1200" height="400">
    <p class="meta"><strong>Bagikan ke:</strong> (placeholder)</p>
    @foreach ($article['body'] as $i => $para)
        <p>{{ $para }}</p>
        @if ($i === 0)
            <img src="{{ asset('assets/besuki/placeholder/article-photo.jpg') }}" alt="" width="800" height="450" loading="lazy">
        @endif
    @endforeach
</article>
@endsection
