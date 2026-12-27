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
