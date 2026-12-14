# Afet Teknolojileri

Afet Teknolojileri Ticaret ve Sanayi Limited Şirketi için Türkçe ve İngilizce kurumsal ürün kataloğu. Astro 7, strict TypeScript, CSS, yerel Fontsource yazı tipleri ve etkileşimler için tarayıcı JavaScript'i kullanır. GitHub Pages üzerinde statik olarak çalışır.

## Kurulum

Node.js 24 LTS veya daha yeni bir sürüm ve npm kullanın. Windows PowerShell betik çalıştırmayı engelliyorsa npm yerine npm.cmd yazabilirsiniz.

```sh
npm ci
npm run dev
```

Terminalde gösterilen yerel adresi açın. Varsayılan port 4321 doluysa Astro başka port seçer.

```sh
npm run check
npm run lint
npm test
npm run build
npm run preview
```

Önizleme çalışırken ikinci terminalde `npx playwright install chromium` ve `npm run e2e` çalıştırın. Port farklıysa PowerShell'de önce örneğin `$env:SITE='http://localhost:4322'` ayarlayın. SITE yalnızca yerel test adresi olmalı. BROWSER değişkeni chromium, edge, firefox veya webkit olabilir. Firefox ve WebKit için ilgili Playwright motorlarını kurun. Edge sistem kurulumunu kullanır. Safari ve Google Chrome ayrıca gerçek cihazda denenmelidir.

`npm run format` kaynakları biçimlendirir. `npm audit` bağımlılıkları tarar. CSS seçici bağımlılığının güvenlik düzeltmesi için package.json içinde css-what 8.1.0 seçildi. Astro ve SVGO güncellemelerinde yeniden kontrol edin.

## İçerik ve dosyalar

- src/pages/[...slug].astro ve src/data/routes.ts iki dilde statik sayfaları oluşturur. src/Layout.astro ortak görünümü, gezinme yolunu, Open Graph, canonical, hreflang ve JSON-LD bilgilerini belirler. src/pages/sitemap.xml.ts aynı yolları kullanır. 404.astro özel hata sayfasıdır.
- src/data/site.ts şirket bilgilerini, markaları, kategori yollarını ve ortak metinleri içerir. Türkçe varsayılandır. İngilizce sayfalar aynı yolun /en/ altındadır. t() çağrılarında ilk değer Türkçe, ikinci değer İngilizcedir. Bileşene özgü etiketler ilgili src/components dosyasında, ürün çevirileri products.ts içindedir.
- src/data/products.ts içinde en yakın item çağrısını örnek alın. Benzersiz slug, ad, görsel numaraları, kısa açıklama, teknik alanlar, katalog sayfası ve varsa ek açıklama girin. Mevcut kaydı yerinde düzenleyin. Sayfa numarası olan kayıtlar AFT Power, sayfasız donanımlar giyilebilir teknolojiler, website alanı dolu kayıtlar yazılım altında listelenir. Başka bir ürün ailesi eklerken item içindeki kategori seçimini de güncelleyin. Slug değişirse eski yol için statik yönlendirme sayfası hazırlayın.
- Görseller public/images altında numara-genişlik.webp düzenindedir. Ürün için 480 ve 960, üretim için ayrıca 1440 piksel kopya kullanıldı. Yeni numaranın en ve boyunu src/data/sizes.json içine yazın ve Photo.astro içindeki genişlik seçimini gözden geçirin. Görsel oranlarını koruyun. Kaynak dosyalar proje kökünde kalır. Katalog public/AFT-Power-2026.pdf özgün PDF kopyasıdır.
- src/components/Home.astro içinde hero.desktop ve hero.mobile alanlarına /images/hero/ ile başlayan yerel görsel yollarını girin. Mobil eşik 768 pikseldir. Mobil görsel belirtilmezse masaüstü görseli kullanılır. src/styles/tokens.css içinde --position, --align ve --hero-bg değerlerini düzenleyin. Metin kontrastını ve mobil kırpmayı yeniden kontrol edin.
- src/data/site.ts içindeki brands listesine ad, doğrulanmış URL, logo dosya adı ve boyutlar ekleyin. Özgün logo dosyaları public/images/brands altındadır. wordmark yazı içeren logoları, lightMark beyaz zeminde ince gölge gereken açık renkli amblemleri, software yazılım markalarını belirtir.
- src/styles/tokens.css rehberdeki kırmızı #AE1800 (174,24,0), antrasit #2C2A28 (44,42,40), gece #090A0C (9,10,12), kâğıt #FCFCFC (252,252,252) ve duman #F3F2F2 (243,242,242) değerlerini içerir. Başlıklar Bebas Neue 400, gövde Montserrat 500, vurgular 600. Rehberde CMYK, sayısal logo güvenlik alanı ve web punto ölçeği verilmedi. Ölçüler duyarlı CSS ile seçildi. Marka rehberindeki kesikli yazı kullanım yasağı nedeniyle logo.png içindeki amblem oranı korunarak ayrıldı. Yanındaki kurum adı HTML metnidir.

