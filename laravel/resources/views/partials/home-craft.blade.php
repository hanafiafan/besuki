<section class="section" aria-labelledby="craft-heading">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">Standar Operasional &amp; Kontrol Mutu</span>
                <h2 class="title" id="craft-heading">Proses Produksi Berstandar CPPOB (SOP &amp; 2 CCP)</h2>
            </div>
            <p class="section-lead">Setiap batch abon dan dendeng melewati tahapan SOP resmi dengan dua titik kendali kritis (Critical Control Point) suhu dan waktu.</p>
        </div>
        <div class="craft-grid">
            <div class="craft-tabs" role="tablist" aria-label="Tahapan produksi Besuki" data-reveal>
                @php
                    $stages = [
                        ['num' => '01', 'title' => 'Cuci, sortasi & rebus 6 jam (100°C · CCP 1)', 'text' => 'Daging segar disortasi teliti lalu direbus bersama daun salam, lengkuas, dan sereh selama 6 jam di suhu 100°C agar empuk dan aman.', 'img' => 'img/generated/heritage-braising.jpg', 'alt' => 'Perebusan daging sapi bersama rempah 6 jam suhu 100°C'],
                        ['num' => '02', 'title' => 'Suwir searah serat & racik bumbu', 'text' => 'Daging empuk disuwir searah serat agar helainya panjang, lalu dicampur bumbu rempah nusantara dengan takaran konsisten antar-batch.', 'img' => 'img/generated/csr-spices.jpg', 'alt' => 'Racikan bumbu dan rempah pilihan'],
                        ['num' => '03', 'title' => 'Goreng 30 mnt (140°C · CCP 2) & pres serat', 'text' => 'Digoreng selama 30 menit di suhu 140°C hingga kering merata, dipres membuang minyak berlebih, lalu dipukul agar seratnya mekar renyah.', 'img' => 'img/generated/abon-frying-fibers.jpg', 'alt' => 'Serat panjang renyah abon sapi Besuki'],
                        ['num' => '04', 'title' => 'Uji moisture analyzer & kemas higienis', 'text' => 'Tim QC memeriksa kadar air menggunakan moisture analyzer sebelum disegel rapat dalam pouch, toples, sachet, atau plastik PP 1000 g.', 'img' => 'img/generated/qc-moisture-lab.jpg', 'alt' => 'Tim QC menguji kadar air abon pada moisture analyzer'],
                    ];
                @endphp
                @foreach ($stages as $i => $stage)
                    <button type="button"
                            class="craft-tab{{ $i === 0 ? ' is-active' : '' }}"
                            role="tab"
                            id="craft-tab-{{ $i }}"
                            aria-selected="{{ $i === 0 ? 'true' : 'false' }}"
                            aria-controls="craft-panel-{{ $i }}"
                            data-craft-tab="{{ $i }}">
                        <span class="craft-num">{{ $stage['num'] }}</span>
                        <span class="craft-copy">
                            <strong>{{ $stage['title'] }}</strong>
                            <span>{{ $stage['text'] }}</span>
                        </span>
                    </button>
                @endforeach
            </div>
            <div class="craft-stage" data-reveal>
                @foreach ($stages as $i => $stage)
                    <figure class="craft-panel{{ $i === 0 ? ' is-active' : '' }}"
                            role="tabpanel"
                            id="craft-panel-{{ $i }}"
                            aria-labelledby="craft-tab-{{ $i }}"
                            @unless ($i === 0) hidden @endunless>
                        <img src="{{ asset($stage['img']) }}" alt="{{ $stage['alt'] }}" width="800" height="600" loading="lazy">
                        <figcaption>
                            <span>Tahap {{ $stage['num'] }}</span>
                            <strong>{{ $stage['title'] }}</strong>
                        </figcaption>
                    </figure>
                @endforeach
            </div>
        </div>
    </div>
</section>
