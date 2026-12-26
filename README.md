# Pratika Sandbox (kurulabilir web uygulaması)

Bu klasör, Pratika teknik deneyinin telefona kurulabilen sürümüdür (Sandbox v0.22.2). Bir DecisionFit Analytics ürün deneyidir; güvenli ticari ürün (Pratika Academy) değildir.

## v0.22.2
Dış incelemeden gelen düzeltmeler. Staj verisi artık yedek dosyasına girer ve geri yüklemede bu cihazdakilerle id'ye göre birleşir (önceki README bunu yanlış belirtiyordu). Genel sıfırlama staj kayıtlarını ve takma ad eşleşme listesini de siler. Staj kartındaki koçi adları "Adlar gizli" kapsamına alındı; ekranda kodlu dosya adı görünür, kopyalanan ad gerçek adlıdır. Sayaç ikiye ayrıldı: girilen görüşme ve koşulları sağlayan görüşme (süre, anlaşma, izinler, kayıt temiz başladı, koçi başına en fazla 3); eksiklerin nedeni görüşme bazında listelenir. Staj kuralları (toplam, koçi başına sınır, süre aralığı, mentor eşiği, bitiş tarihi) PACK.rules içine taşındı. Koşulları sağlamak akademinin nihai onayı anlamına gelmez. Takma adlandırma anonimleştirme değildir.

## v0.22.1
Staj ve koç öz değerlendirme kartı (Gelişim izi sayfasında, aday görünümünde). Staj sayacı (10 görüşme, aynı koçiyle en fazla 3, 30 ile 60 dk süre uyarısı, 8. görüşmeden sonra mentor koçluğu hatırlatması, 31.05.2027 geri sayımı), teslim dosya adı üreticisi (G.n_Koç_Koçi_Tarih, her zaman gerçek adlarla), yazılı anlaşma ve izin listesi, kayıt temiz başladı kutusu ve 6 maddelik genel koçluk öz değerlendirmesi. İçerik, çekirdekten ayrı bir paket nesnesindedir (PACK) ve herhangi bir akademiye ya da yönteme ait değildir. Sorular taslaktır. Form'a otomatik gönderim yoktur, metin kopyalanır. Veri yalnızca bu cihazdadır ve yedek dosyasına girmez.

## v0.21.0

Takma adlandırma: üst çubuktaki "Adlar görünür / Adlar gizli" anahtarı. Açıkken ekranda koçi "Koçi A", koç adayı "Aday 1" gibi sabit kodlarla görünür. Notlarda ve transkriptte geçen kayıtlı adlar da maskelenir (tam ad ve ad parçaları, çekim eki apostrofla ayrılmışsa). Ad kutuları kodu gösterir ve salt okunur olur. Word, PDF (yazdır), ICF formu ve özet kopyası kimliksiz çıkar, dosya adı da kodlanır. Gerçek adlar durumda değişmeden durur. Yedek ve cihazlar arası aktarım dosyası adlı kalır (geri yüklemede ad kaybolmasın). Kod-ad eşleşmesi yalnızca adlar görünürken "Ölçüm ve yedek" sayfasındaki "Takma ad kodları" bölümünde listelenir. Bu anonimleştirme değil takma adlandırmadır: ses kaydı, kayıtlı olmayan adlar ve çekim ekiyle bitişik yazılmış adlar maskelenmeyebilir. Yeni test: t41.

## v0.20.2

Sadeleştirme: arşiv şeridinden "notlarınız saklanıyor", konuşma yüzdesinin altındaki açıklama (artık yüzdenin üzerinde ipucu), aday ana sayfasının alt başlığı ve hazırlık kartındaki iki dipnot kaldırıldı. Gelişim izindeki eğilim çizgisi grafiği kaldırıldı; görüşme kutuları ve yetkinlik tablosu aynı bilgiyi sayılarla verir.

## v0.20.1

Arşiv bilgisi, kayıt sayısından bağımsız tek ince şerit oldu ("Arşivde N kayıt", tek kayıtta "Kaydı geri getir" şeritte, "Kayıtları gör" ile açılan panelde dosya adları, Sil ve arşiv sayfası bağlantısı). Oynatıcı kartının dikey boşlukları azaltıldı; mentor notları ilk ekranda daha yukarıda başlıyor.

## v0.20.0

Görüşme çalışma ekranı sadeleştirildi: arşiv bilgisi tek satırlık ince şeritte ("Kayıtları gör" ve "Kaydı geri getir"), başlık "Ad · Görüşme N" ve altında tarih, notlar zaman, not ve etiket olarak kompakt liste (transkript alıntısı satıra tıklayınca açılır), süzgeçler Tümü, Güçlü, Gelişim, Dönüm noktaları, sağ panel üç ayrı kart (Aday özeti, Bu görüşmenin odağı, Hızlı geçişler), sol menüde beş ana madde ve "Diğer" altında ikincil maddeler.

## v0.19.3

Ana sayfadaki dört durum kutusu küçültüldü ve sadeleştirildi (sayı solda, etiket yanında). Aday süzgeci düğmeleri artık kutularla aynı renkte; seçili düğme kalın yazı ve ince çerçeveyle belirir.

## Ne içerir

