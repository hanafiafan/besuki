<section class="home-listproduct">
    <div class="wrapper">
        <div class="boxleft">
            <h2>Merek Kami</h2>
            <a href="{{ url('/produk') }}" class="readmore">Lihat Semua <hr></a>
        </div>
        <div class="boxright">
            <div class="ph-marquee">
                <div class="ph-marquee-view">
                    <div class="ph-marquee-track">
                        @foreach ([false, true] as $copy)
                            <ul @if ($copy) aria-hidden="true" class="ph-marquee-copy" @endif>
                                @foreach (config('besuki.brands') as $brand)
                                    <li>
                                        <a href="{{ url('/merek/' . $brand['id']) }}" @if ($copy) tabindex="-1" @endif>
                                            <img src="assets/besuki/placeholder/brand-{{ $brand['id'] }}.png" alt="{{ $brand['name'] }}">
                                        </a>
                                    </li>
                                @endforeach
                            </ul>
                        @endforeach
                    </div>
                </div>
                <button type="button" class="ph-marquee-pause" aria-pressed="false">Jeda gerakan</button>
            </div>
        </div>
    </div>
</section>

@include('partials.home-company')

<section class="home-news">
    <img loading="lazy" src="assets/besuki/besuki-decor-bawang.png" class="floatingTop" alt="">
    <div class="wrapper">
        <h2 class="headtitle" data-title="Update Terkini">Update Terkini</h2>
    </div>
    <div class="ph-news">
        @foreach (array_slice(config('besuki.news'), 0, 3) as $news)
            <article>
                <img loading="lazy" src="assets/besuki/placeholder/news-thumb.jpg" alt="">
                <div>
                    <p>{{ $news['date'] }} | {{ $news['category'] }}</p>
                    <h3><a href="{{ url('/berita/' . $news['id']) }}">{{ $news['title'] }}</a></h3>
                </div>
            </article>
        @endforeach
    </div>
    <p class="ph-news-all"><a class="btn ph-pill" href="{{ url('/informasi-berita-dan-kegiatan') }}">Lihat semua berita</a></p>
</section>

<section class="home-medsos">
    <div class="wrapper">
        <h2 class="headtitle" data-title="Update Media Sosial">Update Media Sosial</h2>
        <div class="medsos">
            @foreach (range(1, 4) as $n)
                <div class="item">
                    <figure><a href="#"><img src="assets/besuki/placeholder/medsos.jpg" alt=""></a></figure>
                    <div class="item-text">
                        <a href="#">
                            <h3>Judul Postingan Placeholder {{ $n }}</h3>
                            <p>Teks placeholder untuk ringkasan postingan media sosial.</p>
                        </a>
                        <a href="#">Akun media sosial (placeholder)</a>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
