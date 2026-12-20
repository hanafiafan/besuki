@extends('layouts.app')

@section('title', 'Filosofi | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Filosofi CV Besuki Jaya Hanuris Sejahtera (Besuki)')
@section('keywords', 'Filosofi Besuki, CV Besuki Jaya Hanuris Sejahtera, BJHS')

@section('content')
<x-hero title="Semangat Pendiri" lead="Sukses itu lahir dari kejujuran, keuletan dan ketekunan yang diiringi doa" />

<section class="wrap lift vision">
    <img src="{{ asset('img/generated/heritage-braising.jpg') }}" alt="Perebusan daging sapi bersama rempah di dapur Besuki sejak 1984" width="1370" height="440">
    <div>
        <h2>Visi</h2>
        <p>Menjadi pelopor dalam produk abon dan dendeng sapi yang paling terpercaya di Indonesia dengan menetapkan tolok ukur untuk keamanan pangan, kualitas, dan inovasi yang unggul bagi konsumen.</p>
        <h2>Misi</h2>
        <p>Membuat abon dan dendeng sapi berkualitas tinggi dengan standar CPPOB dan kontrol CCP, berizin edar resmi (BPOM RI MD, SPP-IRT, Halal BPJPH), memperluas pasar nasional, serta memberdayakan SDM di sekitar Dukuh Besuki, Boyolali.</p>
    </div>
</section>

<section class="section">
    <div class="wrap">
        <h2 class="title">Filosofi Besuki</h2>
        <div class="values">
            <div class="value">
                <h3>Bekerja Cerdas Dalam Budaya Pembelajaran</h3>
                <ol>
                <li>Bekerja secara cerdas adalah sikap dalam bekerja yang mengutamakan penguasaan seluruh aspek pekerjaan secara mendalam dalam budaya pembelajaran.</li>
                <li>Budaya pembelajaran adalah pola sikap yang melembagakan belajar sebagai proses kehidupan.</li>
                <li>Membiasakan diri untuk bekerja berdasarkan rencana dan melakukan evaluasi sesuai dengan standar kerja yang ditetapkan (KPI).</li>
                <li>Saling berbagi serta mendayagunakan pengetahuan dan pengalaman untuk kemajuan bersama.</li>
                <li>Membiasakan diri berbicara dan bekerja berdasarkan informasi yang berguna dan tepat.</li>
                <li>Rajin, gigih dan tekun serta konsisten dalam bekerja.</li>
                </ol>
            </div>
            <div class="value">
                <h3>Cepat dan Unggul Dalam Inovasi</h3>
                <ol>
                <li>Berani untuk keluar dari zona nyaman.</li>
                <li>Proaktif, kreatif, cepat dan berkesinambungan dalam menghasilkan inovasi.</li>
                <li>Tidak menunda penyelesaian pekerjaan</li>
                <li>Inovasi adalah usaha untuk melembagakan perubahan secara cepat dan berkesinambungan untuk memberikan nilai tambah pada perusahaan dengan bertumpu pada kemampuan sumber daya manusia dan kekuatan teknologi</li>
                <li>Mengembangkan kapabilitas organisasi dengan menciptakan pemimpin-pemimpin baru.</li>
                </ol>
            </div>
            <div class="value">
                <h3>Persatuan Melalui Keharmonisan</h3>
                <ol>
                <li>Persatuan adalah sebuah proses yang bertolak dari persamaan dan menyikapi perbedaan sebagai hal yang saling melengkapi untuk mencapai sinergi.</li>
                <li>Saling menghormati dan membutuhkan antara perusahaan dengan karyawan dan antara sesama karyawan sebagai suatu komunitas yang harmonis.</li>
                <li>Mengembangkan rasa memiliki dan bertanggung jawab untuk memajukan perusahaan.</li>
                <li>Holistik dan berpikir integratif.</li>
                <li>Menjadikan seluruh mata rantai bisnis sebagai suatu organisasi yang utuh, harmonis dan sinergis.</li>
                </ol>
            </div>
            <div class="value">
                <h3>Etika Bisnis</h3>
                <ol>
                <li>Menggunakan norma-norma yang berlaku di dalam masyarakat dalam berinteraksi dan mengelola lingkungan bisnis.</li>
                <li>Etika bisnis meliputi:&nbsp;</li>
                </ol>
                <ul>
                <li>Consumer</li>
                <li>Karyawan</li>
                <li>Partner Bisnis</li>
                <li>Pemegang saham</li>
                <li>Sosial &amp; Masyarakat</li>
                <li>Pesaing</li>
                <li>Negara</li>
                <li>Lingkungan</li>
                </ul>
            </div>
            <div class="value">
                <h3>Nilai - Nilai Kemanusiaan</h3>
                <ol>
                <li>Cinta. (Cintai semua, layani semua)</li>
                <li>Kebenaran. (Kebenaran sejati adalah Tuhan)</li>
                <li>Kedamaian dalam pikiran. (Mampu Mengendalikan Kesadaran dan Pikiran Kita Setiap Saat)</li>
                <li>Kebajikan. (Bekerja adalah ibadah)</li>
                <li>Tanpa kekerasan. (Selalu menolong, tidak pernah menyakiti)</li>
                </ol>
            </div>
        </div>
    </div>
</section>

<section class="section tint">
    <div class="wrap">
        <span class="kicker">Nilai Inti Korporasi</span>
        <h2 class="title">Pilar Nilai &amp; Tata Kelola</h2>
        <div class="values" style="margin-bottom:48px">
            @foreach (config('besuki.company_values') as $val)
                <div class="value">
                    <h3>{{ $val['title'] }}</h3>
                    <p style="color:var(--muted);font-size:14px">{{ $val['text'] }}</p>
                </div>
            @endforeach
        </div>

        <span class="kicker">Rekam Jejak Sejak 1984</span>
        <h2 class="title">Tonggak Perjalanan Besuki</h2>
        <div class="timeline-grid" style="margin-bottom:48px">
            @foreach (config('besuki.milestones') as $ms)
                <article class="timeline-card">
                    <span class="timeline-year">{{ $ms['year'] }}</span>
                    <h3>{{ $ms['title'] }}</h3>
                    <p style="color:var(--muted);font-size:13.5px;margin:0">{{ $ms['text'] }}</p>
                </article>
            @endforeach
        </div>

        <span class="kicker">Tata Kelola &amp; Kepatuhan</span>
        <h2 class="title">Komitmen Keamanan Pangan &amp; Kemitraan</h2>
        <div class="gov-grid">
            @foreach (config('besuki.governance_pillars') as $gov)
                <article class="gov-card">
                    <h3>{{ $gov['title'] }}</h3>
                    <p>{{ $gov['desc'] }}</p>
                </article>
            @endforeach
        </div>
    </div>
</section>
@endsection
