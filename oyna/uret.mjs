// oyna/index.html ve oyna/<mod>/index.html sayfalarını üretir: node oyna/uret.mjs
// Kimlik, ad ve açıklama uygulamadaki src/config.ts MODLAR listesiyle aynı olmalı (gizli modlar hariç).
import { mkdirSync, writeFileSync } from 'node:fs';

const MODLAR = [
  ['sifre', 'Şifre', '5 harfli şifreyi sayılarla çöz'],
  ['fiyat', 'Fiyat', 'Eski bir fiyatı ±%10 farkla tahmin et'],
  ['harita', 'Harita', "Silüetten Türkiye'nin ilini bul"],
  ['ulke', 'Ülke', 'Silüetten dünya ülkesini bul'],
  ['kelime', 'Kelime', '5 harfli günün kelimesini bul'],
  ['grupla', 'Grupla', "16 kelimeyi 4'lü gruplara ayır"],
  ['sayi', 'Sayı', 'Günün sorusunun sayısını tahmin et'],
  ['sirala', 'Sırala', 'Günün 6 kartını doğru sıraya diz'],
  ['aci', 'Açı', 'İki ışın arasındaki açıyı derece olarak bil'],
  ['komsu', 'Komşu', 'Komşularından ili ya da ülkeyi bul'],
];
const KOK = 'https://cenkerarin.github.io/gunluk/oyna/';
const MAGAZA = 'https://apps.apple.com/tr/app/id6852010678';

function sayfa({ yol, ust, baslik, cumle }) {
  const aciklama = `${cumle}. Motifa'da her gün üç yeni Türkçe bulmaca.`;
  const tamBaslik = baslik === 'Motifa' ? 'Motifa · Günlük bulmacalar' : `Motifa · ${baslik}`;
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${tamBaslik}</title>
<meta name="description" content="${aciklama}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#4537A4">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Motifa">
<meta property="og:locale" content="tr_TR">
<meta property="og:url" content="${KOK}${yol}">
<meta property="og:title" content="${tamBaslik}">
<meta property="og:description" content="${aciklama}">
<meta property="og:image" content="${KOK}onizleme.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Motifa">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6852010678, app-argument=${KOK}${yol}">
<link rel="icon" href="${ust}ikon.png">
<link rel="stylesheet" href="${ust}oyna.css">
</head>
<body>
<main>
<img src="${ust}ikon.png" alt="" width="96" height="96">
<h1>${baslik}</h1>
<p>${cumle}.</p>
<a class="dugme" href="${MAGAZA}">App Store'da aç</a>
<p class="soluk">Her gün üç yeni Türkçe bulmaca. iPhone için.</p>
</main>
<script>
// Apple cihazında App Store'a sekme başına bir kez yönlendirir; geri dönülünce ya da sayfa yenilenince
// yalnız düğme kalır (uygulama içi tarayıcılarda döngü olmasın). Kayıt tutulamıyorsa hiç yönlendirmez.
(function () {
  if (!/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) return;
  try {
    if (sessionStorage.getItem('motifa-yonlendi')) return;
    sessionStorage.setItem('motifa-yonlendi', '1');
    if (sessionStorage.getItem('motifa-yonlendi') !== '1') return;
  } catch (e) {
    return;
  }
  location.replace('${MAGAZA}');
})();
</script>
</body>
</html>
`;
}

const burasi = new URL('./', import.meta.url);
writeFileSync(
  new URL('index.html', burasi),
  sayfa({ yol: '', ust: '', baslik: 'Motifa', cumle: 'Kelime, sayı ve dünya bulmacaları' }),
);
for (const [id, baslik, cumle] of MODLAR) {
  mkdirSync(new URL(`${id}/`, burasi), { recursive: true });
  writeFileSync(new URL(`${id}/index.html`, burasi), sayfa({ yol: `${id}/`, ust: '../', baslik, cumle }));
}
