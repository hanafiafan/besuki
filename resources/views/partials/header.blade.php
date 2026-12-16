<header>
    <div class="wrapper">
        <div class="menu-mob">
            <img src="{{ asset('assets/27f69561f2ea038edafccc55.png') }}" alt="Menu">
        </div>
        <div class="logo">
            <a href="{{ url('/') }}">
                <img src="{{ asset('assets/logo/05-horizontal-navy.svg') }}" alt="CV Besuki Jaya Hanuris Sejahtera">
            </a>
        </div>
        <div class="search-mob">
            <img src="{{ asset('assets/69630c7cfc7c8d283f34c823.png') }}" class="btn-search-mob" alt="Cari">
            <div class="search-box">
                <form action="#clone-demo" method="GET">
                    <input type="text" name="q" placeholder="Cari..." aria-label="Cari">
                </form>
                <img src="{{ asset('assets/6e4935aeb745b22a815ec163.png') }}" class="btn-close-search" alt="Tutup">
            </div>
        </div>
        <ul class="menu">
            <li class="dropdown">
                TENTANG BESUKI
                <ul style="display: none;">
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
                TATA KELOLA PERUSAHAAN
                <ul style="display: none;">
                    <li><a href="{{ url('/struktur-tata-kelola-id') }}">Struktur Tata Kelola</a></li>
                    <li><a href="{{ url('/manajemen-risiko') }}">Manajemen Risiko</a></li>
                </ul>
            </li>
            <li class="dropdown">
                KEBERLANJUTAN
                <ul style="display: none;">
                    <li><a href="{{ url('/sekilas-keberlanjutan') }}">Sekilas Keberlanjutan</a></li>
                    <li><a href="{{ url('/kegiatan-csr') }}">Kegiatan CSR</a></li>
                    <li><a href="{{ url('/ikhtisar-csr') }}">Ikhtisar</a></li>
                    <li><a href="{{ url('/kebijakan-k3l') }}">Kebijakan K3L</a></li>
                    <li><a href="{{ url('/kebijakan-csr') }}">Kebijakan CSR</a></li>
                </ul>
            </li>
            <li class="dropdown">
                BERITA DAN KEGIATAN
                <ul style="display: none;">
                    <li><a href="{{ url('/informasi-berita-dan-kegiatan') }}">Informasi Berita dan Kegiatan</a></li>
                </ul>
            </li>
            <li class="dropdown">
                KARIR
                <ul style="display: none;">
                    <li><a href="{{ url('/info-karir2') }}">Info Karir</a></li>
                </ul>
            </li>
            <li class="dropdown">
                INFO
                <ul style="display: none;">
                    <li><a href="{{ url('/hubungi-kami') }}">Hubungi Kami</a></li>
                </ul>
            </li>
            <li class="search">
                <img src="{{ asset('assets/69630c7cfc7c8d283f34c823.png') }}" class="btn-search" alt="Cari">
                <div class="search-box">
                    <form action="#clone-demo" method="GET">
                        <input type="text" name="q" placeholder="Cari..." aria-label="Cari">
                    </form>
                    <img src="{{ asset('assets/6e4935aeb745b22a815ec163.png') }}" class="btn-close" alt="Tutup">
                </div>
            </li>
        </ul>
        <div class="close-menu-mob">
            <img src="{{ asset('assets/bbe693a9428a681de5e92b47.png') }}" alt="Tutup Menu">
        </div>
    </div>
</header>
