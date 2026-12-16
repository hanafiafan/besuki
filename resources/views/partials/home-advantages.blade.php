<section class="section advantages">
    <div class="wrap" data-reveal>
        <h2 class="title">Mengapa Besuki</h2>
        <div class="adv" data-reveal-group>
            @foreach (config('besuki.advantages') as $item)
                <div class="adv-item">
                    <h3>{{ $item['title'] }}</h3>
                    <p>{{ $item['text'] }}</p>
                </div>
            @endforeach
        </div>
    </div>
</section>