## GitHub Pages

1. GitHub depo ayarlarında Settings → Pages → Build and deployment → Source altında GitHub Actions seçin.
2. main dalına gönderim yapın veya Actions → GitHub Pages → Run workflow ile main dalını çalıştırın. İlk gönderim Pages etkinleştirilmeden yapıldıysa etkinleştirdikten sonra iş akışını yeniden başlatın.
3. .github/workflows/pages.yml temiz kurulum, tip kontrolü, lint, birim testleri, derleme ve Chromium testleri yapar. Yalnızca main dalı ve başarılı kontroller sonrasında dist içeriği yayımlanır. Pull request işlemleri dağıtım yapmaz.
4. actions/configure-pages çıktısındaki gerçek adres PAGES_URL olarak kullanılır. Depo alt yolu, özel alan adı, sitemap, dil alternatifleri ve PDF bağlantısı bu ayardan türetilir. Yerelde PAGES_URL olmadan oluşturulan sayfalarda noindex bulunur. Özel alan adınızı doğrulayıp GitHub Pages ayarlarında tanımladıktan sonra HTTPS seçeneğini etkinleştirin ve iş akışını tekrar çalıştırın.
5. GitHub Pages kullanım sınırlarını https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits üzerinden inceleyin. Alan adı ve DNS değişiklikleri bu depoda otomatik yapılmaz.

PowerShell ile depo alt yolunu sınamak için

```powershell
$env:PAGES_URL='https://example.github.io/afet-teknolojileri'
npm.cmd run build
node tests/preview.mjs
Remove-Item Env:PAGES_URL
```

## Teklif talebi

GitHub Pages sunucu işlevi çalıştırmaz. Ürün seçimi formda korunur. Teklif taslağı yalnızca ziyaretçinin tarayıcısında oluşturulur. Metin kopyalanabilir veya mailto bağlantısı aracılığıyla e-posta uygulamasında açılabilir. Son gönderimi ziyaretçi yapar. Uzun mesajlarda e-posta uygulamasının URL sınırına takılınırsa taslak metni elle kopyalanabilir. İstemciye SMTP bilgisi veya gizli anahtar eklemeyin.

## İçerik ve test kapsamı

Kaynak görseller ve kurum içi dokümanlar depo dışında tutulur. public klasöründeki optimize görseller ve AFT-Power-2026.pdf yayımlanan dosyalardır. Gizli bilgileri, ham belgeleri veya kişisel dosyaları bu klasöre koymayın.

- AFT Power 2026 sayfa 3–14 arasındaki 12 ürünün teknik tabloları metrik değerlerle girildi. Açıklamalar web için kısaltıldı. Sayfa 4'teki 335 mm / 13.8 inch ve 35 kg / 72.7 lbs değerleri birbirine karşılık gelmiyor. Sayfa 13 ve 14'te açıklamada geçen Grid Core ve Grid Pulse Gen2 adları yerine katalog başlıkları esas alındı. PRO V2 konnektörleri teknik tablodan alındı. Katalog değişmeden sunulur. Üretici teyidi önerilir.
- EXOPULSE ve Irgat için yalnızca dosya adları ve görseller var. Irgat'ın kategori ataması görsellerdeki giyilebilir düzeneğe dayanır. Model, sınıflandırma ve teknik föyler teyit edilmeli. Gerçek yazılım ekranları sağlanmadı. Yazılım panelinde sade kod simgesi kullanıldı.
- Yazılım bilgileri [Karbon Zeka](https://karbonzeka.com/), [Teşvikçin](https://tesvikcin.com/) ve [Mavi Hasat](https://mavihasat.com/) sayfalarından özetlendi. [Mavi Hasat kurum bilgisi](https://mavihasat.com/aydinlatma-metni) adres eşleşmesi için kontrol edildi.
- Logolar markaların kendi web sitelerinin üst menülerinden alındı. [Müşavir Panel](https://musavirpanel.com/) ve [Mavi Hasat](https://mavihasat.com/) için özgün SVG şekilleri ve renkleri, [Karbon Zeka](https://karbonzeka.com/), [Teşvikçin](https://tesvikcin.com/), [Dijital Konut](https://dijitalkonut.com/), [EXOPULSE](https://exopulse.stnm.com.tr/favicon.png) (resmî site amblemi) ve [Voltekno](https://www.voltekno.com/) için WebP kopyaları kullanılır.
- Yeni kurum yazı logosu, ayrı amblem dosyaları, hero ve hukuki metinler eksik. Kurumsal iletişimde talimattaki kısa adres kullanıldı.
- Tarayıcı testi ana sayfayı 320, 375, 390, 430, 768, 1024, 1280, 1440, 1920 ve 2560 px genişliklerde taşma açısından denetler. Tüm içerik sayfalarında 320 px genişlik, HTTP yanıtı, H1, dil alternatifleri, dahili yollar ve görsel dosyaları kontrol edilir. Otomatik testler WCAG uygunluk sertifikası veya gerçek kullanıcı performansı ölçümü değildir.
