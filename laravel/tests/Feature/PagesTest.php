<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\File;
use Tests\TestCase;

class PagesTest extends TestCase
{
    public function test_home_renders_besuki_branding(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
        $response->assertSee('CV Besuki Jaya Hanuris Sejahtera');
        $response->assertSee('assets/logo/05-horizontal-navy.svg');
        $response->assertSee('assets/logo/01-utama-navy.svg');
        $response->assertSee('assets/logo/07-ikon-aplikasi.svg');
    }

    public function test_legacy_html_route_redirects_to_clean_slug(): void
    {
        $response = $this->get('/garudafood-com-filosofi.html');

        $response->assertRedirect('/filosofi');
    }

    public function test_legacy_history_slug_redirects_permanently(): void
    {
        $this->get('/sejarah-garudafood')->assertStatus(301)->assertRedirect('/sejarah-besuki');
        $this->get('/sejarah-besuki')->assertStatus(200);
    }

    public function test_removed_garudafood_pages_return_404(): void
    {
        foreach (['/en', '/chocolatos', '/rupsindonesia', '/prospektus'] as $uri) {
            $this->get($uri)->assertStatus(404);
        }
    }

    public function test_no_page_mentions_garudafood(): void
    {
        $files = File::glob(resource_path('views/{pages,partials,layouts}/*.blade.php'), GLOB_BRACE);

        foreach ($files as $file) {
            $this->assertStringNotContainsStringIgnoringCase('garuda', File::get($file), basename($file));
        }
    }

    public function test_all_page_views_return_200(): void
    {
        $files = File::glob(resource_path('views/pages/*.blade.php'));
        $this->assertNotEmpty($files);

        foreach ($files as $file) {
            $slug = str_replace('.blade.php', '', basename($file));
            $uri = $slug === 'home' ? '/' : '/' . $slug;

            $response = $this->get($uri);
            $response->assertStatus(200, "Failed rendering {$uri}");
        }

        foreach (config('besuki.empty_pages') as $slug => $page) {
            $this->get('/' . $slug)->assertOk()->assertSee($page['title']);
        }

        $this->get('/home')->assertStatus(301)->assertRedirect('/');
    }

    public function test_brand_and_article_pages_render(): void
    {
        $this->get('/merek/1')->assertOk()->assertSee('Abon Sapi Super 99');
        $this->get('/berita/1')->assertOk()->assertSee('Ekspansi Kapasitas Dapur Produksi Besuki');
        $this->get('/produk')->assertOk()->assertSee('Maklon (OEM &amp; White Label)', false);
        $this->get('/informasi-berita-dan-kegiatan')->assertOk()->assertSee('Penerapan CPPOB');
        $this->get('/')->assertOk()->assertSee('home-slider', false)->assertSee('Kabar dari Besuki');
        $this->get('/merek/99')->assertNotFound();
        $this->get('/berita/99')->assertNotFound();
    }

    public function test_maklon_page_and_home_company_sections(): void
    {
        $this->get('/maklon')->assertOk()->assertSee('Alur kerja sama')->assertSee('Packing &amp; Delivery', false);
        $this->get('/')->assertOk()->assertSeeInOrder(['Mengapa Besuki', 'Lini Produk &amp; Merek', 'Fasilitas produksi', 'Distribusi', 'Kabar dari Besuki', 'Ada rencana produk'], false)->assertSee('/maklon', false);
    }

    public function test_seo_sitemap_structured_data_and_noindex(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertSee('/maklon')->assertDontSee('/produk');
        $this->get('/')->assertOk()->assertSee('"@type":"Organization"', false)->assertSee('content="index,follow"', false);
        $this->get('/distribusi')->assertOk()->assertSee('content="noindex,follow"', false);
        $this->get('/berita/1')->assertOk()->assertSee('content="noindex,follow"', false);
    }

    public function test_header_controls_and_landmarks_are_keyboard_ready(): void
    {
        $html = $this->get('/')->assertOk()
            ->assertSee('<main id="konten"', false)
            ->assertSee('<button type="button" class="menu-mob"', false)
            ->getContent();

        $this->assertSame(6, substr_count($html, 'aria-controls="sub-'));
        $this->assertSame(1, substr_count($html, '<h1'));
    }

    public function test_missing_page_shows_branded_404(): void
    {
        $this->get('/tidak-ada')->assertNotFound()->assertSee('Halaman tidak ditemukan');
    }

    public function test_order_buttons_and_maklon_form_follow_whatsapp_setting(): void
    {
        config(['besuki.whatsapp' => '']);
        $this->get('/merek/1')->assertSee('Komposisi')->assertDontSee('wa.me', false);
        $this->get('/maklon')->assertSee('Syarat kerja sama')->assertDontSee('<form', false);

        config(['besuki.whatsapp' => '6200000000000']);
        $this->get('/merek/1')->assertSee('https://wa.me/6200000000000?text=Halo', false);
        $this->get('/maklon')->assertSee('data-whatsapp="6200000000000"', false);
        $this->get('/hubungi-kami')->assertSee('Chat WhatsApp')->assertDontSee('data-inactive', false);
    }
}
