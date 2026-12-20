<?php

declare(strict_types=1);

use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;

$baseDir = dirname(__DIR__);
require $baseDir . '/vendor/autoload.php';

$baseUrl = 'https://prod2.besukijaya.co.id';
putenv("APP_URL={$baseUrl}");
$_ENV['APP_URL'] = $baseUrl;
$_SERVER['APP_URL'] = $baseUrl;

$app = require $baseDir . '/bootstrap/app.php';
/** @var Kernel $kernel */
$kernel = $app->make(Kernel::class);
$kernel->bootstrap();
$app->instance('request', Request::create($baseUrl, 'GET', [], [], [], [
    'HTTP_HOST' => 'prod2.besukijaya.co.id',
    'HTTPS' => 'on',
]));
config(['app.url' => $baseUrl]);
\Illuminate\Support\Facades\URL::forceRootUrl($baseUrl);
\Illuminate\Support\Facades\URL::forceScheme('https');

$distDir = $baseDir . '/dist';

$deleteDir = static function (string $dir) use (&$deleteDir): void {
    if (!is_dir($dir)) {
        return;
    }
    foreach (scandir($dir) as $item) {
        if ($item === '.' || $item === '..') {
            continue;
        }
        $path = $dir . DIRECTORY_SEPARATOR . $item;
        is_dir($path) ? $deleteDir($path) : unlink($path);
    }
    rmdir($dir);
};

$copyDir = static function (string $src, string $dst) use (&$copyDir): void {
    if (!is_dir($dst)) {
        mkdir($dst, 0777, true);
    }
    foreach (scandir($src) as $item) {
        if ($item === '.' || $item === '..') {
            continue;
        }
        if (in_array($item, ['index.php', '.htaccess'], true)) {
            continue;
        }
        $srcPath = $src . DIRECTORY_SEPARATOR . $item;
        $dstPath = $dst . DIRECTORY_SEPARATOR . $item;
        if (is_dir($srcPath)) {
            $copyDir($srcPath, $dstPath);
        } else {
            copy($srcPath, $dstPath);
        }
    }
};

$deleteDir($distDir);
mkdir($distDir, 0777, true);

// 1. Copy public static assets
$copyDir($baseDir . '/public', $distDir);

// 2. Collect routes to pre-render
$routes = [
    '/' => 'index.html',
    '/filosofi' => 'filosofi/index.html',
    '/produk' => 'produk/index.html',
    '/maklon' => 'maklon/index.html',
    '/informasi-berita-dan-kegiatan' => 'informasi-berita-dan-kegiatan/index.html',
    '/hubungi-kami' => 'hubungi-kami/index.html',
    '/sitemap.xml' => 'sitemap.xml',
];

foreach (config('besuki.brands', []) as $brand) {
    $id = $brand['id'];
    $routes["/merek/{$id}"] = "merek/{$id}/index.html";
}

foreach (config('besuki.news', []) as $article) {
    $id = $article['id'];
    $routes["/berita/{$id}"] = "berita/{$id}/index.html";
}

foreach (array_keys(config('besuki.empty_pages', [])) as $slug) {
    $routes["/{$slug}"] = "{$slug}/index.html";
}

$exported = 0;
foreach ($routes as $uri => $outRel) {
    $request = Request::create($baseUrl . $uri, 'GET', [], [], [], [
        'HTTP_HOST' => 'prod2.besukijaya.co.id',
        'HTTPS' => 'on',
    ]);
    $response = $kernel->handle($request);
    $status = $response->getStatusCode();
    if ($status !== 200) {
        fwrite(STDERR, "ERROR: {$uri} returned HTTP {$status}\n");
        exit(1);
    }

    $outPath = $distDir . '/' . $outRel;
    $outDir = dirname($outPath);
    if (!is_dir($outDir)) {
        mkdir($outDir, 0777, true);
    }

    $content = (string) $response->getContent();
    // Convert absolute asset/internal hrefs on same origin to root-relative paths for seamless Vercel preview + custom domain
    if (str_ends_with($outRel, '.html')) {
        $content = str_replace(
            ['href="' . $baseUrl . '"', 'href="' . $baseUrl . '/', 'src="' . $baseUrl . '/', 'srcset="' . $baseUrl . '/'],
            ['href="/"', 'href="/', 'src="/', 'srcset="/'],
            $content
        );
    }

    file_put_contents($outPath, $content);
    $kernel->terminate($request, $response);
    $exported++;
}

// 3. Export branded 404.html
$req404 = Request::create($baseUrl . '/tidak-ada', 'GET', [], [], [], [
    'HTTP_HOST' => 'prod2.besukijaya.co.id',
    'HTTPS' => 'on',
]);
$res404 = $kernel->handle($req404);
$html404 = str_replace(
    ['href="' . $baseUrl . '"', 'href="' . $baseUrl . '/', 'src="' . $baseUrl . '/', 'srcset="' . $baseUrl . '/'],
    ['href="/"', 'href="/', 'src="/', 'srcset="/'],
    (string) $res404->getContent()
);
file_put_contents($distDir . '/404.html', $html404);
$kernel->terminate($req404, $res404);

// 4. Write vercel.json
$vercelConfig = [
    'cleanUrls' => true,
    'trailingSlash' => false,
    'redirects' => [
        ['source' => '/home', 'destination' => '/', 'permanent' => true],
        ['source' => '/index.html', 'destination' => '/', 'permanent' => true],
        ['source' => '/sejarah-garudafood', 'destination' => '/sejarah-besuki', 'permanent' => true],
        ['source' => '/garudafood-com-:slug.html', 'destination' => '/:slug', 'permanent' => true],
    ],
];
file_put_contents($distDir . '/vercel.json', json_encode($vercelConfig, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . "\n");

echo "Exported {$exported} routes + 404.html + static assets to {$distDir}\n";
