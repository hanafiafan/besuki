<section class="section tint">
    <div class="wrap brands">
        <div>
            <span class="kicker">Portofolio Merek</span>
            <h2 class="title">Lini Produk &amp; Merek</h2>
            <a class="more" href="{{ url('/produk') }}">Lihat katalog lengkap</a>
        </div>
        <ul class="logos">
            @foreach (config('besuki.brands') as $brand)
                <li>
                    <a href="{{ url('/merek/' . $brand['id']) }}">
                        <img src="{{ asset('assets/besuki/placeholder/brand-' . $brand['id'] . '.png') }}" alt="{{ $brand['name'] }}" width="250" height="118" loading="lazy">
                    </a>
                </li>
            @endforeach
        </ul>
    </div>
</section>

@include('partials.home-company')

<section class="section">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">Ruang Berita &amp; Kegiatan</span>
                <h2 class="title">Kabar dari Besuki</h2>
            </div>
            <a class="more" href="{{ url('/informasi-berita-dan-kegiatan') }}">Indeks berita &amp; kegiatan</a>
        </div>
        @php
            $allNews = config('besuki.news');
            $featured = $allNews[0] ?? null;
            $others = array_slice($allNews, 1, 4);
        @endphp
        <div class="pressroom">
            @if ($featured)
                <article class="press-featured">
                    <img src="{{ asset($featured['img']) }}" alt="{{ $featured['title'] }}" width="720" height="405" loading="lazy">
                    <div class="press-featured-body">
                        <p class="meta">{{ $featured['date'] }} · {{ $featured['category'] }}</p>
                        <h3><a href="{{ url('/berita/' . $featured['id']) }}">{{ $featured['title'] }}</a></h3>
                        <p style="margin:0;color:var(--muted);font-size:13.5px">{{ $featured['body'][0] ?? '' }}</p>
                    </div>
                </article>
            @endif
            <ul class="press-list">
                @foreach ($others as $news)
                    <li>
                        <p class="meta">{{ $news['date'] }} · {{ $news['category'] }}</p>
                        <h3><a href="{{ url('/berita/' . $news['id']) }}">{{ $news['title'] }}</a></h3>
                    </li>
                @endforeach
            </ul>
        </div>
    </div>
</section>
