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
