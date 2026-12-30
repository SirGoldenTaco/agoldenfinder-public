<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Ona bir resim ver (yeniden paylaşım, ekran görüntüsü, kırpılmış kopya, düzenlenmiş kopya) ve web'deki en büyük, en keskin kopyayı bulur. Windows ve Linux için.

Ücretsiz ve açık kaynak. İndirmeler, bu depodaki kodlardan GitHub tarafından derlenir ve bunu kendiniz de kontrol edebilirsiniz (bkz. [Kendiniz kontrol edin](#checking-it-yourself)).

## Diller

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrilmiş ve ardından
kontrol edilmiştir: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler memnuniyetle karşılanır (bir issue açın).

Uygulama, cihazınızın diline sahipse o dilde, yoksa İngilizce olarak açılır. **Ayarlar → Dil** seçeneği bunu her zaman değiştirir: katlanabilir bir menü, bir arama kutusu ve her dil kendi adıyla yazılmış. Tüm metinler uygulamanın kendisindedir (`web/lang/`): çevrimiçi olarak hiçbir şey çevrilmez ve hiçbir şey indirilmez.

## Özel teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, test & fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, test & fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, test & fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, test & fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Bul"></a><br><b>Bul</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Ayarlar (her şey kapalı)"></a><br><b>Ayarlar (her şey kapalı)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Geçmiş (ilk olarak kapalı)"></a><br><b>Geçmiş (ilk olarak kapalı)</b></td><td></td></tr>
</table>

<sub>Ekran görüntüleri, bu kodla oluşturulan uygulamanın kendi arayüzüdür (adı yanındaki küçük *Web* etiketi, ekran görüntülerinin alındığı önizleme modudur). Arama sonuçlarının ekran görüntüsü bilinçli olarak eklenmemiştir: çünkü başkalarının fotoğraflarını gösterirlerdi.</sub>

## İlk açılış

İlk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Start setup** her ayarı üzerinden geçer: atlayabileceğiniz adımlardan oluşan bir yol, her adımın ayarları büyük kartlar halinde, yaptığınız değişiklikler ve **Undo**, Back ve Next her zaman görünürde; yarıda kapatılırsa, aynı adımda yeniden açılır. Bir şeyi değiştirmediğiniz sürece hiçbir şey değişmez; **Keep everything and start** her şeyi olduğu gibi bırakır ve Ayarlar → Start setup → **Run the start setup again** bunu tekrar gösterir. **Bring settings from another aGolden app** (kapalı, yalnızca bu bilgisayardaki başka bir aGolden uygulaması tercihlerini kaydettiğinde görünür) o uygulamanın temasını, dilini, aGoldenHub çubuğunu ve pencere anahtarlarını kopyalar. **Ask before quitting** (Ayarlar, kapalı) X ve Quit'in önce sormasını sağlar.

Aramak için iki şeyin açılması gerekir: **Ayarlar → AI/Internet → Internet** (başlangıçta kapalı) ve **Ayarlar → Nereden Aranacak** içinde en az bir motor (başlangıçta yok).

## Ne yapar

- **Bir resim verin:** bir yeniden paylaşım, ekran görüntüsü, kırpılmış veya düzenlenmiş bir kopya (dosya seçin, yapıştırın, bırakın veya bir bağlantı yapıştırın). Web'deki **en büyük, en keskin kopyayı** arar ve eşleşenleri en büyükten küçüğe doğru listeler; her birinin sizinkinden kaç piksel daha fazla olduğunu gösterir. **Birden fazla resim veya tüm bir klasör** kuyrukta bekler ve sırayla aranır. Resminizin önizlemesine veya bir kopyanın önizlemesine basarak onu daha büyük görün.
- **Find ekranı:** geniş bir pencerede motorlar ve *Nasıl bakılacak* anahtarları solda, nasıl çalıştığı açıklamasıyla birlikte bırakma alanı ortada ve son aramalarınız sağda (yalnızca Geçmiş açıksa).
- **Karşılaştır:** bulunan bir kopyanın üzerine yerleştirilen resminiz, sürüklediğiniz bir tutamaçla bölünür; fare tekerleği her ikisini birlikte yakınlaştırır. En iyi kopyada **Karşılaştır, tam pencere**, her kopyanın altında **Karşılaştır**.
- **Kaynağı:** *Resmin göründüğü sayfaların içini incele* açıkken, en iyi kopya **en eski gönderiyi** (tarih veren en eski sayfa) ve **muhtemel yazarı** (o sayfanın verdiği ad) gösterir. Bunlar sayfaların kendisinden gelir: bulunan en eski sayfa her zaman ilk gönderi değildir.
- **Filigran veya çerçevesiz kopyaları tercih et (isteğe bağlı, kapalı):** kopyalar birbirleriyle karşılaştırılır; diğerlerinin her yerinde eşleşen bir kopya **Temiz** olarak etiketlenir ve önce seçilir, bir logosu, eklenmiş metni veya çerçevesi olan bir kopya **İşaretli?** olarak etiketlenir (asla gizlenmez). En az üç kopya gerektirir ve yanılabilir.
- **Kütüphane:** **Kütüphanede tut** bir kopyayı klasörünüze kaydeder ve Kütüphane sekmesinde kaynağıyla birlikte listeler, yalnızca bu cihazda (en fazla 400 resim). Kütüphane içindeki klasörler (etiketler: dosyalar kaydedildikleri yerde kalır), bir arama kutusu ve sıralama; her resimde: yeniden adlandır, kaynak sayfasını aç, **Daha büyüğünü bul**, klasöre taşı, kaldır (dosya kalır). *Arama bittiğinde en iyi kopyayı Kütüphanede tut* (Ayarlar → Kaydediliyor) isteğe bağlıdır (kapalı).
- **Pano ve sağ tık (isteğe bağlı, ikisi de kapalı):** **Bir resim kopyaladığımda arama öner**: uygulamayı öne getirdiğinizde ve panoda bir resim varsa, bir satır onu aramayı önerir (pano yalnızca o zaman okunur ve basana kadar hiçbir şey aranmaz). **Windows'un sağ tık menüsünde "aGoldenFinder ile en büyüğünü bul"** (Windows) resim dosyalarının menüsüne, ne yaptığını söyleyen bir açılır pencere sonrasında bir satır ekler. Bu şekilde devredilen veya uygulamanın dosyasına bırakılan bir resim aranır.
- **✨ AI'nın tahmini (isteğe bağlı, kapalı; Ayarlar → AI/İnternet Kapalı ile başlar):** seçtiğiniz AI resminizin küçük bir kopyasına bakar, ne olduğunu ve nereden geldiğini söyler ve sözleri Bing Images'ta da aranır: bu genellikle orijinali bulur. Kimin yanıt vereceği sizin seçiminizdir: **Claude** (kendi anahtarınız, `api.anthropic.com`), **OpenRouter** (kendi anahtarınız, `openrouter.ai`; ücretsiz modeller, gönderdiklerinizi saklayabilecek sağlayıcılar tarafından çalıştırılır ve kartta bu belirtilir), **Diğer hizmet** (girdiğiniz herhangi bir OpenAI uyumlu adres ve anahtar) veya **Bu bilgisayarda (Ollama)** (`127.0.0.1:11434`: hiçbir şey bilgisayarınızdan çıkmaz). Birden fazla işaretlenebilir: her ✨ o zaman hangisinin yanıt vereceğini sorar. Her kart nereye gittiğini ve ne gönderildiğini belirtir.
- **Seçtiğiniz arama motorları:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu ve Sogou (Baidu ve Sogou kendi indekslerine sahiptir: diğerlerinin asla listelemediği duvar kağıdı siteleri ve yeniden paylaşımlar). **Hiçbiri başlangıçta açık değildir**: *Ayarlar → Nereden Aranacak* içinde seçin.
- **Bir arama sırasında, motorların sonuçlarının yanındaki Ayrıca dene + <motor>,** o arama için yalnızca kapattığınız bir motoru çalıştırır.
- **Bulunan kopyaların üzerindeki filtreler:** *Göster* (Tümü, Aynı resim, Daha geniş (kırpılmamış), Düzenlenmiş kopyalar), *Boyut* (Herhangi, Sizinkinden büyük, 2× veya daha fazla, 4× veya daha fazla), *Tür* (JPG, PNG, WEBP… bulunanlardan) ve *Sırala* (En büyük önce, En yakın eşleşme, Siteye göre). Bir filtre yalnızca gizler: başlık kaçının gösterildiğini belirtir ve **Filtreleri temizle** hepsini geri getirir. Filtreler uygulama kapanana kadar sürer; sıralama bu cihazda hatırlanır.
- **Bir siteyi gizle:** her kopyanın altında, **<site> gizle** o siteden gelen her kopyayı, şimdi ve sonraki aramalarda gizler (liste bu cihazdaki uygulamanın ayarlarında tutulur). *Ayarlar → Gizli siteler* bunları listeler; tekrar göstermek için birine basın.
- **Daha derin ara:** **Bundan yeniden ara** (en büyük kopyada) ve **Bundan ara** (her kopyanın altında) resminiz yerine o kopyayı, açtığınız motorlarla arar. *Ayarlar → Daha Derin Ara → Aynalanmış bir kopyayı da ara* ve *Ortadaki kısmını da ara* (ikisi de kapalı) her motoru resminizin ters çevrilmiş haliyle ve ortadaki %70'iyle tekrar sorar: her motor için birer arama daha, bu yüzden daha uzun sürer ve robot kontrolleri daha erken gelir.
- **Nasıl bakılacak (isteğe bağlı, kapalı):** resmin göründüğü sayfaların içini incele, kırpılmış ve düzenlenmiş eşleşmeleri dahil et, daha küçük kopyaları da göster, bir resim bırakıldığında aramaya hemen başla; *Ne kadar derine bakılacak*: Hızlı, Normal veya Derin.
- **Sonra:** bir kopyayı **Kaydet** (Windows'ta `C:\Users\<you>\aGolden\aGoldenFinder\Files`, Linux'ta `~/aGolden/aGoldenFinder/Files`), Kütüphanede tut, kopyala, bağlantısını kopyala veya geldiği sayfayı aç. *Arama bittiğinde en iyisini tek başına kaydet* isteğe bağlıdır (kapalı).
- **Dürüst yanıtlar:** bir motor aramayı reddederse, robot kontrolü isterse veya ulaşılamıyorsa, uygulama bunu belirtir (örneğin *"TinEye aramayı reddetti (hata 405)"*), asla "bir şey bulunamadı" demez.
- **Geçmiş (isteğe bağlı, kapalı):** *Aramalarımın geçmişini tut*: aradığınız son 25 resim, bulunan en büyük kopyayla birlikte, yalnızca bu cihazda. Kapalı: bir aramadan sonra hiçbir şey tutulmaz. Kapatmak, zaten tutulanların silinip silinmeyeceğini sorar.
- **Güncellemeler:** *Güncellemeleri kontrol et* (üstteki düğme) her adımı içeren bir ekran açar; şu an ne olduğu üstte kalır. Kesilen, bir program olmayan veya dolu bir diske sığmayan bir güncelleme indirmesi reddedilir ve neden olduğu söylenir. *Uygulama açıldığında güncellemeleri kontrol et* ve *Güncellemeleri kontrol et'e bastığımda hemen yükle* (Ayarlar → Güncellemeler) isteğe bağlıdır (kapalı).
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, hareket, tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Giriş yaptığımda başlat*), hepsi kapalı. Linux'ta tepsi simgesi AppIndicator desteği gerektirir (GNOME'da bir eklenti). Sekmeler (Find, Library, History) adın yanında üst satırda, Ayarlar sağda yer alır. Metin boyutu pencerenin gerçek yakınlaştırmadır: %150 veya %200'de üst satır tek satırda kalır (uygulamanın kendi öğeleri önce kısalır, sonra Güncellemeleri kontrol et ve Ayarlar simge olur) ve açılır pencereler ve mesajlar pencere içinde kalır.
- **Dokunmatik ekranlar:** sekmeler arasında geçiş yapmak için sola veya sağa kaydırın.

