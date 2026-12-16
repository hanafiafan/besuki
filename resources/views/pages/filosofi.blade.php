@extends('layouts.app')

@section('title', 'Filosofi | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Filosofi CV Besuki Jaya Hanuris Sejahtera (Besuki)')
@section('keywords', 'Filosofi Besuki, CV Besuki Jaya Hanuris Sejahtera, BJHS')
@section('body_class', 'about no-alert')

@section('content')
<section class="background">
        <img src="assets/besuki/besuki-hero.jpg" alt="">
        <div class="background-content">
            <p class="kicker">TENTANG BESUKI</p>
            <h1>Semangat Pendiri</h1>
            <span>Sukses itu lahir dari kejujuran, keuletan dan ketekunan yang diiringi doa</span>
        </div>
    </section>
    <section class="wrappers vision">
        <div class="wrappers-box">
            <img src="assets/besuki/besuki-teamwork.jpg" alt="Tim Besuki (foto placeholder)">
            <div class="vision-content">
                <h2>Visi</h2>

<p><span style="color:#ffffff">Menjadi produsen pangan olahan dan mitra maklon terpercaya di Indonesia dengan pertumbuhan berkelanjutan melalui kualitas, kehalalan, dan inovasi.</span></p>

<h2>Misi</h2>

<p><span style="color:#ffffff">Menghadirkan produk pangan olahan berkualitas tinggi yang higienis, halal, dan bernilai tambah bagi konsumen, mitra bisnis, serta masyarakat sekitar.</span></p>

            </div>
        </div>
    </section>
    <section class="grid">
        <div class="grid-content">
            <h2>Filosofi Besuki</h2>
            <div class="box">
                                    <div class="boxTri" style="height: 477px;">
                        <div>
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
                    </div>
                                    <div class="boxTri" style="height: 477px;">
                        <div>
                            <h3>Cepat dan Unggul Dalam Inovasi</h3>
                            <ol>
	<li>Berani untuk keluar dari zona nyaman.</li>
	<li>Proaktif, kreatif, cepat dan berkesinambungan dalam menghasilkan inovasi.</li>
	<li>Tidak menunda penyelesaian pekerjaan</li>
	<li>Inovasi adalah usaha untuk melembagakan perubahan secara cepat dan berkesinambungan untuk memberikan nilai tambah pada perusahaan dengan bertumpu pada kemampuan sumber daya manusia dan kekuatan teknologi</li>
	<li>Mengembangkan kapabilitas organisasi dengan menciptakan pemimpin-pemimpin baru.</li>
</ol>

                        </div>
                    </div>
                                    <div class="boxTri" style="height: 477px;">
                        <div>
                            <h3>Persatuan Melalui Keharmonisan</h3>
                            <ol>
	<li>Persatuan adalah sebuah proses yang bertolak dari persamaan dan menyikapi perbedaan sebagai hal yang saling melengkapi untuk mencapai sinergi.</li>
	<li>Saling menghormati dan membutuhkan antara perusahaan dengan karyawan dan antara sesama karyawan sebagai suatu komunitas yang harmonis.</li>
	<li>Mengembangkan rasa memiliki dan bertanggung jawab untuk memajukan perusahaan.</li>
	<li>Holistik dan berpikir integratif.</li>
	<li>Menjadikan seluruh mata rantai bisnis sebagai suatu organisasi yang utuh, harmonis dan sinergis.</li>
</ol>

                        </div>
                    </div>
                                    <div class="boxTri" style="height: 477px;">
                        <div>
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
                    </div>
                                    <div class="boxTri" style="height: 477px;">
                        <div>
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
                            <img src="assets/besuki/besuki-decor-bawang.png" alt="" class="floatingTop" style="top: -42px;">
            <img src="assets/besuki/besuki-decor-serai.png" alt="" class="floatingBot" style="bottom: -68px;">
        </div>
    </div></section>
@endsection

@push('scripts')
<script>
$(document).ready(function(){
            var win = window.innerWidth;
    
            if (win > 768) {
                var highestBox = 0;
                    
                $('.box .boxTri').each(function(){
                    if ($(this).height() > highestBox) {
                        highestBox = $(this).innerHeight();
                    }
                });
                
                $('.box .boxTri').height(highestBox);
            }else{
                $('.box .boxTri').height('auto');
            }
        });
</script>
<script>(function(){
    var IDX=[];
    function apply(){
      $('.slick-initialized').each(function(i){
        var $s=$(this);
        try { $s.slick('slickPause'); } catch(e) {}
        if (IDX[i] != null) { try { $s.slick('slickGoTo', IDX[i]); } catch(e) {} }
      });
    }
    $(apply);
    setTimeout(apply, 400);
    setTimeout(apply, 1500);
  })();</script>
@endpush
