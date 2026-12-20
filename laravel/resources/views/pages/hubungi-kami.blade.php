@extends('layouts.app')

@section('title', 'Hubungi Kami | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Hubungi CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) di Dukuh Besuki, Desa Tanduk, Kec. Ampel, Kab. Boyolali, Jawa Tengah.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')

@section('content')
<x-hero title="Hubungi Kami" />

<section class="section">
    <div class="wrap contact">
        <div>
            <h2>Kantor Pusat &amp; Pabrik</h2>
            <p><strong>{{ config('besuki.name') }}</strong><br>
                {{ config('besuki.address') }}</p>
            <p><strong>WhatsApp:</strong> <a href="https://wa.me/{{ config('besuki.whatsapp') }}" target="_blank" rel="noopener noreferrer">{{ config('besuki.phone_intl') }}</a><br>
               <strong>Email:</strong> <a href="mailto:{{ config('besuki.email') }}">{{ config('besuki.email') }}</a><br>
               <strong>Instagram:</strong> @abonbesukijaya.id · <strong>TikTok:</strong> @abonbesukijaya</p>
        </div>
        <div class="contact-card">
            <h2>Layanan Konsumen</h2>
            <p>{{ config('besuki.whatsapp') ? 'Hubungi kami lewat WhatsApp.' : 'Silakan klik tombol Formulir di bawah.' }}</p>
            @if (config('besuki.whatsapp'))
                <x-order message="Halo Besuki, saya ingin bertanya tentang produk." label="Chat WhatsApp" />
            @else
                <button type="button" class="pill" data-inactive>Formulir</button>
            @endif
        </div>
        <div class="contact-card">
            <h2>Hubungan Bisnis</h2>
            <p>{{ config('besuki.whatsapp') ? 'Hubungi kami lewat WhatsApp.' : 'Silakan klik tombol Formulir di bawah.' }}</p>
            @if (config('besuki.whatsapp'))
                <x-order message="Halo Besuki, saya ingin membahas kerja sama bisnis." label="Chat WhatsApp" />
            @else
                <button type="button" class="pill" data-inactive>Formulir</button>
            @endif
        </div>
    </div>
    <div class="wrap">
        <img class="map" src="{{ asset('assets/besuki/foto/bahan.jpg') }}" alt="Abon sapi di mangkuk (ilustrasi)" width="716" height="846" loading="lazy">
    </div>
</section>
@endsection