**Her şey kapalı başlar.** İlk açtığınızda her arama motoru ve Ayarlar'daki her anahtar kapalıdır, **İnternet** (Ayarlar → AI/İnternet) kapalıdır ve **Kim yanıtlar ✨** **Kapalı** konumundadır ve İnternet'i açıp bir arama başlatana ya da *Güncellemeleri kontrol et*'e basana kadar uygulama çevrimdışı kalır. Tema, siz bir seçim yapana kadar cihazınızın açık / koyu ayarını takip eder.

## Ayarlar

- **Geniş bir pencerede** Ayarlar bir panodur: her grup bir kart, 2 veya 3 sütun halinde, **AI/Internet** en üstte, üstte tek bir arama kutusu (yakın eşleşmeleri de bulur) ve güncellemeler ile tehlike bölgesi en altta. **Uygulamanın konumu** .exe'yi (AppImage) **Göster** ve **Taşı…** ile gösterir (Windows ile başlatıldığında kısayollar da onu takip eder).
- **AI/Internet:** **Internet** kapalı olarak başlar. Kapalıyken, güncelleme kontrolleri hariç (onların kendi anahtarları var) uygulamada hiçbir şey çevrimiçi değildir: arama yok, bağlantı yok, WebDAV yedeği yok, Bu Bilgisayarda (Ollama) dışında yapay zeka yok. Kapatıldığında önce nelerin duracağı listelenir. **Kim cevap verir ✨** **Kapalı** olarak başlar (hiçbir yerde ✨ düğmesi yok, yapay zekaya hiçbir zaman hiçbir şey gönderilmez).
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kayıt simgesi. Uygulamanın ayarlarının bir kopyası (anahtarlarınız yalnızca şifreyle kilitli bir kopyada) seçtiğiniz yerlere gönderilir: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de işe yarar), **bir USB bellek** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (yalnızca Internet açıkken), her değişiklikte, günde bir kez veya yalnızca siz bastığınızda. **Şifreyle kilitle** kopyayı şifreler (AES-256-GCM, anahtar şifrenizden scrypt ile türetilir); **Karşılaştır** bir kopyanın neyi değiştireceğini gösterir ve **Geri getir** onu geri yükler (yalnızca uygulamanın kendi ayar adları yazılır). Kopyalar `C:\Users\<you>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) ve seçtiğiniz yerlerde saklanır.
- **Kayıtlar:** uygulama kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar (`Settings\logs\errors.txt`, en fazla 512 KB, bir eski dosya saklanır; Sıfırla onu boşaltır). Hiçbir şey gönderilmez. **Kayıtlarımı dışa aktar** önce kişisel ayrıntıları (kullanıcı adınız, bu bilgisayarın adı, ana dizininiz, e-posta ve internet adresleri, anahtarlar) çıkararak bir kopya kaydeder ve kaydetmeden önce gösterir.

## İndir ve çalıştır

### Windows 10 / 11 (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) adresinden **`aGoldenFinder.exe`** dosyasını indirin.
2. Çalıştırın. Kurulacak bir şey yok.
3. Dosya kod imzalı değil (bu her yıl para maliyeti oluşturur), bu nedenle Windows *"Windows bilgisayarınızı korudu"* diyebilir: **Daha fazla bilgi → Yine de çalıştır** seçeneğine tıklayın. Dosyanın gerçekten bu koddan derlendiğinden emin olmak için [Kendiniz kontrol edin](#checking-it-yourself) bölümüne bakın.

### Linux (64-bit)
1. [En son sürüm](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) sayfasından **`aGoldenFinder.AppImage`** dosyasını indirin.
2. Çalıştırılabilir hale getirin: sağ tıklayın → Özellikler → *Dosyayı program olarak çalıştırmaya izin ver*, ya da `chmod +x aGoldenFinder.AppImage` komutunu çalıştırın.
3. Dosyayı açın. Kurulum gerektirmez, yönetici yetkisi istemez. Açılmazsa, nedenini görmek için terminalden başlatın; bazı sistemlerde AppImage dosyaları için FUSE 2 gereklidir (Ubuntu 24.04 veya üzeri: `sudo apt install libfuse2t64`).

Henüz Android sürümü yok. Ya da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) sayfasında listelendiğinde oradan yükleyebilirsiniz.

.exe ve AppImage dosyaları, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı veriler kendi klasöründedir (bkz. [Verileri Nerede Saklar](#where-it-keeps-things)), asla uygulama dosyasının yanında değil.

## Verilerini nerede tutar

- **Windows:** uygulamanın tuttuğu her şey, kendi Windows hesabınızın tek bir klasöründe bulunur: `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (ayarları, küçük bir önizleme içeren Kitaplığın listesi, eklerseniz şifrelenmiş yapay zeka anahtarlarınız; kendi hatalarını içeren `logs`; arama geçmişiniz yalnızca etkinleştirirseniz), `Files` (Kitaplığa kaydettiğiniz veya tuttuğunuz kopyalar, başka bir klasör seçmediyseniz), `Backups` (yalnızca Yedekleme kullanıyorsanız) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmadan önce SHA-256 ile kontrol edilir; geçici bir klasörden hiçbir şey çalıştırılmaz). Bunu yalnızca kendi hesabınız açabilir, bu nedenle paylaşılan bir PC'deki her hesabın kendi klasörü vardır.
- **Linux:** aynı şey, `~/aGolden/aGoldenFinder` içinde.
- **.exe (veya AppImage) herhangi bir klasörde durabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey nerede olduğuna bağlı değildir. Kendi kendine asla taşınmaz.
- **Daha önceki bir sürümden geliyorsanız:** ayarları bir kez `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`) buraya taşınır;
  eski klasör yalnızca kopya kontrol edildikten sonra silinir. Daha önceki bir sürümün kullandığı ve hâlâ dosyalar içeren bir dosya klasörü kullanılmaya devam eder (hiçbir şey kendi kendine taşınmaz).
