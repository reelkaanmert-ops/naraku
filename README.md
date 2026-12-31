# Naraku

Tarayıcıda oynanan, 8 bit görünümlü bir dalga hayatta kalma oyunu. Telefonda dikey, bilgisayarda klavyeyle oynanır.

- **Telefon:** Ekranın alt kısmına dokunup sürükleyerek yürü. Saldırı kendiliğinden olur.
- **Bilgisayar:** WASD ya da ok tuşlarıyla yürü, 1-4 ile kart seç, Esc ile duraklat.
- **Kayıt:** İlerleme yalnız cihazında, tarayıcıda durur. Başka cihaza Ayarlar'daki "Kaydı kopyala" ve "Kaydı yükle" ile taşınır.

Kurulum gerekmez: dosyalar bir web sunucusundan açılır, `index.html` yeterlidir.

## İkonlar

Bazı ikonlar [game-icons.net](https://game-icons.net) kaynaklıdır, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) lisansıyla ve değiştirilerek kullanıldı. Çizerler: Lorc, Delapouite, Skoll, sbed, DarkZaitzev, Carl Olsen, Willdabeast, Quoting, Zeromancer, PriorBlue, Cathelineau, Caro Asercion, Faithtoken.

Oyunun kodu ve diğer çizimleri için kullanım izni verilmemiştir; bütün hakları saklıdır.

## Oyuncu hesapları

Misafir girişi eski tarayıcı kaydını kullanır. E-posta ile giriş yapan her oyuncunun ilerlemesi ve yarım savaşı aynı tarayıcıda ayrı tutulur. Cihazlar arasında otomatik eşitleme yoktur. Misafir ilerlemesini aktarmak için Ayarlar'dan kaydı kopyalayın, hesaba giriş yapıp Kaydı yükle'yi seçin. Bu işlem hedefteki kaydın yerini alır.

Şifre doğrulamasını Supabase Auth yapar. Oturum sadece sayfa açıkken tutulur. Ayarlar üzerinden çıkış yapılabilir. Tarayıcıdaki oyun verilerine aynı cihazı kullanan kişiler erişebilir.

### Kurulum

- Supabase Auth üzerinde e-posta ve şifre girişini açın. Geliştirme sırasında doğrudan giriş için Sign In / Providers altında Confirm email kapalı kalır. E-posta sahipliği doğrulanmaz. Site URL ve izin verilen yönlendirme adreslerine `https://reelkaanmert-ops.github.io/naraku/` ekleyin.
- İleride adres doğrulamasını etkinleştirmeden önce proje dışındaki adreslere gönderim için özel SMTP yapılandırın.
- `js/hesap-ayar.js` dosyasında yalnızca proje URL'sini ve yayımlanabilir `sb_publishable_` anahtarını kullanın. Ayar yoksa sadece misafir girişi sunulur.

## Naraku v2.0 — Yeni Çağ

- 29 normal kahraman + yerel GM laboratuvarına özel Tek Yumruk. 7 karakter kartı (her biri 5 seviye), otomatik imza ulti, üç birleşim ve 18 düğümlü ağaç.
- Beş harita: Karanlık Zindan, Güneş Çölü, Buzul Uçurumu, Kül Volkanı, Lanetli Orman. Harita başına 5 düşman, 3 elit varyasyonu, 3 boss kimliği ve haritaya özel telegraphed alan saldırıları. Bossların ana AI'sı üç mevcut arketipten gelir.
- Savaş, kesintisiz Kabus, mevcut sonsuz savaş, olaylar, petler ve eşya sistemi korunur. Ortak modu önceki sürümde olduğu gibi geliştirme aşamasındadır.
- Eski kayıtlar silinmez; benzer eski karakterlerin seviye/kartları yeni kimliklerine bir defa aktarılır. Eski karakterler aktif kadrodan çıkar; eski yarım savaş yeni kadroyla uyumlu değilse yerelde arşivlenir.
- Piksel figür ve zemin önbellekleri, tek desen dolgusu, görünürlük dışı boss çizimini atlama ve sınırlı efekt/çağrı listeleri. FPS ayarı korunur.
- GM modu istemci taraflı test modudur; sunucu yetkilendirmesi değildir. Gerçek çevrimiçi yönetici erişimi için sunucuda rol doğrulaması gerekir.
- Yeni tasarımlar özgün ve tema odaklıdır. Yetenekler ortak savaş arketiplerini paylaşır; bütün kart/ulti dengesi uzun maçlarda ayrıca ayarlanmalıdır.

### Test

Bir terminalde `python -m http.server 8765` çalıştırın. Playwright ve Chromium kuruluysa başka terminalde `python tests/smoke_v2.py` çalıştırın (`CHROMIUM_PATH` isteğe bağlı). Test, yalnızca test tarayıcısında savaş fonksiyonlarını açar; dağıtılan oyunda bu test kancaları yoktur. 30 × 5 × 2 kısa karşılaşma, kartlar, GM görünürlüğü ve birleşim akışı doğrulanır. Cihaz FPS'si, 15 dalganın tamamı ve gerçek e-posta hesabı eşitlemesi ayrıca test edilmelidir.

## Naraku v2.1 — Akım: Kapasitör

Akım artık ortak v2 kahraman savaş şablonunu kullanmaz. Normal isabet 12 yük (karakter seviyesi 15'te 15), yakında hedef varken hareket 4 yük/sn sağlar. Seviye 5'te 30 yükle başlar. 100 yükte otomatik deşarj, en az 4 saniye arayla. Savaş HUD'ında yük çubuğu görünür.

- **Zincir Reaksiyonu** (İyon İşareti + Zincir Arkı): ek normal sıçramalar, 12 hedefli deşarj, işaretler ve artçı etkileşimi.
- **Yıldırım Hükümdarı** (Gök Mızrağı + Fırtına Çekirdeği): beş ardışık hedef alanı, paratoner etkileşimi ve isabetli yıldırımlarla yük.
- **Saf Enerji** (Plazma İzi + Kinetik Bobin): dört saniye enerji bedeni, hareket ve temas hasarı, %30 hız ve %25 hasar azaltma.
- 12 karakter kartı; üç farklı ağaç mührü; yeni özgün portre, 6 yürüyüş ve 4 saldırı karesi, enerji varyantları ve 15 ayrı yetenek/birleşim ikonu. Çizimler önbellekli, efekt ve alan sayıları sınırlı.
- Önceki Akım gelişimi ve savaş kartı kimlikleri korunur; eski kartlar aynı kimlikli yeni mekaniklere dönüşür. Yarım savaşta yük ve deşarj beklemesi kaydedilir; kısa süreli efektler yeniden yüklenmez.
- Test: `python tests/akim_v21.py` (aynı yerel sunucu + Playwright). Dört deşarj biçimi × beş harita × iki mod, yük, kalkan, kaydetme ve yeniden başlatma. Gerçek telefon FPS'si ve uzun maç dengesi ayrı doğrulanmalıdır.

## Naraku v2.1.1 — Akım görsel revizyonu

- Onaylanan 16-bit karakter çizimi: `assets/akim/portrait.png` (68×88) ve `assets/akim/frames.png` (3×3, 64 piksel hücreler).
- Dokuz farklı poz (bekleme, 4 yürüyüş, hazırlık, saldırı, toparlanma, elektrik formu). Ayak hizası sabit; enerji formunda hareket ve saldırı çizimleri de elektrik konturu alır. Ana yıldırım eldivenden çıkar.
- Bu dosyalardan kayıpsız palet/RLE biçiminde oluşturulan `js/akim-art.js` başlangıçta bir kez çözülür; savaş sırasında hazır tuvallere çizilir. Oynanış, yük ve birleşim değerleri aynıdır.
- Görselleri yeniden paketlemek için: `node tools/pack-akim-art.js` (ImageMagick 7 gerekir).

## Naraku v2.1.2 — Akım savaş ölçeği

- Sadece savaş çizimi 64×64 yerine 56×50 piksel tuvale önbelleklenir (yaklaşık %22 daha kısa, %12,5 daha dar). Ayak ve eldiven efektleri yeni ölçeğe sabitlenir. Menü portresi ve tüm oynanış değerleri aynı kalır.

## Naraku v2.2.0 — Kadro görsel revizyonu

- Akım'ın onaylanan kompakt savaş ölçeği (56×50 tuval) bütün kadroya uygulanır. Akım'ın önceki dokuz pozu korunur; diğer 29 kahramanın her birinde ayrı bekleme, adım ve saldırı çizimleri bulunur. Adım döngüsü, mevcut çizimleri bir piksellik salınımla birleştirir.
- 80×96 portreler ve tema bazlı yetenek simgeleri, HUD, menü ve savaşta kullanılır. Görseller yalnızca başlangıçta çözülüp hazır tuvallere alınır; her savaş karesinde yeniden oluşturulmaz.
- Kaynak atlaslar `assets/kadro/`, paketleyici `tools/pack-roster-art.js`. Oyun dengesi, birleşim tarifleri, karakter kimlikleri ve kayıtlar değişmez.
- `tests/smoke_v2.py` artık 29 yeni görselin boyutunu, farklı pozlarını ve benzersiz portrelerini de doğrular. Gerçek cihaz FPS'si ayrıca ölçülmelidir.

## Naraku v2.2.1 — Piksel savaş stili

- Savaş sprite'ları gerçek 22×24 pikselde, 15 renge kadar ortak karakter paleti ve keskin 2× büyütmeyle 44×48 tuvale önbelleklenir. 2×2 bloklar hiçbir zaman interpolasyonla çizilmez. Akım'ın dokuz pozu ve enerji formu korunur.
- Diğer 29 kahramanın yürüyüşünde tek sabit gövde/baş, iki dönüşümlü ayak/etek pozu ve nötr geçiş kullanılır. Saldırı, ayrı kaynak pozundan hizalanır ve kısa toparlanma pozu ile biter.
- Ayrı menü portreleri (40×48, Akım 34×44) ve 32 renge kadar paletle daha detaylı kalır; kaynak resimler aynen saklanır.
- Savaş dengesi, karakter kimlikleri ve kayıtlar değişmez. Yeni piksel ızgarası ve yürüyüş tutarlılığı testleri smoke testine eklenmiştir. Cihaz FPS'leri ayrıca ölçülmelidir.

## Naraku v2.3.0 — Geniş görüş ve tam ekran

- Kamera yürürken 1.0'dan 0.76'ya yumuşakça geçer (her eksende yaklaşık %32 daha fazla dünya alanı), durunca yavaşça yaklaşır. P8 sprite'ları ekran pikseline sabitlenir; kahramanın 44×48 çizimi değişmez. Masaüstünde kamera en az 900 dünya birimi düşey görüş sunar. Düşman doğma/uzaklaştırma sınırları görünen alanı takip eder.
- Kırmızı köşe işareti ana saldırıyla aynı hedef seçiciyi kullanır; menzil dışındaki hedef veya ölü düşman işaretlenmez. Ek alan saldırıları/sürü saldırıları ayrı hedefleri etkileyebilir.
- 25 biyom düşmanı, elitler ve 15 boss kimliği, yüksek kontrastlı 16×16 temel piksel silüetlerden önbelleklenir: normal 32×32, elit 48×48, boss 64×64.
- Geniş ekranlarda sol gezinme, yatay ana ekran, geniş karakter ızgarası. Savaşta tuval ekranı doldurur. Tam ekran düğmesi veya F tuşu; tarayıcı API'si yoksa kullanılabilir alanı dolduran görünüm kullanılır. iPhone Safari'de tarayıcı çubuğunu web sayfası zorla gizleyemez.
- `tests/view_v23.py` mobil ve masaüstü görünümü, kamera mesafesi, çizim boyutu, hedef seçimi, piksel düşmanlar ve tam ekran geçişini kontrol eder. Gerçek cihaz ve tarayıcı hareketleri ayrıca denenmelidir.

## Naraku v2.3.1 — Uzak kamera
- Masaüstünde en az 1400 dünya birimi dikey görüş (önceki taban 900); hareketle yaklaşık 1842. Karakter ve düşman savaş sprite'ları yarım ölçekli, en yakın komşu yöntemiyle önbelleklenir. Menü portreleri ve mobil ölçek aynı.
- Düşman geliş mesafesi sınırlandırılır; uzaklaşan düşmanlar yalnız görünüm dışındayken yeniden konumlanır. Hedef çerçevesi sprite boyuna uyar.
- Efekt tamponu yalnız çizilen dikdörtgeni dönüştürür; ekran dışı sprite ve hasar yazıları atlanır. Savaş değerleri ve kayıtlar değiştirilmez.
- Gerçek donanım FPS ölçümü ayrıca gereklidir.

## Naraku v2.3.2 — Yetenek çizimleri
- 215 karakter yeteneği ve 90 birleşim için piksel kart görselleri. Konu seçimi her yetenek adına göre elle eşlenmiştir; birleşimler iki malzemenin çizimlerini bir araya getirir.
- Masaüstü level-up kartlarında daha büyük görsel alanı; mobil düzen korunur. Mekanik ve kart değerleri değişmez.
- `tests/skill_art_v232.py`: 305 benzersiz görsel, 48×48 ve 16×16 boyutları, birleşim eşlemeleri ve seviye seçimi.
