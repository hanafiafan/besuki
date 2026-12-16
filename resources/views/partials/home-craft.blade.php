<section class="section craft-showcase" aria-labelledby="craft-heading">
    <div class="wrap">
        <div class="craft-head" data-reveal>
            <h2 class="title" id="craft-heading">Dari daging segar hingga kemasan</h2>
            <p class="craft-lead">Setiap batch abon dan dendeng melewati empat tahapan terukur untuk menjaga serat daging, keseimbangan bumbu, dan daya simpan.</p>
        </div>
        <div class="craft-grid">
            <div class="craft-tabs" role="tablist" aria-label="Tahapan produksi Besuki" data-reveal>
                @php
                    $stages = [
                        ['num' => '01', 'title' => 'Rebus & suwir serat', 'text' => 'Daging pilihan direbus perlahan hingga empuk, lalu disuwir mengikuti arah serat agar teksturnya tetap panjang dan ringan.', 'img' => 'artikel-foto.jpg', 'alt' => 'Proses perebusan dan penyuwiran daging (ilustrasi)'],
                        ['num' => '02', 'title' => 'Racik bumbu rempah', 'text' => 'Serat daging dipadukan dengan racikan bumbu dan rempah nusantara menggunakan takaran konsisten di setiap batch.', 'img' => 'bumbu.jpg', 'alt' => 'Racikan bumbu dan rempah pilihan (ilustrasi)'],
                        ['num' => '03', 'title' => 'Goreng & pres minyak', 'text' => 'Dimasak sambil terus diaduk hingga kering merata, lalu dipres untuk mengurangi kadar minyak sehingga lebih renyah dan tahan lama.', 'img' => 'dapur.jpg', 'alt' => 'Proses penggorengan dan pengeringan di dapur produksi (ilustrasi)'],
                        ['num' => '04', 'title' => 'Kemas rapat & kontrol mutu', 'text' => 'Produk ditimbang presisi, dikemas rapat dalam pouch, toples, atau sachet, lalu diperiksa sebelum siap didistribusikan.', 'img' => 'maklon.jpg', 'alt' => 'Pengemasan produk siap distribusi (ilustrasi)'],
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
                        <img src="{{ asset('assets/besuki/foto/' . $stage['img']) }}" alt="{{ $stage['alt'] }}" width="800" height="600" loading="lazy">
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