- **Anahtarlar ve şifreler (yapay zeka anahtarlarınız ve WebDAV ile Yedekleme şifreleri) şifrelenerek saklanır:** Windows'ta hesabınız için Windows'un kendi koruması (DPAPI) ile, Linux'ta sistem anahtarlığında (anahtarlık yoksa: yalnızca uygulama çalışırken, bu yüzden bir sonraki seferde yeniden girmeniz gerekir).

**Ayarlar → Değiştir…** başka bir klasör seçer; **Varsayılanı kullan** geri döner. Değiştirdiğinizde, uygulama zaten kaydedilenlerin taşınıp taşınmayacağını sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Files klasöründen); o klasördeki başka her şey kalır ve kendi dosyaları yoksa hiçbir şey sorulmaz. Ayarlar → **Bu uygulamanın klasörü** → **Aç** uygulamanın kendi klasörünü gösterir ve **Uygulamanın konumu** → **Göster** .exe'yi (AppImage) kendisini gösterir; **Taşı…** onu seçtiğiniz bir klasöre kopyalar ve oradan yeniden başlatır (Windows ile Başlat ve ona kısayollarınız onu takip eder; eski dosya yeni dosya çalıştıktan sonra silinir; ayarları ve dosyaları oldukları yerde kalır).

## Bilgisayarınızda nelere dokunur

