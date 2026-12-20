<section class="section">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">Kapabilitas Manufaktur</span>
                <h2 class="title">Mengapa Besuki</h2>
            </div>
            <p class="section-lead">Komitmen mutu, konsistensi batch, dan kepatuhan standar pangan dalam setiap produksi.</p>
        </div>
        <div class="adv">
            @foreach (config('besuki.advantages') as $adv)
                <div class="adv-item">
                    <h3>{{ $adv['title'] }}</h3>
                    <p>{{ $adv['text'] }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>
