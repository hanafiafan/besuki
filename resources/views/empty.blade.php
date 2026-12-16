@extends('layouts.app')

@section('title', $title . ' | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', $title . ' CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki).')
@section('robots', 'noindex,follow')

@section('content')
<x-hero :kicker="$kicker" :title="$title" />
<div class="empty wrap">
    <h2>Halaman ini sedang disusun</h2>
    <p>Isinya belum tersedia. Untuk pertanyaan tentang topik ini, hubungi tim Besuki.</p>
    <a class="pill" href="{{ url('/hubungi-kami') }}">Hubungi Besuki</a>
    <a class="pill pill-line" href="{{ url('/') }}">Kembali ke beranda</a>
</div>
@endsection
