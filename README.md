# Almanca Hattı

Türkçe konuşanlar için A1'den B2'ye reklamsız Almanca öğrenme uygulaması. Aynı kod hem Android uygulaması (APK) hem de bilgisayarda açılan web sitesi olarak çalışır. İlerleme Supabase ile cihazlar arasında senkronlanır.

## İçerik
- Duolingo Almanca kursunun bölüm yapısı ve ünite sırası (8 bölüm, 1030 ünite); cümleler ve notlar tamamen özgün
- Tamamı hazır: Giriş, A1, A2, B1 ve B2 bölümlerinin 1030 ünitesi (~13.000 ifade)
- Ünite başına 6 ders + ünite sonu; günlük görevler, rozetler, kelime kartları, günlük hatırlatma bildirimi
- Dersler: anlam seçme, cümle kurma, dinleme, yazma, konuşma, eşleştirme
- Pratik: hata tekrarı, aralıklı tekrar, zayıf kelimeler, dinleme, konuşma, efsane test
- Her şey ücretsiz; isteğe bağlı olarak kendi Anthropic API anahtarınla AI sohbet, cevap açıklama ve hikaye

## Kurulum (bir kez)
1. **Supabase:** supabase.com'da proje aç. SQL Editor'da `supabase/schema.sql` dosyasını çalıştır. Authentication > Providers > Email altında "Confirm email" seçeneğini kapat (kişisel kullanım için en kolayı). Project Settings > API'deki Project URL ve anon key'i `www/config.js` içine yaz.
2. **GitHub Pages:** Repo > Settings > Pages > Source: **GitHub Actions**.
3. `main` dalına her gönderimde GitHub Actions APK'yı derler ve web sitesini yayınlar.

## APK'yı kurmak
Repo'nun **Releases** sayfasındaki `latest` sürümünden `AlmancaHatti.apk` dosyasını telefona indir ve aç. Android "bilinmeyen kaynaklardan yükleme" izni ister, bir kez ver. Yeni sürümler aynı imzayla derlendiği için üstüne kurulur.

## Klasörler
- `www/` uygulamanın kendisi (HTML, CSS, JS, fontlar, ikonlar)
- `content/` ders içerikleri (seviye başına bir dosya); `www/content.js` bunlardan birleştirilir
- `android/` Capacitor Android projesi
- `.github/workflows/build.yml` APK ve web sitesi derlemesi
- `supabase/schema.sql` veritabanı tablosu ve erişim kuralları

## Not
`android/app/debug.keystore` güncellemelerin aynı imzayla kurulabilmesi için repoda tutulur. Uygulamayı yalnızca bu repodaki Releases sayfasından indir.

## Konuşma koçu

Pratik sekmesinde her gün değişen bir günlük senaryo var (kafe, fırın, gar, doktor, iş görüşmesi… toplam 14). Karşındaki kişiye sesli ya da yazılı cevap veriyorsun. Cevabında eksik bir şey varsa uygulama bunu Türkçe söylüyor, yardım düğmesi önce anahtar kelimeleri, sonra örnek cümleyi gösteriyor. Ücretsizdir, yapay zekâ anahtarı gerekmez. Senaryolar `www/coach-data.js` dosyasında.
