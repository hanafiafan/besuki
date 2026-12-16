<section class="section">
    <div class="wrap brands" data-reveal>
        <div>
            <h2 class="title">Merek Kami</h2>
            <a class="more" href="{{ url('/produk') }}">Lihat Semua</a>
        </div>
        <ul class="logos" data-reveal-group>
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
    <div class="wrap" data-reveal>
        <h2 class="title center">Update Terkini</h2>
        <div class="latest" data-reveal-group>
            @foreach (array_slice(config('besuki.news'), 0, 3) as $news)
                <article>
                    <img src="{{ asset('assets/besuki/foto/berita.jpg') }}" alt="" width="370" height="370" loading="lazy">
                    <div>
                        <p>{{ $news['date'] }} | {{ $news['category'] }}</p>
                        <h3><a href="{{ url('/berita/' . $news['id']) }}">{{ $news['title'] }}</a></h3>
                    </div>
                </article>
            @endforeach
        </div>
        <p class="center"><a class="pill" href="{{ url('/informasi-berita-dan-kegiatan') }}">Lihat semua berita</a></p>
    </div>
</section>

<section class="section tint">
    <div class="wrap" data-reveal>
        <h2 class="title center">Update Media Sosial</h2>
        <div class="cards cards-4" data-reveal-group>
            @foreach (range(1, 4) as $n)
                <div class="card">
                    <img src="{{ asset('assets/besuki/foto/medsos.jpg') }}" alt="" width="420" height="165" loading="lazy">
                    <div>
                        <h3>Judul Postingan Placeholder {{ $n }}</h3>
                        <p>Teks placeholder untuk ringkasan postingan media sosial.</p>
                        <p class="meta">Akun media sosial (placeholder)</p>
                    </div>
                </div>
            @endforeach
        </div>
    </div>
</section>