### Windows
| | |
|---|---|
| **Reads** | Bunu verdiğiniz resimler (ayrıca sağ tık menü öğesiyle devredilenler veya uygulamanın dosyasına bırakılanlar). Panoyu yalnızca Yapıştır'a bastığınızda veya *Bir resim kopyaladığımda arama öner* seçeneği açıkken uygulamayı öne getirdiğinizde okur. Başlangıç kurulumunda, bu bilgisayardaki diğer aGolden uygulamalarının `Settings\look.json` dosyalarını (tema, dil, aGoldenHub çubuğu, pencere anahtarları) yalnızca **Başka bir aGolden uygulamasından ayarları getir** seçeneğini sunmak için okur. Sizin başka hiçbir şeyiniz okunmaz. |
| **Notes from aGoldenHub** | Uygulama çalışırken, kendi `Settings` klasöründeki iki küçük not dosyasını saniyede yaklaşık iki kez arar: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından güncelleme, kaldırma veya uygulamayı kapatmadan önce bırakılır ya da **Zorla kapat** seçeneğini seçtiğinizde bu uygulamanın ikinci bir kopyası tarafından bırakılır (açık kopya o zaman normal yoldan kapanır) ve `raise.txt`, aGoldenHub tarafından uygulama zaten açıkken orada uygulamanın üzerine tıkladığınızda bırakılır (uygulama öne gelir). Uygulama notu siler ve içinden hiçbir şey okumaz; ayrıca başlarken kalan bir notu da siler. Hiçbir şey çevrimiçi gitmez. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (ayarlar, Kitaplığın listesi, şifrelenmiş yapay zeka anahtarlarınız, `logs\errors.txt` ve bu uygulamanın teması, dili, aGoldenHub çubuğu ve pencere anahtarlarını içeren `look.json`, böylece başka bir aGolden uygulamasının başlangıç kurulumu bunları sunabilir; geçmişiniz yalnızca etkinleştirdiyseniz), `C:\Users\<you>\aGolden\aGoldenFinder\Files` içinde (veya seçtiğiniz klasörde) kaydettiğiniz veya tuttuğunuz kopyalar ve Backup'in `Backups` içindeki kopyaları ile seçtiğiniz yerler (yalnızca Backup'i etkinleştirdiyseniz). Seçtiğiniz bir güncelleme kurulurken: yeni `.exe` eski olanın yanına, yerinde değiştirilir. |
| **Changes to Windows** | Yalnızca *Windows ile başlat* seçeneğini etkinleştirirseniz: kullanıcı başlangıç listenizde bir giriş (Görev Yöneticisi → Başlangıç uygulamaları), kapatınca kaldırılır. Yalnızca sağ tık menü öğesini etkinleştirirseniz: kayıt defterinin kendi kullanıcı bölümünüzde bir anahtar (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), Windows'un kendi `reg.exe` aracıyla yazılır ve kapatıldığında, Sıfırlandığında veya Kaldırıldığında kaldırılır; .exe dosyasını taşırsanız, giriş onunla birlikte gelir. |
| **Administrator rights** | Hiçbir zaman istenmez. |