- `index.html`: uygulamanın kendisi (tek dosya).
- `manifest.webmanifest`: uygulama adı, simgesi ve tam ekran açılma ayarı.
- `sw.js`: yalnızca uygulamanın kendi dosyalarını önbelleğe alan service worker; arayüz çevrimdışı açılabilir.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`: uygulama simgeleri.

## Gözlem formları

Mentor görünümündeki "Gözlem formları" ekranı adayın koçluk durumu seçilerek açılır. Eğitimdeki (stajdaki) ya da kimlik sahibi aday için ICF yetkinlik işaretlerine dayanan sade bir gözlem formu ve gözlemler boyunca ilerlemeyi gösteren bir gelişim tablosu sunar. ICF kimliğine hazırlanan aday için Mentor Koç Uzmanlığı (MCS) sahibi mentorun dolduracağı Oturum Gözlem Formlarını ve Birikimli Yetkinlik Değerlendirme Formunu (PCC ya da ACC) hazırlar; %67 eşiğini, 12 haftalık süreyi, etik niteleyicileri ve saat koşullarını denetler. Durum değiştiğinde gözlemler korunur. Formlar aday görünümünde yer almaz ve yazdırılabilir ya da PDF olarak kaydedilebilir. İşaret ifadeleri resmî metnin Türkçe özetidir; ICF'ye gönderilecek belge, içeriği aktarılmış ve imzalanmış resmî ICF formudur. Her gözlem kendi değerlendirme çerçevesini (ACC ya da PCC) taşır; sayısal eşik, tamamlanmış değerlendirme ve başvuruya hazırlık ayrı gösterilir; olumlu yeterlik sonucu en az üç tamamlanmış gözlem ve mentorun açık kararıyla verilir; imzadan sonra değişen içerik, aday ya da mentor bilgisi yeniden onay ister. Telefonda gözlem kısmı (işaretler, kanıt, geri bildirim) tam kalır; resmî belge alanları ve yazdırma geri planda durur, istenirse açılır ve bilgisayarda tamamlanır. Form verileri yalnızca bu cihazın yerel depolamasında tutulur ve "Yedeği indir" ile alınan yedeğe girer; yedek yüklenirken doğrulanır.

## Veri

Sayfada hiçbir kayıt ya da kişisel veri yoktur. Görüşme kaydı kullanıcının cihazından seçilir ve sunucuya gönderilmez. Uygulama kapanıp açıldığında kaldığı yerden devam edebilmek için kaydın bir kopyası, kayıt silinene ya da deney sıfırlanana kadar yalnızca o cihazın tarayıcı depolamasında (IndexedDB) tutulur; silmenin başarılı olup olmadığı kullanıcıya gösterilir. Notlar, kararlar ve işaretler tarayıcının yerel depolamasında, sesli notlar IndexedDB'de, yalnızca o cihazda kalır. Service worker görüşme kayıtlarını ve sesli notları önbelleğe almaz.

Yazılı notlar ve gözlem formları "Yedeği indir" ve "Yedeği yükle" ile başka bir cihaza taşınabilir; kayıt dosyaları yedeğe girmez. Olağan yedek sesli notların ses dosyalarını içermez; bunlar yalnızca "Sesli notlarla aktar" ile üretilen aktarım dosyasına girer.

## Kaydı çıkarma ve raf (v0.13.0)

Mentor görünümünde, kayıt açıkken "Kaydı çıkar" düğmesi kaydı o görüşmeden kaldırır. Görüşmenin o kayda bağlı bütün çalışması (notlar, işaretler, sesli notlar, transkript, koçi onayı, karar ve turlar) kaydın içerik özetiyle birlikte bu cihazda "rafta" saklanır ve görüşme boşalır. Kayıt dosyasının kendisi rafta tutulmaz; bu cihazdaki kopyası silinir. Aynı dosya yeniden seçildiğinde (raftaki "Geri getir" düğmesiyle ya da doğrudan "Dosya seç" ile) çalışma olduğu gibi geri gelir; o sırada başka bir kayıt açıksa o da kendiliğinden rafa kalkar. Dosya, adına değil içeriğine göre tanınır. Her görüşmenin rafı ayrıdır ve en çok 20 kayıt tutar. İkinci görüşme başladıysa birinci görüşmenin kaydı çıkarılamaz, çünkü gelişim odağı o kayda dayanır. Raf, "Yedek al" ile alınan yedeğe girer ve yedek yüklenirken doğrulanır; "Tüm notları sıfırla" rafı da boşaltır. "Notlarıyla sil" bir raf kaydını kalıcı olarak siler. Gözlem formlarına daha önce aktarılmış kanıtlar formda kalır ve hangi kayıttan geldikleri gösterilir.

### v0.19.2 (21.12.2026)

- Telefonda kayıt çıkarılınca ya da arşivden geri getirme başlatılınca Dinle sekmesi kendiliğinden açılır; böylece "Kaydı geri getir" kartı Kayıt veya başka bir sekmedeyken de görünür kalır.
- Aday satırlarındaki durum etiketleri ana sayfadaki dört kutuyla aynı renkleri kullanır: "Koçi onayı bekliyor" ve "Henüz başlamadı" kutudaki gri, "Form onayı bekliyor" "Sizi bekleyen" sarısı.

## v0.19.1 (20.12.2026)

- **Arşivdeki kayıt artık görünür.** v0.18.1'den kalan bir kural masaüstünde "Görüşme arşivi" kartını gizliyordu; kayıt çıkarıldıktan sonra geri getirme önerisi hiç görünmüyordu. Kart şimdi görüşme sayfasının en üstünde, "Kaydı geri getir" düğmesiyle ve beklenen dosya adıyla çıkar.
- **Arşiv ve kayıtlar sayfası.** "Geri getir" düğmesinin ne yapacağı (dosya seçme penceresi açılır, hangi dosya seçilmeli, pencere kapatılırsa nereden devam edilir) seçili kayıt kartında yazar.
- **Notlar, Değerlendirme ve Kayıt sekmeleri aynı düzende açılır.** Önceden Değerlendirme sekmesi özet ve oynatıcı yerlerini değiştiriyordu.
- **Ana sayfa renkleri.** Üstteki dört kutu, süzgeç düğmeleri ve satırlardaki durum etiketleri aynı rengi kullanır: bekleyen sarı, yeniden çalışmada kırmızı, tamamlanan yeşil, koçi onayı bekleyen gri.
- Boş "Öne çıkanlar" kartı tek satıra indi.

## v0.19.0 (20.12.2026): v0.18.1 sayfaları ile v0.17 yazı karakteri

v0.17.3 üzerine kurulan v0.18.1 sürümü temel alındı ve v0.17'nin yazı karakteri ile boşlukları geri getirildi. Hesaplama kuralları ve veri aynıdır.

- **v0.18.1'den gelenler:** mor ağırlıklı renk paleti, simgeler ve görseller; "Arşiv ve kayıtlar" sayfası; "Aktarım ve transkript" sayfası; değerlendirme sekmesinin yanında mentor özeti; aday menüsünde ayrı "Hazırlık kartı" satırı; görüşme bilgileri ve transkript kapalı açılır bölümlerde.
- **v0.17'den gelenler:** başlıklarda serifli yazı karakteri, 15 piksellik gövde yazısı, daha geniş boşluklar; taşlı gelişim izi kartı.
- **Düzeltme:** arşiv sol şeritten sayfaya taşınınca, geri getirirken yanlış dosya seçildiğinde çıkan uyarı görünmüyordu; artık bildirim olarak ve arşiv sayfasında gösterilir.
- **Düzeltme:** dar ekranda menü satırları üst üste biniyordu; menü yatay kaydırılır.

Sınama: t22–t37, 243 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium). İşlev sınamaları kapalı açılır bölümleri açık tutarak çalışır (tests/pwpatch.py); bölümlerin varsayılan durumu t37'de sınanır. Gerçek telefon denemesi bu sürümle yapılmadı.

## v0.17.3 (20.12.2026): örnek tasarıma daha yakın kart ve yeşil-teal tema

Yalnızca görünüm. Gelişim izi kartı kurucunun gönderdiği örnek tasarıma yaklaştırıldı: kısa yetkinlik adları, tek renkli ince çubuklar (koyu yeşil: yalnızca güçlü an; açık yeşil: ikisi de; turuncu: gelişim alanı ağırlıklı), "Odak" kutusunda yetkinlik adı ve taş görseli, sayı kutularında yalnızca sayı ve ad. Ayrıntı bilgileri ipuçlarına ve kapalı bölümlere taşındı. Uygulamanın vurgu rengi mordan yeşil-teale çevrildi. Hesaplama kuralları aynıdır.

Sınama: t22–t36, 232 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium).

## v0.17.2 (20.12.2026): Odak kutusunda taş görseli

Yalnızca görünüm: "Odak" kutusundaki çizim yerine, kurucunun gönderdiği örnek tasarımdan kesilen taş görseli dosyaya gömüldü (yaklaşık 5 KB; dışarıdan dosya yüklenmez). Koyu temada çizim gösterilmeye devam eder.

## v0.17.1 (20.12.2026): gelişim izi kartının yeni görünümü

Yalnızca görünüm değişti. Kurucunun beğendiği örnek tasarıma göre kart yeniden çizildi: büyük başlık ve tek satırlık özet, simgeli dört sayı kutusu, yetkinlik başına ince çubuk ve not sayısı, "Odak" kutusu, görüşme kutuları (güçlü an / mentor notu, dönüm noktası bayrağı, taslak işareti) ve kapalı açılan ayrıntılar. Eğilim çizgisi "Yetkinlik ve görüşme tablosu" ayrıntısına taşındı. Hesaplama kuralları aynıdır.

Sınama: t22–t36, 232 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium).

## v0.17.0 (20.12.2026): gelişim izi ekranı sadeleşti

Yalnızca görünüm değişti; hesaplama kuralları, veri ve diğer ekranlar aynıdır.

- Mentor görünümünde "Gelişim izi" ekranı önce özet, sonra görsel, en sonda ayrıntı sırasıyla açılır: tek cümlelik özet, dört sayı kutusu (değerlendirilen görüşme, güçlü an, gelişim alanı, dönüm noktası), yetkinlik başına yatay çubuklar, "Bu dönemin odağı" kutusu, görüşmelere göre küçük bir eğilim çizgisi ve görüşme kutuları.
- Yetkinlik ve görüşme tablosu, listelerin dayanağı, dönüm noktaları ve "Odak izi: Görüşme 1 → Görüşme 2" bölümü kapalı açılır; tıklanınca görünür.
- Çubuklar ve eğilim çizgisi yalnızca değerlendirilen görüşmelerdeki mentor notlarının sayımıdır. Eğilim çizgisi güçlü an notlarının payını gösterir; puan ya da ölçülmüş gelişim düzeyi değildir.

Sınama: t22–t36, 232 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium).

## v0.16.4 (20.12.2026): aktarım düğmeleri kendi dosyasına bağlı

v0.16.3 incelemesindeki dört bulgu düzeltildi; başka hiçbir işlev değişmedi.

- Her hazır aktarım dosyasının kimliği vardır; "Şimdi paylaş" ve "Dosyayı indir" yalnızca kendi dosyasını gönderir. Yeni bir aktarım hazırlanınca öncekinin düğmeleri kaldırılır. Bir aktarım hazırlanırken ikincisi başlatılamaz.
- Paylaşım ilk denemede başka bir hatayla açılmazsa (örneğin DataError) hata adı indirme bildiriminde gösterilir.
- Bildirim "indirilmesi başlatıldı" der ve İndirilenler bölümünün kontrol edilmesini ister; uygulama indirmenin tamamlandığını göremez.
- Bu dosyanın girişindeki sürüm numarası düzeltildi.

Gerçek cihaz: v0.16.3 ile Samsung telefonda aktarım dosyasının indirilmesi gerçekleşti (kurucu denemesi, 20.12.2026). Telefon ve bilgisayar arasında yarı yarıya değerlendirme ve birleştirme denemesi henüz yapılmadı.

Sınama: t22–t36, 226 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium).

## v0.16.3 (20.12.2026): paylaşım açılamazsa dosya indirilir

Gerçek Samsung telefon denemesinde bulunan tek sorun düzeltildi; başka hiçbir işlev değişmedi.

- Telefonda aktarım dosyası için paylaşım menüsü açılamazsa dosya aynı yerde İndirilenler klasörüne indirilir ve hata adı ekranda gösterilir. Önceki sürüm kullanıcıyı "Ölçüm ve yedek" ekranına yönlendiriyordu; oradaki düğme de aynı paylaşım yolunu denediği için dosya telefondan çıkarılamıyordu.
- "Şimdi paylaş" düğmesinin yanında "Dosyayı indir" düğmesi vardır.

Sınama: t22–t36, 222 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium). Paylaşım menüsünün gerçek telefonda neden açılmadığı bilinmiyor; düzeltme gerçek telefonda henüz doğrulanmadı.

## v0.16.2 (20.12.2026): birleştirme ve ses doğrulama düzeltmeleri

Yeni özellik eklenmedi; v0.16.1 incelemesindeki bulgular ele alındı.

- **Silinen görüşme sonu notu geri gelmez:** alan boşaltılınca silme zamanı kaydedilir. Öteki cihazda sonradan silinen not burada da silinir (silinen metin birleştirme raporunda gösterilir); burada sonradan silinen not eski bir aktarım dosyasından geri alınmaz.
- **Aynı metinde en yeni düzenleme zamanı korunur.** Çakışma raporunda korunmayan metin kesilmeden gösterilir.
- **Ses içeriği doğrulanır:** aktarım dosyası her ses için SHA-256 özeti ve ses sürümü taşır. Alırken sesin ilk baytlarındaki kap imzası (WebM, MP4/M4A, Ogg, WAV, MP3, FLAC, CAF), özet ve sürüm doğrulanır; tutmayan ses alınmaz. Sesin baştan sona çözülebildiği sınanmaz.
- **Gelişim kartı:** değerlendirilen görüşme, bunlardan yetkinlik gözlemi olan ve değerlendirilmemiş görüşme ayrı sayılır; bir yetkinliğin son gözlemi eskiyse hangi görüşmelerde yeni gözlem bulunmadığı yazılır.
- **Hazırlık kartı:** "Bu görüşme tamamlandı" ayrı bir işarettir; not girmek görüşmeyi tamamlanmış saymaz.

Sınama: t22–t35, 215 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium). Gerçek telefon ve gerçek Whisper modeliyle kabul sınaması yapılmadı. t01–t21 arası eski sınamalar bu pakette yoktur.

## v0.16.1 (20.12.2026): örnek kartlar ve bağımsız inceleme düzeltmeleri

Yeni özellik eklenmedi; v0.16.0 incelemesindeki bulgular ele alındı ve kartların kurgusal örneği eklendi.

- **Örnek kartı göster:** "Gelişim izi" ekranındaki düğme, kurgusal koç adayı Ayşe Demir'in beş görüşmesiyle doldurulmuş gelişim kartını (mentor görünümü) ve hazırlık kartını (aday görünümü) açar. Örnek çalışma durumuna hiçbir şey yazmaz; "Örneği kapat" ile gerçek duruma dönülür.
- **Gelişim kartı:** kararı verilmiş görüşme "değerlendirilen", verilmemiş olan "taslak"tır; taslak tabloda işaretli görünür, listelere girmez. Üç liste vardır ve her yetkinlik yalnızca birine düşer: güçlü gözlenen davranışlar, ilerleme belirtileri, üzerinde çalışılacak alanlar. Koç adayı adı girilmemiş arşiv kaydı karta alınmaz.
- **Hazırlık kartı:** koçi seçilir (varsayılan: en son görüşmenin koçisi); koçi adı boş görüşme hiçbir karta girmez; tamamlanan görüşme, görüşme sonu notu girilmiş görüşmedir; eski adımların hangi görüşmeden kaldığı yazılır; mentorun dönüm noktaları ayrı ve kapalı bir bölümdedir; hazırlık notu koçiye özgüdür.
- **Birleştirme:** görüşme sonu notları ve hazırlık notu alan alan birleşir; iki cihazda farklıysa sonradan yazılan tutulur, öteki metin raporda gösterilir.
- **Sesli notlar:** arşive kaldırılmış kaydın sesli notu aktarım dosyasına girer; biçimi geçersiz ses dosyada yok sayılır, içi boş ya da kaydedilemeyen ses kimliğiyle raporlanır.
- **Arşiv şeridi:** en yeni üç kayıt görünür, kalanı "Tüm görüşmeleri göster" altında açılır.

Sınama: t22–t34, 201 otomatik kontrol, tamamı geçiyor (yapay veri, masaüstü Chromium). Gerçek telefon ve gerçek model sınaması yapılmadı.

## v0.16.0 (20.12.2026): gelişim kartı ve görüşmeye hazırlık kartı

İki özet kartı eklendi. İkisi de yapay zekâ kullanmaz; mentorun ve koçun kendi girdiği notların sayımı ve dökümüdür.

Koç adayı gelişim kartı (mentor görünümü, "Gelişim izi" ekranının başında). Değerlendirilen görüşmeler üzerinden görüşme, mentor gözlemi ve dönüm noktası sayılarını; yetkinlik ve görüşmeye göre güçlü an ve gelişim alanı sayılarını gösteren bir tabloyu; güçlü gözlenen ve geliştirilmesi gereken alanları dayanak görüşmeleriyle; sonraki görüşmenin gelişim odağını ve dönüm noktalarını gösterir. Kaydı açık görüşmedeki dönüm noktasına tıklanınca o ana gidilir. Kart otomatik puanlama ya da ICF değerlendirmesi değildir.

Görüşmeye hazırlık kartı (koç, yani aday görünümü). Koç her görüşmeden sonra dört kısa alan doldurur: bugünkü önemli keşif, alınan karar, sonraki adımlar, açık kalan konu. Kart bunlardan koçinin katettiği yolu, önceki görüşmede belirlenen adımları, açık konuları ve koçun kendi işaretlediği dönüm noktalarını derler; adımlardan ve açık konulardan kalıpla soru önerileri üretir; koçun hazırlık notu için bir alan sunar. Mentor bu kartı görmez.

Sınırlar. Kartlar bu teknik deneyin tek çalışma alanındaki iki görüşmeyi ve arşivde aynı koç adayı adına kayıtlı görüşmeleri kullanır; eşleştirme ada göredir. Gerçek üründe aday ve koçi için değişmez kimlik, mentor değerlendirmeleri ile koçun koçi notlarının ayrı saklanması ve erişim yetkileri gerekir. Hazırlık kartı koçiye ait bilgi içerir; teknik deneyde yalnızca kurgusal koçi bilgisi kullanılmalıdır.

### v0.15.0 (20.12.2026): dönüm noktaları, görüşme arşivi, sade ekran

Dönüm noktaları. Bir not, güçlü an ya da gelişim alanı seçiminden bağımsız olarak "dönüm noktası" diye işaretlenebilir ve türü seçilir: kaçırılan fırsat, güçlü soru, güçlü meydan okuma, farkındalık anı, güçlü yansıtma, anlamlı sessizlik, duygusal değişim, yön değiştiren an. Dönüm noktaları zaman çizgisinde kırmızı yuvarlak noktayla, not listesinde etiketiyle görünür; "Dönüm noktaları" süzgeci yalnızca bu notları listeler; Word ve PDF dökümüne, yedeğe ve cihazlar arası birleştirmeye girer. İşaretlemeyi mentor yapar; uygulama kendiliğinden dönüm noktası ilan etmez.

Görüşme arşivi. Çıkarılan kayıtlar artık değerlendirme ekranında değil, sol şeritte "Görüşme arşivi" başlığı altında sade bir liste olarak durur (dar ekranda küçük bir kart). Kayıtlar dosya adıyla değil, koç adayı, koçi ve görüşme tarihinden üretilen adla listelenir; dosyanın kendisi yeniden adlandırılmaz ve dosya adı ipucunda görünür. Arşiv bu teknik deneyde tek çalışma alanına aittir: adaya özgü bağımsız arşiv, değişmez aday kimliğine dayalı veri modeliyle ticari üründe (Mentor Pilot) yapılacaktır.

Sade ekran. Sürüm satırı ve "gerçek giriş yoktur" notu sol şeritten "Ölçüm ve yedek" ekranına, klavye kısayolları "Not ekle" düğmesinin ipucuna, görüşme türü açıklaması tür seçiminin ipucuna taşındı.

Güvenilirlik (dördüncü ve beşinci bağımsız inceleme). Not oluşturma, işareti sınıflandırma, düzenleme ve ses ekleme düzenleme zamanını günceller. Yalnızca sesi değişen not da birleştirmede güncellenir. Yeni ses sürümü ancak ses dosyası aktarım dosyasında bulunuyorsa kabul edilir; yoksa bu cihazdaki ses ve metni birlikte korunur ve bildirilir; kabul edilen ses kalıcı yazılamazsa eski ses silinir ve not "ses bu cihazda yok" diye işaretlenir. Eski sürümlerde zamansız kaydedilmiş silmeler, notun eski kopyasıyla geri gelmez. Telefondaki aktarım düğmesi yalnızca açık görüşmeyi taşır; böyle bir dosya bilgisayarda "yerine koy" ile yüklense bile öteki görüşme, arşiv ve gözlem formları kalır. Aktarım dosyası hazırlanırken çalışma durumunun anlık kopyası kullanılır. Paylaşım izni dolarsa "Şimdi paylaş" düğmesi çıkar.

Kalan sınırlar: aktarım dosyası şifresizdir; öteki cihazda geri çekilen onay bu cihazda kendiliğinden uygulanmaz; eski kısmi özetle tanınmış kayıtlar birleştirilemez; gerçek telefonla uçtan uca sınama kurucu tarafından yapılmaktadır.

### v0.14.3 (20.12.2026): telefonda aktarım düğmesi

Kurucunun telefon denemesinde aktarım düğmesi bulunamadı: düğme yalnızca "Ölçüm ve yedek" ekranının en altındaydı. Telefonda artık not girildiği anda, "Not ekle" ve "Dinleme modu" düğmelerinin hemen altında "Notları bilgisayara aktar" düğmesi görünür ve sesli not sayısını yazar; aynı düğme Notlar bölmesinde de vardır. Basınca telefonun paylaşım menüsü açılır. Android .json uzantılı dosyayı paylaştırmadığı için dosya düz metin (.txt) olarak paylaşılır; içerik aynıdır ve bilgisayarda "Yedekten yükle" ikisini de kabul eder. Paylaşım desteklenmiyorsa dosya İndirilenler klasörüne kaydedilir.

Ayrıca: olağan yedek yayındaki sitede de dosya olarak iner (önceden metin kutusunda gösteriliyordu); uygulama tarayıcıdan verisini kalıcı saklamasını ister ve sonucu "Ölçüm ve yedek" ekranında gösterir; Android (WebM/Opus) ve iPhone (MP4/AAC) biçimindeki sesli notların bilgisayar tarayıcısında açılıp yazıya dökülebildiği, ffmpeg ile üretilmiş örneklerle sınandı. Bunlar gerçek telefon kayıtları değildir.

### v0.14.2 (20.12.2026): birleştirme güvenilirliği

Üçüncü bağımsız incelemenin bulguları giderildi. Düzenleme zamanı artık sayıyla tutulur ve karşılaştırılır; eski notlardaki Türkçe tarih metni çözülerek sıralanır (metin karşılaştırması 9 Aralık'ı 20 Aralık'tan sonra sayıyordu). Silinen notlar zamanıyla kaydedilir ve bütün silme yolları (not silme, işareti atma, son işareti geri alma) aynı kaydı tutar; bir cihazda silinip ötekinde sonradan düzenlenen not silinmez, korunur ve bildirilir. Her sesli kaydın bir sürüm kimliği vardır: hangi not sürümü tutulduysa onun sesi ve metni birlikte kalır, eski bir aktarım dosyası güncel sesin üzerine yazamaz. Ses dosyaları yalnızca birleştirilmesi kabul edilen notlar için alınır. Öteki cihazda koçi onayı geri çekilmiş ya da kaydı silinmiş bir görüşme birleştirilmez ve bu cihazda da onayın geri çekilmesi gerektiği söylenir. Yalnızca tam içerik özetiyle tanınmış kayıtlar birleştirilir; kayıt iki cihazda farklı görüşme alanında açıksa birleştirilmez. Öteki cihazdaki dinleme konumu gösterilir ve "Oradan devam et" ile o ana gidilir.

Kalan sınırlar: aynı not iki cihazda farklı düzenlendiyse iki metin yan yana gösterilip seçtirilmez, sonradan düzenlenen tutulur ve sayısı bildirilir. Öteki cihazdaki onay geri çekme bilgisi bu cihazda kendiliğinden uygulanmaz; kullanıcı uyarılır ve işlemi kendisi yapar. Aktarım dosyası şifresizdir. Gerçek telefonla sınanmamıştır.

### v0.14.1 (20.12.2026): iki cihazın notlarını birleştirme

Bir görüşmeye bilgisayarda başlanıp telefonda devam edilebilir. Telefondan gelen aktarım dosyası bilgisayarda açık olan aynı kayda aitse (dosya içerik özeti aynıysa) uygulama üç seçenek sunar: notları birleştir, bu cihazdakinin yerine koy, vazgeç. Birleştirmede iki cihazın notları zamana göre tek listede toplanır; bu cihazdaki notlar, transkript, gözlem formları ve açık kayıt korunur. Yeni notlar değerlendirmenin içeriğini değiştirdiği için önceki karar ve form onayı düşebilir; bu durumda uygulama yeniden karar verilmesini ister. Aynı dosya ikinci kez yüklenirse not çoğalmaz. Bir cihazda silinen not ötekinden geri gelmez. Aynı not iki cihazda da düzenlendiyse sonradan düzenlenen tutulur ve bu sayıyla bildirilir. Koç adayı farklıysa ya da onay geçerli değilse birleştirilmez. Yazılamazsa hiçbir şey değişmez.

İkinci incelemenin sesli notlarla ilgili bulguları da giderildi: metin cihaza kaydedilemezse başarı sayılmaz; işlem sürerken yeniden kaydedilen sesli nota eski metin yazılmaz; ses dosyalarının kaçının kalıcı kaydedildiği gösterilir ve eksik varsa aktarım dosyasını silmemeniz söylenir; aynı kimlik birden çok notta geçiyorsa ses alınmaz; yazıya dökme "Durdur" ile kesilebilir.

Sınırlar: aktarım dosyası şifresizdir ve notları, transkriptleri, mentorun sesini içerir; gerçek kayıtlı bir pilottan önce şifreli aktarım gerekir. Birleştirme dosya taşıyarak yapılır; kendiliğinden eşitleme yoktur. Telefonda aynı kayıt dosyasının (aynı içerik) açılmış olması gerekir. Gerçek telefonla sınanmamıştır.

### v0.14.0 (20.12.2026): sesli notların yazıya dökülmesi

Telefonda bırakılan sesli notlar bilgisayarda yazılı nota dönüşür. Telefonda Ölçüm ve yedek ekranındaki "Sesli notlarla aktar" düğmesi, olağan yedeğe sesli notların ses dosyalarını da ekleyen bir aktarım dosyası üretir. Bu dosya bilgisayarda "Yedek yükle" ile açılır; ardından Notlar bölümündeki "N sesli notu yazıya dök" düğmesi, görüşme transkriptinde kullanılan aynı yerel motorla sesli notları sırayla metne çevirir. Model bir kez yüklenir; ses hiçbir sunucuya gönderilmez. Metin notun altında gösterilir ve not sınıflandırılırken yazı alanına hazır gelir; mentor onaylamadan notun yazılı metni değişmez. Özgün ses dosyası silinmez. Çözülemeyen sesli not olduğu gibi kalır.

Sınırlar: iki cihaz arasında kendiliğinden eşitleme yoktur, aktarım dosyası elle taşınır. Aktarım dosyası bilgisayardaki mevcut çalışmanın yerine geçer (olağan yedek gibi). Dosya notları, transkriptleri ve mentorun kendi sesini içerir; yalnızca kendi bilgisayarınıza aktarılmalı ve yüklendikten sonra silinmelidir. Yazıya dökme yalnızca bilgisayarda çalışır. Gerçek modelle ve gerçek telefon kaydıyla henüz sınanmamıştır; otomatik testler yapay modelle yapılmıştır.

### v0.13.5 (20.12.2026)

Konuşmacı ataması sırasında, söz değişimi bir satırın ortasına düşmüşse satır o noktaya en yakın cümle sonundan ikiye bölünür ve iki parça ayrı etiketlenir; bölünen satırlar da tahmindir ve onay ister. İkinci bağımsız incelemenin bulguları: yedek, iki görüşmede farklı aday adı taşıyorsa adlar sessizce birleştirilmez, yedek reddedilir; yedek yüklenirken yeni durum önce depolamaya yazılır, yazılamazsa mevcut çalışma olduğu gibi kalır; önceki sürümlerde kısmi özetle tanınmış büyük bir kayıt yeniden seçildiğinde bunu söyleyen bir uyarı çıkar; üst başlıktaki sürüm etiketi tek kaynaktan yazılır.

Bilinen sınırlar: silinen ve onayı geri çekilen kayıtların listesi yalnızca bu cihazda tutulur ve en çok 500 kayıt içerir. Eski bir yedeğin geri çekilmiş onayı yeniden geçerli kılamaması, bu cihazdaki listenin korunmasına bağlıdır; tarayıcı verisi silinirse ya da yedek başka bir cihazda açılırsa bu koruma yoktur.

### v0.13.4 (19.12.2026)

Raftaki "Geri getir" düğmesi yeşil çerçeve ve simgeyle belirginleştirildi. Kayıt dosyasının yeniden seçilmesi gerektiğinde ekran artık transkriptin ve notların durduğunu, hiçbir şeyin silinmediğini açıkça söyler; raf ve çıkarma bildirimi transkripti de anar. İşlev değişmedi.

### v0.13.3 (19.12.2026)

"Kaydı çıkar" düğmesi kırmızı çerçeve ve simgeyle belirginleştirildi. İşlev değişmedi.

### v0.13.2 (19.12.2026)

Transkripti olan ama notu olmayan bir kayıt açıkken başka bir dosya seçildiğinde, önceki kaydın transkripti artık sessizce silinmez; kayıt transkriptiyle rafa kaldırılır ve aynı dosya yeniden seçilince geri gelir. Rafa kaldırılamazsa kullanıcıya sorulur. Hata v0.13.0 ve v0.13.1'de vardı; kurucunun 30 dakikalık video denemesinde bulundu.

### v0.13.1 güvenilirlik düzeltmeleri

Bağımsız bir incelemenin bulguları üzerine: raftan geri getirilen kaydın aday adı artık hiçbir durumda öteki görüşmeden alınmaz; öteki görüşmede başka bir adaya ait çalışma varsa geri getirme engellenir. İkinci görüşmenin raf kaydı, değerlendirildiği birinci görüşme açık değilse geri gelmez. Rafa kaldırma ve geri getirme ancak yeni durum cihaza başarıyla yazılırsa tamamlanır; yazılamazsa çalışma olduğu gibi kalır. Geri getirirken ve yedekten yüklerken koçi onayı yeniden denetlenir; onayı geri çekilen ve silinen kayıtların özetleri ayrı bir listede tutulur, sıfırlamada korunur ve eski bir yedek bu kayıtları yeniden geçerli hâle getiremez. Raf doluyken raftaki kayıtla açık kayıt yer değiştirebilir. Cihazdaki kopya silinemezse kullanıcıya söylenir. 64 MB'ı aşan dosyalarda da dosyanın tamamının özeti alınır. Yedek yüklenirken alınamayan raf kayıtları sayılarıyla bildirilir ve onay istenir. Transkript motoru dosyalarının özeti tutmazsa işlem durur, dış kaynağa geçilmez (dosyalar hiç bulunamazsa dış kaynağa dönülür ve bu gösterilir). Uzun satırdan kesilen alıntılar "yaklaşık" diye işaretlenir; konuşma payı, etiketli satırların kapsamıyla birlikte gösterilir. Çok adaylı bağımsız veri modeli (aday kimliği, aday başına formlar ve gelişim geçmişi) bu teknik deneyin kapsamında değildir.

## Yerel transkript (masaüstü)

Mentor görünümünde ve geniş ekranda, açık olan kayıt bu bilgisayarda metne dökülebilir. Ses hiçbir sunucuya gönderilmez. Çalıştırma kütüphanesi ve motoru v0.12.4'ten itibaren uygulamanın kendi deposundan yüklenir (`tjs-transformers.min.js`, `tjs-ort.asyncify.js` ve iki parça hâlinde motor: `tjs-ort-wasm-1.bin`, `tjs-ort-wasm-2.bin`; kaynakları @huggingface/transformers 4.3.2 ve onnxruntime-web 1.31.0-dev.20260914, içerikleri değiştirilmeden kopyalanmıştır; motor yalnızca GitHub'ın 25 MB'lık yükleme sınırı yüzünden ikiye bölünmüştür ve tarayıcıda birleştirilir; üç dosyanın SHA-256 özeti uygulamada sabittir ve her yüklemede doğrulanır). Bu dosyalar depoda bulunamazsa ya da sayfa bilgisayardaki tek dosyadan açılırsa dış dağıtım ağına (jsDelivr) dönülür; hangisinin kullanıldığı transkriptin bilgi satırında yazar. Whisper modeli ilk kullanımda Hugging Face'ten indirilir ve tarayıcı önbelleğinde kalır; model uygulama paketinin içinde değildir, bu yüzden "hiçbir koşulda veri çıkmaz" güvencesi verilmez. İş bitince model bellekten çıkarılır. Transkript, kaydın dosya özetine bağlı olarak tarayıcının yerel depolamasında tutulur ve "Yedeği indir" ile alınan yedeğe girer. Kayıt değişince, silinince ya da koçi onayı geri çekilince transkript silinir; silinmiş ya da onayı geçerli olmayan bir kaydın transkripti yedekten geri alınmaz. Nota ya da gözlem formuna eklenen alıntılar ayrı metinlerdir: transkript silinse de not ve formda kalır; daha önce indirilmiş yedekler ve panoya kopyalanan metinler de uygulamanın denetimi dışındadır. Telefon ile bilgisayar arasında kendiliğinden eşitleme yoktur; işaretler yedek dosyasıyla taşınır ve kayıt bilgisayarda yeniden seçilir.

Yalnızca kurgusal (sentetik) görüşme kayıtlarıyla kullanılmalıdır.

## Güncelleme

Uygulama dosyaları cihazdaki önbellekten açılır; sayfa ve yardımcı dosyalar her zaman aynı sürümden gelir. Yeni sürüm yayımlandığında arka planda indirilir ve üstte "yeni sürüm hazır" çubuğu çıkar. Yenileme kullanıcı onayıyla ve yalnızca süren bir ses kaydı, açık not ya da cihaza yazma işlemi yokken yapılır.

## Kurulum (telefonda)

- Android (Chrome ya da Samsung Internet): adresi açın; üstteki "Uygulamayı yükle" düğmesine ya da tarayıcı menüsündeki "Uygulamayı yükle / Ana ekrana ekle" seçeneğine basın.
- iPhone (Safari): Paylaş düğmesi → "Ana Ekrana Ekle".

## v0.10.0 tasarım notu
Yeni görünüm ("Sakin masa"): başlıklarda Newsreader, metinde Manrope yazı tipi. İkisi de uygulamanın içinde barındırılır (font-*.woff2), çevrimdışı da çalışır ve Türkçe karakterleri tam destekler. Lisans: SIL Open Font License 1.1 (FONTS-LICENSE.txt).
