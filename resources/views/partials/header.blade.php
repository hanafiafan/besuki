<header>
    <div class="wrapper">
        <button type="button" class="menu-mob" aria-label="Buka menu" aria-expanded="false" aria-controls="menu-utama">
            <img src="{{ asset('assets/27f69561f2ea038edafccc55.png') }}" alt="">
        </button>
        <div class="logo">
            <a href="{{ url('/') }}">
                <img src="{{ asset('assets/logo/05-horizontal-navy.svg') }}" alt="CV Besuki Jaya Hanuris Sejahtera">
            </a>
        </div>
        <button type="button" class="close-menu-mob" aria-label="Tutup menu">
            <img src="{{ asset('assets/bbe693a9428a681de5e92b47.png') }}" alt="">
        </button>
        <nav aria-label="Menu utama">
        <ul class="menu" id="menu-utama">
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-1">TENTANG BESUKI</button>
                <ul id="sub-1" style="display: none;">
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
                <button type="button" aria-expanded="false" aria-controls="sub-2">TATA KELOLA PERUSAHAAN</button>
                <ul id="sub-2" style="display: none;">
                    <li><a href="{{ url('/struktur-tata-kelola-id') }}">Struktur Tata Kelola</a></li>
                    <li><a href="{{ url('/manajemen-risiko') }}">Manajemen Risiko</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-3">KEBERLANJUTAN</button>
                <ul id="sub-3" style="display: none;">
                    <li><a href="{{ url('/sekilas-keberlanjutan') }}">Sekilas Keberlanjutan</a></li>
                    <li><a href="{{ url('/kegiatan-csr') }}">Kegiatan CSR</a></li>
                    <li><a href="{{ url('/ikhtisar-csr') }}">Ikhtisar</a></li>
                    <li><a href="{{ url('/kebijakan-k3l') }}">Kebijakan K3L</a></li>
                    <li><a href="{{ url('/kebijakan-csr') }}">Kebijakan CSR</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-4">BERITA DAN KEGIATAN</button>
                <ul id="sub-4" style="display: none;">
                    <li><a href="{{ url('/informasi-berita-dan-kegiatan') }}">Informasi Berita dan Kegiatan</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-5">KARIR</button>
                <ul id="sub-5" style="display: none;">
                    <li><a href="{{ url('/info-karir2') }}">Info Karir</a></li>
                </ul>
            </li>
            <li class="dropdown">
                <button type="button" aria-expanded="false" aria-controls="sub-6">INFO</button>
                <ul id="sub-6" style="display: none;">
                    <li><a href="{{ url('/hubungi-kami') }}">Hubungi Kami</a></li>
                </ul>
            </li>
        </ul>
        </nav>
        
    </div>
</header>
