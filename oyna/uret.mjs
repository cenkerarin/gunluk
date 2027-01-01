// oyna/index.html ve oyna/<mod>/index.html sayfalarını üretir: node oyna/uret.mjs
// Kimlik, ad ve açıklama uygulamadaki src/config.ts MODLAR listesiyle aynı olmalı (gizli modlar hariç).
// Davet sayfaları (vs, arkadas) uygulamadaki src/yaris/istemci/davet.ts adresleriyle aynı olmalı.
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
const DAVETLER = [
  {
    id: 'vs',
    ad: 'Düello daveti',
    baslik: "Arkadaşın seni Motifa'da düelloya çağırıyor",
    cumle: 'Aynı bulmacayı aynı anda çözersiniz. Az denemede çözen kazanır',
    sure: '30 dakika',
  },
  {
    id: 'arkadas',
    ad: 'Arkadaş daveti',
    baslik: "Arkadaşın seni Motifa'ya çağırıyor",
    cumle: 'Haftalık sıralamada yan yana yarışın, birbirinizi düelloya çağırın',
    sure: '7 gün',
  },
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

/** Davet bağlantısı, uygulaması olmayan telefonda. Mağazaya kendiliğinden geçmez: davetin ne olduğu okunsun. */
function davetSayfasi({ id, ad, baslik, cumle, sure }) {
  // og:url yok: sohbet uygulaması onu asıl adres sayarsa bağlantıdaki kod düşerdi.
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Motifa · ${ad}</title>
<meta name="description" content="${cumle}.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#4537A4">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Motifa">
<meta property="og:locale" content="tr_TR">
<meta property="og:title" content="${baslik}">
<meta property="og:description" content="${cumle}.">
<meta property="og:image" content="${KOK}onizleme.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Motifa">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6852010678, app-argument=${KOK}${id}/">
<script>
// Adresteki kod güvenilmez girdidir: uygulamadaki desene (davet.ts) uyuyorsa yalnız Safari şeridinin adresine
// eklenir, sayfada hiç gösterilmez. Uymuyorsa bağlantının eksik olduğu yazılır.
(function () {
  var k = /^\\?(?:[^#]*&)?k=([A-Za-z0-9_-]{4,40})(?:&|$)/.exec(location.search);
  if (k) document.querySelector('meta[name="apple-itunes-app"]').content += '?k=' + k[1];
  else document.documentElement.className = 'kodsuz';
})();
</script>
<link rel="icon" href="../ikon.png">
<link rel="stylesheet" href="../oyna.css">
</head>
<body>
<main class="davet">
<img src="../ikon.png" alt="" width="96" height="96">
<h1>${baslik}</h1>
<p>${cumle}.</p>
<p class="eksik">Bu bağlantı eksik görünüyor. Arkadaşından yeni bir davet iste.</p>
<a class="dugme" href="${MAGAZA}">Uygulamayı indir</a>
<p class="adim"><strong>Yükledin mi? Bağlantıya yeniden dokun.</strong><br>Arkadaşının mesajındaki bağlantı seni davete götürür.</p>
<p class="soluk">Davet ${sure} geçerli. Motifa iPhone için.</p>
</main>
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
for (const d of DAVETLER) {
  mkdirSync(new URL(`${d.id}/`, burasi), { recursive: true });
  writeFileSync(new URL(`${d.id}/index.html`, burasi), davetSayfasi(d));
}
