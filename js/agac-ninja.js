// Sekiz ninja karakterinin yetenek ağaçları. agac.js'ten SONRA, game.js'ten ÖNCE yüklenir. Biçim agac.js'teki T ile aynı.
// Seçim kuralları: kritiği yalnız ana vuruşu kritik olabilenler alır (Mühür'ün üçgeni olamaz); saldırı hızı Fırdöndü'ye verilmez (yıldız dönmeden yenisi çıkmaz);
// 'g' (etki +%4) yalnız kesirli değeri olan yeteneklere verilir, adet sayanlara (suret, darbe, sarkıt, yumruk) verilmez.
Object.assign(AGAC.T, {
  muhur: { def: 1, k: [
    ['Patlama', ['hasar', 'kalabalik', 'boss', 'tamcan'], ['genis', 'g'], ['Dört Köşe', 'usta', 'dort']],
    ['Siper', ['can', 'zirh', 'yen', 'kes'], ['muska', 'b'], ['Yedek Muska', 'kalkan']],
    ['Yol', ['hareket', 'hiz', 'cdr', 'topla'], ['kapi', 'g'], ['Islak Fırça', 'basla', 'murekkep']]] },
  nefes: { def: 1, k: [
    ['Köz', ['hasar', 'saldiri', 'boss', 'kalabalik'], ['derin', 'g'], ['Üç Ağız', 'usta', 'top']],
    ['Kül', ['can', 'zirh', 'kes', 'yen'], ['kul', 'g'], ['Közden Post', 'nefes']],
    ['Ejder', ['menzil', 'krit', 'cdr', 'hiz'], ['ejder', 'g'], ['Uykusuz Ejder', 'hizli', 'ejder']]] },
  suret: { def: 1, k: [
    ['Maske', ['hasar', 'saldiri', 'krit', 'kritH'], ['maske', 'g'], ['Taze Yüz', 'usta', 'maske']],
    ['Duman', ['can', 'zirh', 'hiz', 'kes'], ['duman', 'g'], ['Geride Kalan', 'diri']],
    ['Hatıra', ['hareket', 'kalabalik', 'cdr', 'boss'], ['yer', 'b'], ['İki Kişilik', 'basla', 'cogal']]] },
  firdondu: { def: 1, k: [
    ['Çelik', ['hasar', 'krit', 'kritH', 'boss'], ['celik', 'g'], ['Kör Nokta', 'kesinKrit']],
    ['Esinti', ['can', 'zirh', 'hareket', 'hiz'], ['adim', 'g'], ['Rüzgâr Siperi', 'kalkan']],
    ['Atış', ['uzak', 'menzil', 'cdr', 'topla'], ['ruzgar', 'g'], ['Çift Yıldız', 'basla', 'ikiz']]] },
  tomar: { def: 1, k: [
    ['Balık', ['hasar', 'kalabalik', 'krit', 'boss'], ['kabar', 'g'], ['Aç Balık', 'usta', 'kabar']],
    ['Pul', ['can', 'zirh', 'yen', 'dalgacan'], ['pul', 'g'], ['Derin Dalış', 'nefes']],
    ['Mürekkep', ['cdr', 'uzak', 'hiz', 'topla'], ['kuyruk', 'g'], ['Açık Tomar', 'hizli', 'ikinci']]] },
  pervane: { def: 1, k: [
    ['Toz', ['hasar', 'saldiri', 'kalabalik', 'menzil'], ['zehir', 'g'], ['Ağır Kapak', 'usta', 'uyku']],
    ['İpek', ['can', 'zirh', 'yen', 'dalgacan'], ['koza', 'g'], ['İpek Zırh', 'kalkan']],
    ['Gece', ['cdr', 'tamcan', 'hiz', 'boss'], ['uyanis', 'g'], ['İlk Rüya', 'basla', 'bulas']]] },
  sekizkol: { def: 1, k: [
    ['Yumruk', ['hasar', 'saldiri', 'krit', 'boss'], ['avuc', 'g'], ['Sekizinci Vuruş', 'kesinKrit']],
    ['Beden', ['can', 'zirh', 'kes', 'diken'], ['siper', 'g'], ['Yere Düşmeyen', 'diri']],
    ['Ruh', ['kalabalik', 'cdr', 'hiz', 'yarali'], ['dev', 'g'], ['Erken Açılış', 'usta', 'yon']]] },
  kiragi: { def: 1, k: [
    ['Buz', ['hasar', 'hareket', 'kalabalik', 'boss'], ['carpis', 'g'], ['İlk Don', 'basla', 'kis']],
    ['Örtü', ['can', 'zirh', 'hiz', 'yen'], ['ortu', 'g'], ['Kış Uykusu', 'nefes']],
    ['Fırtına', ['cdr', 'saldiri', 'krit', 'topla'], ['tipi', 'g'], ['Buzul Çağı', 'hizli', 'sarkit']]] },
});
