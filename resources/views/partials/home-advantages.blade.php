<section class="ph-section ph-advantages">
    <div class="wrapper">
        <h2 class="ph-title">Mengapa Besuki</h2>
        <div class="ph-adv">
            @foreach (config('besuki.advantages') as $item)
                <div class="ph-adv-item">
                    <h3>{{ $item['title'] }}</h3>
                    <p>{{ $item['text'] }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>
