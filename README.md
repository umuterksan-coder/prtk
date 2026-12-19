# Pratika Sandbox (kurulabilir web uygulaması)

Bu klasör, Pratika teknik deneyinin telefona kurulabilen sürümüdür (Sandbox v0.14.2). Bir DecisionFit Analytics ürün deneyidir; güvenli ticari ürün (Pratika Academy) değildir.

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
