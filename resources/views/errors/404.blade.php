@extends('layouts.app')

@section('title', 'Halaman tidak ditemukan | Besuki')
@section('robots', 'noindex,follow')

@section('content')
<div class="ph-empty">
    <h1 class="ph-title">Halaman tidak ditemukan</h1>
    <p>Alamat yang Anda buka tidak ada atau sudah dipindahkan.</p>
    <a class="btn ph-pill" href="{{ url('/') }}">Kembali ke beranda</a>
    <a class="ph-pill ph-pill-line" href="{{ url('/hubungi-kami') }}">Hubungi Besuki</a>
</div>
@endsection
