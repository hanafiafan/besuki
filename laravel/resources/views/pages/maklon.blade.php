@extends('layouts.app')

@section('title', 'Maklon | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Layanan maklon abon dan dendeng dari CV Besuki Jaya Hanuris Sejahtera di Boyolali.')
@section('keywords', 'besuki, maklon abon, maklon dendeng, maklon pangan boyolali')

@section('content')
<x-hero title="Maklon" lead="Produksi pangan olahan dengan merek Anda" />

<section class="section">
    <div class="wrap split">
        <img src="{{ asset('img/generated/maklon-consultation.jpg') }}" alt="Meja konsultasi sampel dan prototipe kemasan maklon B2B Besuki" width="800" height="640">
        <div>
            <h2 class="title">Apa itu maklon</h2>
            <p>Maklon (OEM, White Label, dan Private Label) berarti Besuki memproduksi abon sapi, abon ayam, atau dendeng untuk dijual dengan merek Anda sendiri.</p>
            <p>Didukung pengalaman sejak 1984, standar CPPOB, izin BPOM RI MD &amp; Halal BPJPH, MOQ fleksibel, serta jaminan penuh atas kerahasiaan formula mitra.</p>
        </div>
    </div>
</section>

<section class="section maklon">
    <div class="wrap">
        <span class="kicker kicker-light">4 Fase Ringkas</span>
        <h2 class="title">Alur kerja sama</h2>
        @include('partials.maklon-steps')
    </div>
</section>

<section class="section tint">
    <div class="wrap">
        <div class="section-head">
            <div>
                <span class="kicker">SOP Kemitraan B2B</span>
                <h2 class="title">8 Tahap Detail Layanan Maklon</h2>
            </div>
        </div>
        <div class="step-grid-8">
            @foreach (config('besuki.step_details') as $step)
                <article class="step-card-8">
                    <span class="step-code">{{ $loop->iteration }}. {{ $step['code'] }}</span>
                    <h3>{{ $step['title'] }}</h3>
                    <p><strong>Mitra:</strong> {{ $step['you'] }}</p>
                    <p><strong>Besuki:</strong> {{ $step['we'] }}</p>
                </article>
            @endforeach
        </div>
    </div>
</section>

<section class="section">
    <div class="wrap">
        <h2 class="title">Syarat kerja sama</h2>
        <dl class="terms">
            @foreach (config('besuki.maklon_terms') as $term => $value)
                <div>
                    <dt>{{ $term }}</dt>
                    <dd>{{ $value }}</dd>
                </div>
            @endforeach
        </dl>

        <h2 class="title">Contoh kemasan</h2>
        <div class="cards">
            @php $packImgs = ['img/generated/packaging-lineup.jpg', 'img/generated/maklon-packaging.jpg', 'assets/besuki/foto/kemasan-3.jpg']; @endphp
            @foreach (config('besuki.maklon_packaging') as $name)
                <div class="card">
                    <img src="{{ asset($packImgs[$loop->index] ?? 'img/generated/packaging-lineup.jpg') }}" alt="Kemasan {{ $name }}" width="370" height="370" loading="lazy">
                    <div><h3>{{ $name }}</h3></div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="section tint">
    <div class="wrap inquiry">
        <h2 class="title">Tanya Jawab Seputar Maklon</h2>
        <div class="faq-list" style="margin-bottom:40px">
            @foreach (config('besuki.faqs') as $faq)
                <details class="faq-item">
                    <summary>{{ $faq['q'] }}</summary>
                    <p>{{ $faq['a'] }}</p>
                </details>
            @endforeach
        </div>

        <h2 class="title">Tanyakan maklon</h2>
        @if (config('besuki.whatsapp'))
            <p>Pesan Anda dibuka di WhatsApp dan baru terkirim setelah Anda menekan kirim di sana.</p>
            <form data-whatsapp="{{ config('besuki.whatsapp') }}">
                <label for="nama">Nama</label>
                <input id="nama" name="Nama" autocomplete="name" required>
                <label for="produk">Produk</label>
                <select id="produk" name="Produk">
                    <option>Abon sapi</option>
                    <option>Abon ayam</option>
                    <option>Dendeng</option>
                    <option>Lainnya</option>
                </select>
                <label for="jumlah">Perkiraan jumlah</label>
                <input id="jumlah" name="Perkiraan jumlah" required>
                <label for="pesan">Keterangan (boleh dikosongkan)</label>
                <textarea id="pesan" name="Keterangan" rows="4"></textarea>
                <button type="submit" class="pill">Kirim lewat WhatsApp</button>
            </form>
        @else
            <p>Sampaikan produk yang ingin dibuat dan perkiraan jumlahnya.</p>
            <a class="pill" href="{{ url('/hubungi-kami') }}">Hubungi Besuki</a>
        @endif
    </div>
</section>
@endsection
