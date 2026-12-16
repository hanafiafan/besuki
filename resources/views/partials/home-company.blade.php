<section class="section maklon">
    <div class="wrap">
        <h2 class="title">Maklon <span class="script">bersama</span> Besuki</h2>
        <p>Produksi abon dan dendeng dengan merek Anda sendiri.</p>
        @include('partials.maklon-steps')
        <a class="pill pill-light" href="{{ url('/maklon') }}">Pelajari layanan maklon</a>
    </div>
</section>

<section class="section">
    <div class="wrap split">
        <img src="{{ asset('assets/besuki/placeholder/fasilitas.jpg') }}" alt="Fasilitas produksi (foto placeholder)" width="800" height="560" loading="lazy">
        <div>
            <h2 class="title">Fasilitas produksi</h2>
            <p>Placeholder. Jelaskan dapur produksi, kapasitas, dan standar kebersihan dengan data asli.</p>
        </div>
    </div>
</section>

<section class="section">
    <div class="wrap split split-reverse">
        <img src="{{ asset('assets/besuki/placeholder/distribusi.jpg') }}" alt="Peta distribusi (placeholder)" width="800" height="560" loading="lazy">
        <div>
            <h2 class="title">Distribusi</h2>
            <p>Placeholder. Cantumkan wilayah distribusi ritel dan kanal digital yang sudah berjalan.</p>
            <a class="more" href="{{ url('/distribusi') }}">Lihat distribusi</a>
        </div>
    </div>
</section>