### Linux
| | |
|---|---|
| **Reads** | Verdiğiniz resimler (aynı zamanda uygulamanın dosyasına bırakılan tek resim). Panoya yalnızca Yapıştır'a bastığınızda veya *Bir resim kopyaladığımda arama öner* seçeneği açıkken uygulamayı öne getirdiğinizde okunur. Başlangıç kurulumunda, bu bilgisayardaki diğer aGolden uygulamalarının `Settings/look.json` dosyaları, yalnızca **Başka bir aGolden uygulamasından ayarları getir** seçeneğini sunmak için okunur. Sizin başka hiçbir veriniz okunmaz. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (ayarlar, Kitaplığın listesi, sistem anahtar halkasındaki yapay zeka anahtarlarınız, `logs/errors.txt`, `look.json`; geçmişiniz yalnızca etkinleştirirseniz), `~/aGolden/aGoldenFinder/Files` içinde (veya seçtiğiniz klasörde) kaydettiğiniz veya tuttuğunuz kopyalar ve yedeklemelerin `Backups` içindeki ve seçtiğiniz konumlardaki kopyaları (yalnızca Yedeklemeyi etkinleştirirseniz). Seçtiğiniz bir güncelleme yüklenirken: yeni `.AppImage`, çalıştırdığınızın yanına indirilir ve üzerine yeniden adlandırılır. |
| **Changes to your system** | Yalnızca *Oturum açtığımda başlat* seçeneğini etkinleştirirseniz: `~/.config/autostart` içinde bir dosya, kapatmanızda kaldırılır. |
| **Administrator rights** | Asla istenmez. |

