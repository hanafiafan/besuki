<footer>
    <div class="wrap foot">
        <div>
            <a class="foot-logo" href="{{ url('/') }}" style="display:inline-block;margin-bottom:14px">
                <img src="{{ asset('assets/logo/01-utama-navy.svg') }}" alt="CV Besuki Jaya Hanuris Sejahtera" width="142" height="84" loading="lazy">
            </a>
            <p style="font-size:13px;color:#9fb0cc;margin:0">Produsen abon sapi, abon ayam, dendeng sapi, serta mitra maklon (OEM &amp; White Label) berstandar CPPOB sejak {{ config('besuki.founded') }}.</p>
        </div>
        <nav class="foot-nav" aria-label="Menu kaki halaman">
            <h2>Perusahaan</h2>
            <a href="{{ url('/filosofi') }}">Filosofi &amp; Tata Kelola</a>
            <a href="{{ url('/produk') }}">Produk &amp; Merek</a>
            <a href="{{ url('/maklon') }}">Layanan Maklon (OEM)</a>
            <a href="{{ url('/informasi-berita-dan-kegiatan') }}">Berita &amp; Kegiatan</a>
            <a href="{{ url('/hubungi-kami') }}">Hubungi Kami</a>
        </nav>
        <div>
            <h2>Kantor Pusat &amp; Pabrik</h2>
            <p>{{ config('besuki.address') }}</p>
            <p>
                @if (config('besuki.whatsapp'))
                    Telp / WhatsApp: <a href="https://wa.me/{{ config('besuki.whatsapp') }}" target="_blank" rel="noopener noreferrer">{{ config('besuki.phone_intl') }}</a><br>
                @endif
                Email: <a href="mailto:{{ config('besuki.email') }}">{{ config('besuki.email') }}</a>
            </p>
        </div>
        <div>
            <h2>Legalitas &amp; Saluran Resmi</h2>
            <p style="margin-bottom:10px">
                NIB BJHS: <span class="mono">{{ config('besuki.nib_bjhs') }}</span><br>
                Halal BPJPH: <span class="mono">{{ config('besuki.halal_number') }}</span>
            </p>
            <div class="social">
                <a href="{{ config('besuki.socials.instagram.url') }}" target="_blank" rel="noopener noreferrer"><img src="{{ asset('assets/ab5630e5282bd37916b48f34.png') }}" alt="Instagram {{ config('besuki.socials.instagram.handle') }}" width="22" height="22" loading="lazy"></a>
                <a href="{{ config('besuki.socials.tiktok.url') }}" target="_blank" rel="noopener noreferrer"><img src="{{ asset('assets/488b91a9fde8caae92d418c6.png') }}" alt="TikTok {{ config('besuki.socials.tiktok.handle') }}" width="22" height="22" loading="lazy"></a>
            </div>
        </div>
    </div>
    <div class="foot-bottom">
        <div class="foot-bottom-in">
            <span>&copy; 2026 {{ config('besuki.name') }}. Seluruh hak cipta dilindungi.</span>
            <span>BPOM RI MD · Halal BPJPH ({{ config('besuki.halal_product_count') }} Produk) · CPPOB · SPP-IRT</span>
        </div>
    </div>
</footer>
