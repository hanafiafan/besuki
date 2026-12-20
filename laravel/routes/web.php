<?php

use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => view('pages.home'))->name('home');
Route::get('/index.html', fn () => redirect('/'))->name('home.index');
Route::get('/garudafood-com-{slug}.html', fn (string $slug) => redirect('/' . $slug))
    ->where('slug', '[A-Za-z0-9\-]+')
    ->name('pages.legacy');
Route::get('/sejarah-garudafood', fn () => redirect('/sejarah-besuki', 301))->name('pages.sejarah.legacy');

// Hanya halaman dengan konten asli; tambahkan halaman lain setelah isinya siap.
Route::get('/sitemap.xml', function () {
    $urls = collect(['/', '/filosofi', '/maklon', '/hubungi-kami'])
        ->map(fn ($path) => '  <url><loc>'.e(url($path)).'</loc></url>')
        ->implode("\n");

    return response('<?xml version="1.0" encoding="UTF-8"?>'."\n".'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'."\n".$urls."\n".'</urlset>')
        ->header('Content-Type', 'application/xml');
})->name('sitemap');

// Konsep desain beranda untuk dibandingkan; hapus setelah diputuskan.
Route::view('/konsep', 'konsep');

// Halaman merek dan artikel placeholder (data di config/besuki.php)
Route::get('/merek/{id}', function (int $id) {
    $brand = collect(config('besuki.brands'))->firstWhere('id', $id);
    abort_unless($brand, 404);

    return view('placeholder.brand', ['brand' => $brand]);
})->whereNumber('id')->name('brand.show');

Route::get('/berita/{id}', function (int $id) {
    $article = collect(config('besuki.news'))->firstWhere('id', $id);
    abort_unless($article, 404);

    return view('placeholder.article', ['article' => $article]);
})->whereNumber('id')->name('news.show');

Route::get('/{slug}', [PageController::class, 'show'])
    ->where('slug', '[A-Za-z0-9\-]+')
    ->name('pages.show');
