# Pratika Sandbox (kurulabilir web uygulaması)

Bu klasör, Pratika teknik deneyinin telefona kurulabilen sürümüdür (Sandbox v0.8.3). Bir DecisionFit Analytics ürün deneyidir; güvenli ticari ürün (Pratika Academy) değildir.

## Ne içerir

- `index.html`: uygulamanın kendisi (tek dosya).
- `manifest.webmanifest`: uygulama adı, simgesi ve tam ekran açılma ayarı.
- `sw.js`: yalnızca uygulamanın kendi dosyalarını önbelleğe alan service worker; arayüz çevrimdışı açılabilir.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: uygulama simgeleri.

## Gözlem formları

Mentor görünümündeki "Gözlem formları" ekranı adayın koçluk durumu seçilerek açılır. Eğitimdeki (stajdaki) ya da kimlik sahibi aday için ICF yetkinlik işaretlerine dayanan sade bir gözlem formu ve gözlemler boyunca ilerlemeyi gösteren bir gelişim tablosu sunar. ICF kimliğine hazırlanan aday için Mentor Koç Uzmanlığı (MCS) sahibi mentorun dolduracağı Oturum Gözlem Formlarını ve Birikimli Yetkinlik Değerlendirme Formunu (PCC ya da ACC) hazırlar; %67 eşiğini, 12 haftalık süreyi, etik niteleyicileri ve saat koşullarını denetler. Durum değiştiğinde gözlemler korunur. Formlar aday görünümünde yer almaz ve yazdırılabilir ya da PDF olarak kaydedilebilir. İşaret ifadeleri resmî metnin Türkçe özetidir; ICF'ye gönderilecek belge, içeriği aktarılmış ve imzalanmış resmî ICF formudur. Her gözlem kendi değerlendirme çerçevesini (ACC ya da PCC) taşır; sayısal eşik, tamamlanmış değerlendirme ve başvuruya hazırlık ayrı gösterilir; olumlu yeterlik sonucu en az üç tamamlanmış gözlem ve mentorun açık kararıyla verilir; imzadan sonra değişen içerik, aday ya da mentor bilgisi yeniden onay ister. Telefonda gözlem kısmı (işaretler, kanıt, geri bildirim) tam kalır; resmî belge alanları ve yazdırma geri planda durur, istenirse açılır ve bilgisayarda tamamlanır. Form verileri yalnızca bu cihazın yerel depolamasında tutulur ve "Yedeği indir" ile alınan yedeğe girer; yedek yüklenirken doğrulanır.

## Veri

Sayfada hiçbir kayıt ya da kişisel veri yoktur. Görüşme kaydı kullanıcının cihazından seçilir ve sunucuya gönderilmez. Uygulama kapanıp açıldığında kaldığı yerden devam edebilmek için kaydın bir kopyası, kayıt silinene ya da deney sıfırlanana kadar yalnızca o cihazın tarayıcı depolamasında (IndexedDB) tutulur; silmenin başarılı olup olmadığı kullanıcıya gösterilir. Notlar, kararlar ve işaretler tarayıcının yerel depolamasında, sesli notlar IndexedDB'de, yalnızca o cihazda kalır. Service worker görüşme kayıtlarını ve sesli notları önbelleğe almaz.

Yazılı notlar ve gözlem formları "Yedeği indir" ve "Yedeği yükle" ile başka bir cihaza taşınabilir; sesli notlar ve kayıt dosyaları yedeğe girmez.

Yalnızca kurgusal (sentetik) görüşme kayıtlarıyla kullanılmalıdır.

## Güncelleme

Uygulama dosyaları cihazdaki önbellekten açılır; sayfa ve yardımcı dosyalar her zaman aynı sürümden gelir. Yeni sürüm yayımlandığında arka planda indirilir ve üstte "yeni sürüm hazır" çubuğu çıkar. Yenileme kullanıcı onayıyla ve yalnızca süren bir ses kaydı, açık not ya da cihaza yazma işlemi yokken yapılır.

## Kurulum (telefonda)

- Android (Chrome ya da Samsung Internet): adresi açın; üstteki "Uygulamayı yükle" düğmesine ya da tarayıcı menüsündeki "Uygulamayı yükle / Ana ekrana ekle" seçeneğine basın.
- iPhone (Safari): Paylaş düğmesi → "Ana Ekrana Ekle".
