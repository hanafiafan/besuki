<div class="topbar">
    <div class="topbar-in">
        <span>CV Besuki Jaya Hanuris Sejahtera · NIB {{ config('besuki.nib_bjhs') }} · Boyolali, Jawa Tengah</span>
        <div class="topbar-links">
            @if (config('besuki.whatsapp'))
                <a href="https://wa.me/{{ config('besuki.whatsapp') }}" target="_blank" rel="noopener noreferrer">Telp/WA: {{ config('besuki.phone_intl') }}</a>
            @endif
            <a href="mailto:{{ config('besuki.email') }}">{{ config('besuki.email') }}</a>
        </div>
    </div>
</div>
<header>
    <div class="bar">
        <button type="button" class="menu-mob" aria-label="Buka menu" aria-expanded="false" aria-controls="menu-utama"><span></span></button>
        <a class="logo" href="{{ url('/') }}">
            <img src="{{ asset('assets/logo/05-horizontal-navy.svg') }}" alt="CV Besuki Jaya Hanuris Sejahtera" width="190" height="40">
        </a>
        <nav aria-label="Menu utama">
        <ul class="menu" id="menu-utama">
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-1">Tentang Besuki</button>
                <ul id="sub-1">
                    <li><a href="{{ url('/filosofi') }}">Filosofi</a></li>
                    <li><a href="{{ url('/sejarah-besuki') }}">Sejarah Besuki</a></li>
                    <li><a href="{{ url('/produk') }}">Produk</a></li>
                    <li><a href="{{ url('/maklon') }}">Maklon</a></li>
                    <li><a href="{{ url('/distribusi') }}">Distribusi</a></li>
                    <li><a href="{{ url('/penghargaan') }}">Penghargaan</a></li>
                    <li><a href="{{ url('/struktur-perusahaan-id') }}">Struktur Perusahaan</a></li>
                    <li><a href="{{ url('/struktur-organisasi-id') }}">Struktur Organisasi</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-2">Tata Kelola</button>
                <ul id="sub-2">
                    <li><a href="{{ url('/struktur-tata-kelola-id') }}">Struktur Tata Kelola</a></li>
                    <li><a href="{{ url('/manajemen-risiko') }}">Manajemen Risiko</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-3">Keberlanjutan</button>
                <ul id="sub-3">
                    <li><a href="{{ url('/sekilas-keberlanjutan') }}">Sekilas Keberlanjutan</a></li>
                    <li><a href="{{ url('/kegiatan-csr') }}">Kegiatan CSR</a></li>
                    <li><a href="{{ url('/ikhtisar-csr') }}">Ikhtisar</a></li>
                    <li><a href="{{ url('/kebijakan-k3l') }}">Kebijakan K3L</a></li>
                    <li><a href="{{ url('/kebijakan-csr') }}">Kebijakan CSR</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-4">Berita dan Kegiatan</button>
                <ul id="sub-4">
                    <li><a href="{{ url('/informasi-berita-dan-kegiatan') }}">Informasi Berita dan Kegiatan</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-5">Karir</button>
                <ul id="sub-5">
                    <li><a href="{{ url('/info-karir2') }}">Info Karir</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-6">Info</button>
                <ul id="sub-6">
                    <li><a href="{{ url('/hubungi-kami') }}">Hubungi Kami</a></li>
                </ul>
            </li>
        </ul>
        </nav>
        <a class="nav-cta" href="{{ url('/hubungi-kami') }}">Minta Penawaran</a>
    </div>
</header>