## İnternet üzerinden ne gönderir

**Kendi başına:** Hiçbir şey. Açılışta internetten hiçbir şey yüklenmez (yazım denetimi kapalıdır). Sadece *Güncellemeleri kontrol et* düğmesine bastığınızda veya *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini açtıysanız her açılışta güncelleme kontrolü yapar. Kendi kendine asla kurulum yapmaz: *Güncelle* düğmesine basarsınız, ancak *Güncellemeleri kontrol et düğmesine bastığımda hemen kur* seçeneğini açmadıysanız (bu durumda başlattığınız bir kontrol, bulduğunu kurar).

**Ayarlar → Yapay Zeka/İnternet → İnternet kapalı başlar.** Kapalıyken, güncelleme kontrolleri dışında (kendi anahtarları vardır) uygulamadaki hiçbir şey çevrimiçi olmaz: bir arama, yapıştırdığınız bir bağlantı, bir WebDAV yedeği ve *Bu bilgisayarda (Ollama)* hariç tüm yapay zeka özellikleri, nedenini belirten bir mesajla reddedilir. Önce kapatıldığında, nelerin duracağı listelenir.

**Asla kendi bilgisayarınız veya ev ağınız:** Uygulama bir resim veya sayfa getirmeden önce, adının işaret ettiği her adres kontrol edilir, her yönlendirmeden sonra da kontrol edilir ve bu bilgisayardaki veya ev ağınızda olan adresler reddedilir.

Diğer her şey, İnternet açıkken ve özelliği kullandığınızda gerçekleşir:

