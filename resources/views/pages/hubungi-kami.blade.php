@extends('layouts.app')

@section('title', 'Hubungi Kami | Besuki - CV Besuki Jaya Hanuris Sejahtera')
@section('description', 'Hubungi CV Besuki Jaya Hanuris Sejahtera (BJHS / Besuki) di Dukuh Besuki, Desa Tanduk, Kec. Ampel, Kab. Boyolali, Jawa Tengah.')
@section('keywords', 'besuki, cv besuki jaya hanuris sejahtera, bjhs, abon besuki, dendeng, maklon pangan')
@section('body_class', 'career no-alert')

@section('content')
<section class="background">
    <img src="assets/besuki/besuki-hero.jpg" alt="">
    <div class="background-content">
                <p class="kicker">INFO</p>
                <h1>Hubungi Kami</h1>
        <span></span>
    </div>
</section>
<section class="wrappers contactUs">
    <div class="wrappers-box">
		<div class="cs-box2">
			<div class="box-left">
                <h2>Kantor Pusat &amp; Pabrik</h2>
                <span>
                    <p><span><strong>CV Besuki Jaya Hanuris Sejahtera</strong><br>
Jl. Besuki RT 02/RW 03,<br>
Dukuh Besuki, Desa Tanduk,<br>
Kecamatan Ampel,<br>
Kabupaten Boyolali,<br>
Jawa Tengah 57352<br>
<br>
Layanan Pelanggan &amp; Kemitraan Maklon<br>
Hubungi kami melalui formulir di samping.</span></p>

                </span>
                <div class="cp">
                    
                </div>
            </div>
            <div class="box-right">
                <div class="item">
					<h2>Layanan Konsumen</h2>
					<span>Silahkan klik tombol Formulir di bawah</span>
					<div class="call">
                                                <img src="assets/besuki/besuki-cs.jpg" alt="Layanan pelanggan Besuki (foto placeholder)">
                        						<div class="call-box">
                            							<a href="#" class="btn">FORMULIR</a>
                            						</div>
					</div>
				</div>
                <div class="item">
					<h2>Hubungan Bisnis</h2>
					<span>Silahkan pilih dan klik tombol di bawah </span>
					<div class="call">
                                                <img src="assets/besuki/besuki-cs.jpg" alt="Layanan pelanggan Besuki (foto placeholder)">
                        						<div class="call-box">
							<label for="select-advice">Pilih keperluan</label>
							<select class="select-advice" id="select-advice">
                                								<option value="{{ url('/hubungi-kami') }}">-</option>
                                							</select>
							<button type="button" class="btn btn-contact-form">FORMULIR</button>
						</div>
					</div>
				</div>
            </div>
        </div>
        <div class="maps">
			<figure>
				<img src="assets/besuki/besuki-factory.jpg" alt="Pabrik Besuki di Boyolali (foto placeholder)">
			</figure>
			
		</div>
		<img src="assets/besuki/besuki-decor-bawang.png" alt="" class="floatingTop" style="top: -33px;">
		<img src="assets/besuki/besuki-decor-serai.png" alt="" class="floatingBot" style="bottom: -2px;">

        
    </div>
</section>
@endsection

@push('scripts')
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
