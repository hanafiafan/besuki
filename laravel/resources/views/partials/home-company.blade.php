<section class="section">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">Kategori Produk</span>
                <h2 class="title">Lini Produk Utama Besuki</h2>
            </div>
            <a class="more" href="{{ url('/produk') }}">Spesifikasi lengkap</a>
        </div>
        <div class="product-grid">
            @foreach (config('besuki.product_lines') as $item)
                <article class="product-card">
                    <img src="{{ asset($item['img']) }}" alt="{{ $item['name'] }}" width="640" height="400" loading="lazy">
                    <div class="product-card-body">
                        <span class="product-group">{{ $item['group'] }}</span>
                        <h3>{{ $item['name'] }}</h3>
                        <p>{{ $item['text'] }}</p>
                        <dl>
                            @foreach (array_slice($item['facts'], 0, 2, true) as $label => $val)
                                <dt>{{ $label }}</dt>
                                <dd>{{ $val }}</dd>
                            @endforeach
                        </dl>
                    </div>
                </article>
            @endforeach
        </div>
    </div>
</section>

<section class="section maklon">
    <div class="wrap">
        <div class="maklon-head">
            <div>
                <span class="kicker kicker-light">Kemitraan Manufaktur B2B</span>
                <h2 class="title">Maklon bersama Besuki</h2>
                <p>Layanan OEM, White Label, dan Private Label untuk abon sapi, abon ayam, dan dendeng — dengan MOQ fleksibel serta jaminan penuh kerahasiaan formula mitra.</p>
            </div>
            <div class="maklon-packs" aria-label="Pilihan kemasan">
                @foreach (config('besuki.maklon_packaging') as $pack)
                    <span>{{ $pack }}</span>
                @endforeach
            </div>
        </div>
        @include('partials.maklon-steps')
        <a class="pill pill-light" href="{{ url('/maklon') }}">Pelajari layanan maklon</a>
    </div>
</section>

<section class="section">
    <div class="wrap split">
        <div class="split-media">
            <img src="{{ asset('img/generated/factory-hygienic.jpg') }}" alt="Fasilitas dapur produksi higienis Besuki berstandar CPPOB" width="800" height="500" loading="lazy">
        </div>
        <div>
            <span class="kicker">Infrastruktur Pabrik</span>
            <h2 class="title">Fasilitas produksi</h2>
            <p>Dapur pengolahan berstandar CPPOB di Dukuh Besuki dengan alur produksi satu arah yang memisahkan area penerimaan bahan baku, zona pemasakan terkontrol, dan ruang pengemasan higienis.</p>
            <ul class="spec-list">
                <li><strong>Kontrol CCP 1 &amp; 2:</strong> Perebusan 100°C (6 jam) &amp; penggorengan 140°C (30 menit)</li>
                <li><strong>Quality Control:</strong> Pengujian kadar air menggunakan moisture analyzer tiap batch</li>
                <li><strong>Pengemasan:</strong> Mesin continuous band sealer dengan kewajiban APD lengkap</li>
            </ul>
            <a class="more" href="{{ url('/maklon') }}">Lihat standar produksi</a>
        </div>
    </div>
</section>

<section class="section tint">
    <div class="wrap split split-reverse">
        <div class="split-media">
            <img src="{{ asset('img/generated/news-distribution.jpg') }}" alt="Area logistik dan pengiriman nasional CV Besuki Jaya Hanuris Sejahtera" width="800" height="500" loading="lazy">
        </div>
        <div>
            <span class="kicker">Rantai Pasok &amp; Logistik</span>
            <h2 class="title">Distribusi</h2>
            <p>Sistem penyimpanan gudang berbasis palet FIFO/FEFO untuk menjaga kesegaran bahan baku dan produk jadi sebelum didistribusikan ke jaringan ritel, grosir, oleh-oleh, dan mitra maklon nasional.</p>
            <ul class="spec-list">
                <li><strong>Manajemen Stok:</strong> Pencatatan kode batch dan rotasi FIFO/FEFO</li>
                <li><strong>Jangkauan:</strong> Pengiriman darat &amp; ekspedisi nasional dari Boyolali, Jawa Tengah</li>
            </ul>
            <a class="more" href="{{ url('/distribusi') }}">Informasi kemitraan distribusi</a>
        </div>
    </div>
</section>
