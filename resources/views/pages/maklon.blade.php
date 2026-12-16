@extends('layouts.app')

@section('title', 'Maklon | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Layanan maklon abon dan dendeng dari CV Besuki Jaya Hanuris Sejahtera di Boyolali.')
@section('keywords', 'besuki, maklon abon, maklon dendeng, maklon pangan boyolali')

@section('content')
<x-hero title="Maklon" lead="Produksi pangan olahan dengan merek Anda" photo="pengiriman.jpg" />

<section class="section">
    <div class="wrap split">
        <img src="{{ asset('assets/besuki/foto/maklon.jpg') }}" alt="Pengisian kemasan (ilustrasi)" width="800" height="640">
        <div>
            <h2 class="title">Apa itu maklon</h2>
            <p>Maklon berarti Besuki memproduksi abon, dendeng, atau pangan olahan untuk dijual dengan merek mitra.</p>
            <p>Placeholder. Tambahkan jenis produk, jumlah pesanan minimum, pilihan kemasan, dan perkiraan waktu produksi.</p>
        </div>
    </div>
</section>

<section class="section maklon">
    <div class="wrap">
        <h2 class="title">Alur kerja sama</h2>
        @include('partials.maklon-steps')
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
            @foreach (config('besuki.maklon_packaging') as $name)
                <div class="card">
                    <img src="{{ asset('assets/besuki/foto/kemasan-' . $loop->iteration . '.jpg') }}" alt="" width="370" height="370" loading="lazy">
                    <div><h3>{{ $name }}</h3></div>
                </div>
            @endforeach
        </div>
    </div>
</section>

<section class="section tint">
    <div class="wrap inquiry">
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
