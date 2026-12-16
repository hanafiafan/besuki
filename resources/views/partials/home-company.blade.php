<section class="section maklon">
    <div class="wrap">
        <div class="maklon-head" data-reveal>
            <div>
                <h2 class="title">Maklon bersama Besuki</h2>
                <p>Produksi abon dan dendeng berkualitas dengan merek Anda sendiri — dari formulasi sampel hingga siap kirim.</p>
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
    <div class="wrap split" data-reveal>
        <div class="split-media">
            <img src="{{ asset('assets/besuki/foto/dapur.jpg') }}" alt="Dapur produksi (ilustrasi)" width="800" height="560" loading="lazy">
        </div>
        <div>
            <h2 class="title">Fasilitas produksi</h2>
            <p>Dapur pengolahan terstandar di Dukuh Besuki dengan alur produksi higienis, kontrol suhu penggorengan, dan pengepresan minyak untuk menjaga kerenyahan serta daya simpan produk.</p>
            <a class="more" href="{{ url('/maklon') }}">Lihat alur produksi</a>
        </div>
    </div>
</section>

<section class="section tint">
    <div class="wrap split split-reverse" data-reveal>
        <div class="split-media">
            <img src="{{ asset('assets/besuki/foto/pengiriman.jpg') }}" alt="Kardus siap kirim (ilustrasi)" width="800" height="560" loading="lazy">
        </div>
        <div>
            <h2 class="title">Distribusi</h2>
            <p>Pengemasan aman untuk pengiriman ritel, grosir, dan mitra maklon ke berbagai wilayah melalui jaringan logistik darat maupun kanal pemesanan digital.</p>
            <a class="more" href="{{ url('/distribusi') }}">Lihat distribusi</a>
        </div>
    </div>
</section>
