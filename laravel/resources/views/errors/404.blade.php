@extends('layouts.app')

@section('title', 'Halaman tidak ditemukan | Besuki')
@section('robots', 'noindex,follow')

@section('content')
<div class="empty wrap">
    <h1>Halaman tidak ditemukan</h1>
    <p>Alamat yang Anda buka tidak ada atau sudah dipindahkan.</p>
    <a class="pill" href="{{ url('/') }}">Kembali ke beranda</a>
    <a class="pill pill-line" href="{{ url('/hubungi-kami') }}">Hubungi Besuki</a>
</div>
@endsection
