<?php
// Kök .htaccess'teki ErrorDocument 404 buraya düşer ve isteğin yoluna göre doğru 404 gövdesini gerçek 404 koduyla verir.
// Eskiden bu seçim alt dizinlerdeki .htaccess dosyalarıyla yapılıyordu; LiteSpeed kendi .htaccess'i olan dizinin
// adresine (/en, /bayilerimiz, /en/locations) eğik çizgi ekleyip kök kuralla sonsuz döngüye girdiği için kaldırıldı.
// Seçim mantığı yerel test sunucusuyla (scripts/sunucu.ts) aynıdır.

declare(strict_types=1);

$istek = $_SERVER['REDIRECT_URL'] ?? $_SERVER['REQUEST_URI'] ?? '/';
$yol = parse_url((string) $istek, PHP_URL_PATH);
if (!is_string($yol) || $yol === '') {
    $yol = '/';
}

if (preg_match('#^/bayilerimiz/[^/]+/?$#', $yol) === 1) {
    // Bilinmeyen bayi: istemci router'ının 404 içeriğini çizdiği kabuk (hidrasyon uyuşmazlığı olmasın diye).
    $dosya = '/__spa-fallback.html';
} elseif (preg_match('#^/en/locations/[^/]+/?$#', $yol) === 1) {
    $dosya = '/en/locations/__bilinmeyen.html';
} elseif ($yol === '/en' || str_starts_with($yol, '/en/')) {
    $dosya = '/en/404/index.html';
} else {
    $dosya = '/404/index.html';
}

http_response_code(404);
header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-cache');
$tam = __DIR__ . $dosya;
if (is_file($tam)) {
    readfile($tam);
} else {
    echo '404';
}
