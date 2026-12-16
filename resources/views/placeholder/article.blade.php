@extends('layouts.app')

@section('title', $article['title'] . ' | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Artikel placeholder CV Besuki Jaya Hanuris Sejahtera.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs')
@section('body_class', 'no-alert')

@section('robots', 'noindex,follow')

@section('content')
<section class="wrappers news-detail">
    <div class="wrappers-box">
        <span class="date">{{ $article['date'] }}</span>
        <h1 class="title">{{ $article['title'] }}</h1>
        <img class="img" src="assets/besuki/placeholder/article-cover.jpg" alt="">
        <div class="news-detail-box">
            <div class="share">
                <ul><li><strong>Bagikan Ke :</strong></li><li>(placeholder)</li></ul>
            </div>
            <div class="news-detail-content">
                <article>
                    @foreach ($article['body'] as $i => $para)
                        <p>{{ $para }}</p>
                        @if ($i === 0)
                            <p><img loading="lazy" src="assets/besuki/placeholder/article-photo.jpg" alt=""></p>
                        @endif
                    @endforeach
                </article>
            </div>
        </div>
    </div>
</section>
@endsection