- **Bir arama** (yalnızca bir tane başlattığınızda, açtığınız motorlarla): **resminiz** (veya bağlantıdan geldiyse bağlantısı) bu motorlara gönderilir: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (sonuç adresi, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. *Buradan Ara* ile resminiz yerine o kopya gönderilir; *Daha Derin Ara* açıkken, ters çevrilmiş bir kopya ve resminizin orta kısmı da gönderilir. Her biri, kendi betikleri ve çerezleriyle, bir tarayıcıda çalışıyormuş gibi uygulamanın içinde kendi gizli penceresinde açılır ve çalışır; **çerezler yalnızca bellekte tutulur ve uygulama kapatıldığında unutulur**. Motorlar, herhangi bir aramada olduğu gibi IP adresinizi görür.
- **Karşılaştırma:** sonuçlarındaki resimler, sizin resminizle karşılaştırılmak üzere indirilir; *Resmin göründüğü sayfaların içini incele* açıkken, yönlendirdikleri sayfalar da açılır. Bazı tanınmış sitelerdeki (Twitter/X, Reddit, Imgur, Pinterest, Discord'un resim bağlantıları, Wikimedia, Tumblr, Google/Blogger, Flickr, YouTube küçük resimleri, ArtStation, 9GAG) resimler için, aynı sitenin tam boyutlu adresi de denenir.
- **Robot kontrolleri:** bir motor, robot olmadığınızı kanıtlamanızı isterse, uygulama bunu belirtir ve penceresini açıp kendiniz yanıtlayabilirsiniz.
- **Kaydet / Kopyala / Kitaplığa Ekle:** seçtiğiniz kopyayı, bulunduğu yerden indirir. Bir kopyanın önizlemesine basmak, onu oradan tam boyutta yükler. Kitaplıkta **Daha büyük olanı bul**, açtığınız motorlarla yapılan yeni bir aramadır.
- **✨ AI'nın tahmini** (yalnızca bir AI seçip tahmini açtığınızda): resminizin küçük bir kopyası, kendi anahtarınızla seçtiğiniz AI'ya gönderilir: **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Diğer hizmet** yazdığınız adres; **Bu bilgisayarda (Ollama)** (`127.0.0.1:11434`) ise asla bilgisayarınızdan çıkmaz. Yanıt olarak verdiği kelimeler, Bing bir motorunuz olmasa bile, Bing Görsellerde (`www.bing.com`) aranır.
- **WebDAV / Nextcloud'a yedekleme** (yalnızca o yeri ekleyip İnternet açıkken): ayarlar kopyası, girdiğiniz adrese, verdiğiniz kullanıcı adı ve uygulama parolasıyla gönderilir.
- **Güncelleme kontrolleri:** `github.com`: bu repozituarın "en yeni sürüm" adresinin işaret ettiği yer (bu en yeni sürümdür) ve Güncelle'ye bastığınızda dosyanın düz indirme bağlantısı. GitHub, ikisini de saatlik sınırına dahil etmez; eğer "çok fazla" derse, uygulama tekrar denemek için zamanı söyler.
- **Sayfayı aç:** yalnızca tıkladığınızda, tarayıcınızda açar.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini,
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısıyla gösterir; **aGoldenHub çubuğunu uygulamanın altında göster** (ilk olarak kapalı) bunlar arasında gezinmenizi sağlayan bir çubuk ekler. İkisi de
  düz bağlantılardır: birine tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

Bu, koddaki adreslerin tam listesi. Hesap, reklam, analiz veya günlük sunucusu yok.

## Açılır pencereler ve komut pencereleri

Her soru ve mesaj, kendi görünümünde uygulamanın kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere, ne yaptığını belirterek bunu önceden bildirir: bir güncelleme yüklenirken (**Update to v…**, **Force update** veya **Install right away when I press Check for updates**: Windows'un kendi komut istemcisi uygulamanın kapanmasını bekler, yeni sürümü eski .exe'nin yerine koyar, uygulamayı yeniden açar ve kendini kapatır) ve Tehlike bölgesindeki **Reset the app** / **Uninstall** için (işlem, uygulama kapandıktan sonra tamamlanır).

**Penceresiz (Windows):** Windows'un kendi `reg.exe`'si, uygulama başlatıldığında bir kez, sağ tık menüsü girdisinin orada olup olmadığını okumak için (ve .exe'yi taşıdıysanız, yeni konumuna yönlendirmek için) ve o girdiyi açılıp kapatırken çalıştırılır. Başka hiçbir şey çalıştırılmaz.

**Zorla kapat** (zaten açık bir kopya varken ikinci bir kopya açtığınızda önerilir): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmayı reddediyorsa, bir açılır pencere bunu bildirir ve önce sorar. Yalnızca **Yes** seçildikten sonra uygulama, Windows PowerShell'i bir kez, penceresiz olarak başlatır, Windows'tan yönetici yetkisi ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **No** her şeyi olduğu gibi bırakır.

**Quit …?** sorusu (**Ask before quitting** açıkken gösterilir) bir **Don't ask again** kutusu içerir: bu kutuyu işaretleyip **Quit** tuşuna basmak **Ask before quitting** seçeneğini kapatır ve Ayarlar bunu yeniden açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendiniz doğrulayın

- **Kod:** Uygulamanın çalıştırdığı her şey bu repoda (`desktop/` ve `web/`).
- **GitHub tarafından derlendi:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)) GitHub Actions tarafından, GitHub'ın kendi makinelerinde (Windows ve Linux) oluşturulur; hiçbir şey elle yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, hangi derlemenin her dosyayı oluşturduğunun kaydını imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 and VirusTotal:** her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasına bağlantı verir (yaklaşık 70 antivirüs motoru).
- **Log sunucusu yok:** uygulamanın log veya rapor göndermek için bir adresi yoktur. Kendi hata listesi bu bilgisayarda kalır (Ayarlar → Logs).
- **Build it yourself:** repoyu fork'la ve *Build apps* iş akışını çalıştır veya kendi bilgisayarında (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırma

> ⚠️ **Uygulamayı sıfırla** ve **Kaldır** işlemleri geri alınamaz: ayarlarını, Kitaplık listesini, yapay zeka anahtarlarınızı, hata günlüğünü ve etkinleştirdiyseniz arama geçmişinizi siler. **Kaydettiğiniz dosyalar kalır** (Kitaplıkta tuttuğunuz resimler de dahil), aşağıdaki kutuyu işaretledikçe ve Yedekleme kopyaları da (`Backups` ve seçtiğiniz konumlar): bunları da silmek isterseniz kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike bölgesi** (koyu kırmızı, açana kadar katlanmış durumda). Bir düğmeye 3 kez basın, ardından uygulama
bir kez daha sorar ve tam olarak neyin gideceğini neyin kalacağını gösterir; Evet demenizden önce hiçbir şey olmaz.

- **Uygulamayı sıfırla**, `Settings` klasörünü boşaltır ve yeniden açar. Ayrıca sağ tık menüsü girişini de kaldırır ve Windows ile başlatmayı kapatır.
- **Kaldır**, `Settings` ve `bin` klasörlerini, kısayollarını, sağ tık menüsü girişini ve Windows ile başlatmayı (Linux: oturum açarken) kaldırır, ardından
  .exe dosyasının nerede olduğunu söyler (yalnızca uygulama klasörünün içindeyse silinir; değilse kendiniz silin).
  **Kaydettiğiniz kopyalar kalır**, **Kaydettiğim dosyaları da sil (N dosya, X MB)** kutusunu işaretledikçe (ilk başta işaretli değil). Kendi seçtiğiniz bir klasör
  her zaman kalır. Uygulama klasörü yalnızca içinde hiçbir şey kalmadıysa gider.

**Manuel olarak:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenFinder.exe` dosyasını nereye koyduysanız oradan silin, ardından `C:\Users\<you>\aGolden\aGoldenFinder`
(klasöründeki `Files` klasörü kaydettiğiniz dosyaları, `Backups` ise Yedekleme kopyalarını içerir: isterseniz tutun). *Windows ile başlat* veya sağ tık menüsü girişini etkinleştirdiyseniz, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenFinder.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenFinder`. *Oturum açtığımda başlat* seçeneğini etkinleştirdiyseniz,
önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin).

## Notlar

- Windows 10 / 11 (64-bit) ve Linux (64-bit). Henüz Android sürümü yok.
- Arama motorlarının kendi kullanım koşulları vardır; uygulama, normal web sayfalarını, sizin açacağınız şekilde açar. Sayfaları değişebilir, bu da uygulamanın güncellenmesine kadar birinin çalışmasını durdurabilir; uygulama bunu belirtir.
- Bir hobi projesi, olduğu gibi sunulur, garanti vermez.
- Bir hata mı buldunuz? [Bir sorun açın](../../issues/new/choose) (kişisel bilgileri içerisine dahil etmeyin). Bir güvenlik sorunu mu var? [SECURITY.md](.github/SECURITY.md)'ye bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Neler değişti

[CHANGELOG.md](CHANGELOG.md) dosyasına bakın. Her sürüm, bir önceki sürümden bu yana değiştirilen dosyaları, satır satır karşılaştırma bağlantısıyla birlikte listeler.

## Lisans

[MIT](LICENSE).

## Hakkında

İnternetteki en büyük, en keskin kopyayı, seçtiğiniz tersine görüntü arama motorlarıyla bulun. Windows ve Linux. Hesap yok, takip yok.
