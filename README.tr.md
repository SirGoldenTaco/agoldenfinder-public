<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

# aGoldenFinder

Bir resim (bir yeniden paylaşım, ekran görüntüsü, kırpılmış resim, düzenlenmiş kopya) verin, web üzerindeki en büyük ve en net kopyasını bulur. Windows ve Linux için.

Ücretsiz ve açık kaynaklıdır. İndirmeler, bu depodaki koddan GitHub tarafından oluşturulmuştur ve bunu kendiniz doğrulayabilirsiniz (bkz. [Kendiniz Doğrulama](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. English dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz garip okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda varsa cihazınızın dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz zaman değiştirir: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmış. Tüm metin uygulamanın kendisindedir (`web/lang/`): hiçbir şey çevrimiçi çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Bul</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Ayarlar (her şey kapalı)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>Geçmiş (başlangıçta kapalı)</b></td><td></td></tr>
</table>

<sub>Ekran görüntüleri, bu koddan oluşturulan uygulamanın kendi arayüzüdür (adının yanındaki küçük *Web* etiketi, çekildikleri önizleme modudur). Arama sonuçlarının ekran görüntüsü kasıtlı olarak yok: başkalarının resimlerini gösterirlerdi.</sub>

## İlk Başlatma

Uygulamayı ilk açışınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** tüm ayarları tek tek ekranlarda gezer. Siz değiştirmediğiniz sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Sor** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Ne İşe Yarar

- **Bir resim verin:** bir yeniden paylaşım, ekran görüntüsü, kırpılmış veya düzenlenmiş bir kopya (bir dosya seçin, yapıştırın, bırakın veya bir bağlantı yapıştırın). Web'deki **en büyük, en keskin kopyayı** arar ve eşleşenleri, en büyüğünden başlayarak, sizinkinden kaç piksel daha büyük olduğunu belirterek listeler.
- **Seçtiğiniz arama motorları:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu ve Sogou (Baidu ve Sogou'nun kendi indeksi vardır: duvar kağıdı siteleri ve diğerlerinin listelemediği yeniden paylaşımlar). **Başlangıçta hiçbiri açık değildir**: *Ayarlar → Nerede aranacak* bölümünden seçin.
- **Bir arama sırasında, Ayrıca + <motor>** motor sonuçlarının yanındaki seçenek, yalnızca bu arama için kapattığınız bir motoru çalıştırır.
- **Bulunan kopyaların üstündeki filtreler:** *Göster* (Tümü, Aynı resim, Daha geniş (kırpılmamış), Düzenlenmiş kopyalar), *Boyut* (Herhangi, Sizinkinden büyük, 2× veya daha büyük, 4× veya daha büyük), *Tür* (JPG, PNG, WEBP… bulunanlardan) ve *Sırala* (En büyüğü önce, En yakın eşleşme, Siteye göre). Bir filtre yalnızca gizler: başlık kaç tanesinin gösterildiğini söyler ve **Filtreleri temizle** hepsini geri getirir. Filtreler uygulama kapanana kadar sürer; sıralama bu cihazda hatırlanır.
- **Bir siteyi gizle:** her kopyanın altında, **<site>'yi gizle** o siteden her kopyayı, şimdi ve sonraki aramalarda gizler (liste uygulamanın ayarlarında bu cihazda saklanır). *Ayarlar → Gizli siteler* listeler; tekrar göstermek için birine basın.
- **Daha derinlemesine arama:** **Bu resimden tekrar ara** (en büyük kopyada) ve **Bundan ara** (her kopyanın altında) açtığınız motorlarla, resminiz yerine bu kopyayı arar. *Ayarlar → Daha derinlemesine arama → Ayrıca ayna resmini de ara* ve *Ayrıca orta kısmını da ara* (her ikisi de kapalı) her motordan resminizi ters çevirerek ve orta %70'ini kullanarak tekrar sorar: motor başına bir arama daha, bu nedenle daha uzun sürer ve robot kontrolleri daha erken gelir.
- **Nasıl aranır (isteğe bağlı, kapalı):** resmin gösterildiği sayfaların içinde arama yapın, kırpılmış ve düzenlenmiş eşleşmeleri dahil edin, daha küçük kopyaları da gösterin, bir resim bırakılır bırakılmaz aramaya başlayın; *Ne kadar derine bakılacak*: Hızlı, Normal veya Derin.
- **Sonra:** bir kopyayı **Kaydet** (Windows'ta `C:\Users\<you>\aGolden\aGoldenFinder\Files`, Linux'ta `~/aGolden/aGoldenFinder/Files`), kopyalayın, bağlantısını kopyalayın veya geldiği sayfayı açın. *Arama sona erdiğinde en iyisini tek başına kaydedin* isteğe bağlıdır (kapalı).
- **Dürüst cevaplar:** bir motor aramayı reddederse, robot kontrolü isterse veya ulaşılamazsa, uygulama bunu söyler (örneğin *"TinEye aramayı reddetti (hata 405)"*), asla "hiçbir şey bulunamadı" demez.
- **Geçmiş (isteğe bağlı, kapalı):** *Arama geçmişimi sakla*: bulduğunuz en büyük kopya ile birlikte, bu cihazda saklanan son 25 resim. Kapalı: arama yapıldıktan sonra hiçbir şey saklanmaz. Kapatmak zaten saklananları silip silmemenizi sorar.
- **Güncellemeler:** *Güncellemeleri kontrol et* (üstteki düğme). *Uygulama açıldığında güncellemeleri kontrol et* ve *Güncellemeleri kontrol et düğmesine bastığımda hemen yükle* (Ayarlar → Güncellemeler) isteğe bağlıdır (kapalı).
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu, sistem tepsisi seçenekleri ve *Windows ile başlat* (Linux: *Oturum açtığımda başlat*), hepsi kapalıdır. Linux'ta sistem tepsisi simgesi için AppIndicator desteği gerekir (GNOME'da bir uzantı).

**Her şey başlangıçta sıfırlanır.** Her arama motoru ve Ayarlar'daki her anahtar ilk açılışta kapalıdır ve uygulama, bir arama yapana veya *Güncellemeleri Kontrol Et* tuşuna basana kadar çevrimiçi olmaz. Tema, bir tema seçeneği belirleyene kadar cihazınızın açık/koyu mod ayarını takip eder.

## İndirin ve çalıştırın

### Windows 10 / 11 (64-bit)
1. En son [sürümü](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) adresinden **`aGoldenFinder.exe`** dosyasını indirin.
2. Çalıştırın. Kurulum gerektirmez.
3. Dosya kod imzalı değil (her yıl para ödemeniz gerekir), bu yüzden Windows *"Windows bilgisayarınızı korudu"* uyarısı verebilir*: **Daha fazla bilgi → Yine de çalıştır**'a tıklayın. Dosyanın gerçekten bu koddan oluşturulduğundan emin olmak için [kendiniz kontrol edin](#checking-it-yourself) bölümüne bakın.

### Linux (64-bit)
1. **`aGoldenFinder.AppImage`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) indirin.
2. Çalıştırma izni verin: sağ tıklayın → Özellikler → *Dosyanın program olarak çalışmasına izin ver*, veya `chmod +x aGoldenFinder.AppImage`.
3. Açın. Kurulum gerektirmez, yönetici hakları gerekmez. Açılmazsa, nedenini görmek için bir terminalden başlatın; bazı sistemler AppImage'ler için FUSE 2'ye ihtiyaç duyar (Ubuntu 24.04 veya daha yenisi: `sudo apt install libfuse2t64`).

Henüz Android sürümü yok. Veya [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) listelediğinde oradan kurun.

.exe ve AppImage dosyaları, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi klasöründe bulunur (bkz. [Nereye saklar](#where-it-keeps-things)), asla yanında değil.

## Neleri Nerede Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Ayarlar` (ayarları; arama geçmişiniz yalnızca etkinleştirirseniz), `Dosyalar` (kaydettiğiniz kopyalar, başka bir klasör seçmediğiniz sürece) ve uygulama yardımcı bir programa ihtiyaç duyarsa `bin` (her başlatmada SHA-256 ile kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Yalnızca hesabınız bu klasörü açabilir, bu nedenle paylaşımlı bir bilgisayardaki her hesabın kendi klasörü vardır.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenFinder` içinde.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendiliğinden hareket etmez.
- **Önceki bir sürümden geçiş:** Ayarları bir kez `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`) konumundan buraya taşır; eski klasör yalnızca kopyalama kontrol edildikten sonra kaldırılır. Önceki bir sürümün hala dosya içerdiği bir dosya klasörü kullanmaya devam eder (hiçbir şey kendiliğinden hareket etmez).

**Ayarlar → Değiştir…** başka bir klasör seçer; **Varsayılanı Kullan** geri döner. Değişiklik yaptığınızda, uygulama zaten kaydedilmiş olanları taşımak isteyip istemediğinizi sorar: seçtiğiniz bir klasörden hiçbir şey taşınmaz (yalnızca kendi Dosyalar klasöründen); o klasördeki diğer her şey kalır ve kendi klasörü yoksa hiçbir şey sorulmaz. Ayarlar → **Bu Uygulamanın Klasörü** → **Aç** uygulamanın kendisinin nerede olduğunu gösterir.

## Bilgisayarınızda Neleri Değiştiriyor

### Windows
| | |
|---|---|
| **Okur** | Verdiğiniz resim. Başka hiçbir şeyiniz. |
| **aGoldenHub'dan Notlar** | Uygulama çalışırken, kendi `Settings` klasöründe iki küçük not dosyası için yaklaşık saniyede iki kez kontrol eder: `quit.txt`, [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) tarafından uygulama güncellenmeden, kaldırılmadan veya kapatılmadan önce veya uygulamanın ikinci bir kopyası tarafından **Zorla Kapat** seçeneğini seçtiğinizde (açık olan kopya daha sonra normal şekilde çıkar) ve `raise.txt`, uygulamanın orada zaten açıkken tıklarsanız (öne gelir). Uygulama notu siler ve ondan hiçbir şey okumaz; ayrıca başlatıldığında kalan bir dosyayı da siler. Hiçbir şey çevrimiçi gitmez. |
| **Yazar** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (ayarlar; yalnızca etkinleştirirseniz geçmişiniz) ve kaydettiğiniz kopyalar `C:\Users\<you>\aGolden\aGoldenFinder\Files` (veya seçtiğiniz klasör). Seçtiğiniz bir güncelleme yüklenirken: eski `.exe`'nin yanına yeni `.exe`, yerinde değiştirilir. |
| **Windows'ta Değişiklikler** | Yalnızca *Windows ile Başlat* seçeneğini etkinleştirirseniz: kullanıcınızın başlatma listesinde bir girdi (Görev Yöneticisi → Başlangıç Uygulamaları), devre dışı bıraktığınızda kaldırılır. |
| **Yönetici hakları** | Asla istenmez. |

### Linux
| | |
|---|---|
| **Okur** | Verdiğiniz resim. Başka hiçbir şeyiniz. |
| **Yazar** | `~/aGolden/aGoldenFinder/Settings` (ayarlar; yalnızca etkinleştirirseniz geçmişiniz) ve `~/aGolden/aGoldenFinder/Files` (veya seçtiğiniz klasör) içinde kaydettiğiniz kopyalar. Bir güncelleme seçtiğinizde: yeni `.AppImage` çalıştırmakta olduğunuzun yanına indirilir ve onun üzerine yeniden adlandırılır. |
| **Sisteminizdeki değişiklikler** | Yalnızca *Oturum açtığımda başlat* seçeneğini etkinleştirirseniz: `~/.config/autostart` içindeki bir dosya, devre dışı bıraktığınızda kaldırılır. |
| **Yönetici hakları** | Asla istenmez. |

## İnternet Üzerinden Ne Gönderir

**Kendi başına:** hiçbir şey. Açıldığında internetten hiçbir şey yüklenmez (yazım denetleyicisi kapalıdır). Yalnızca *Güncellemeleri Kontrol Et* tuşuna bastığınızda veya uygulamayı açtığınızda *Uygulama açıldığında güncellemeleri kontrol et* seçeneğini etkinleştirdiğinizde güncelleme kontrolü yapar. Kendiliğinden kurulmaz: *Güncelle* tuşuna basarsınız, ancak *Güncellemeleri Kontrol Et tuşuna bastığımda hemen kur* seçeneğini etkinleştirirseniz (o zaman başlattığınız bir kontrol bulduğu şeyi kurar).

Geri kalan her şey yalnızca bir özelliği kullandığınızda gerçekleşir:

- **Bir arama** (yalnızca başlattığınızda, etkinleştirdiğiniz motorlarla): **resminiz** (veya bir bağlantıdan geldiyse bağlantısı), şu motorlara gider: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (sonuç adresi, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. *Bundan Ara* ile, resminiz yerine o kopyası kullanılır; *Daha Derin Ara* etkinse, ayrıca çevrilmiş bir kopya ve resminizin orta kısmı da kullanılır. Her biri uygulama içindeki kendi gizli penceresinde açılır ve kendi komut dosyaları ve çerezleriyle bir tarayıcıda olduğu gibi çalışır; **çerezler yalnızca bellekte saklanır ve uygulama kapatıldığında unutulur**. Motorlar IP adresinizi görür, herhangi bir arama için olduğu gibi.
- **Karşılaştırma:** sonuçlardaki resimler, resminizle karşılaştırılmak üzere indirilir; *Bunu gösteren sayfaların içine bak* etkinse, işaret ettikleri sayfalar da açılır. Bazı bilinen sitelerdeki (Twitter/X, Reddit, Imgur, Pinterest, Discord'un resim bağlantıları, Wikimedia, Tumblr, Google/Blogger, Flickr, YouTube küçük resimleri, ArtStation, 9GAG) resimler için aynı sitenin tam boyutlu adresi de denenir.
- **Robot kontrolleri:** bir motor sizden robot olmadığınızı kanıtlamanızı isterse, uygulama bunu belirtir ve cevabı kendiniz vermek için penceresini açabilirsiniz.
- **Kaydet / Kopyala:** seçtiğiniz kopyayı, bulunduğu yerden indirir.
- **Güncelleme kontrolleri:** `github.com`: bu deponun "en son sürüm" adresinin işaret ettiği yer (yani en son sürüm) ve *Güncelle* tuşuna bastığınızda dosyanın düz indirme bağlantısı. GitHub, ikisini de saatlik sınıra dahil etmez; eğer hiç "çok fazla" derse, uygulama size tekrar denemeniz gereken zamanı bildirir.
- **Sayfayı aç:** yalnızca tıkladığınızda tarayıcınızda açar.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer herkese açık aGolden uygulamalarından birini gösterir ve [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) bağlantısını içerir; **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) bu çubuğu uygulamalar arasında gösterir. Her ikisi de
  düz bağlantıdır: herhangi bir şeye tıklayana kadar hiçbir şey yüklenmez veya gönderilmez.

Kodda yer alan adreslerin tamamı budur. Hesap, reklam, analiz veya günlük sunucusu yoktur.

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde, kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunun ne yapacağını belirtir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemi uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu söyler ve önce sorar. Yalnızca **Evet**'e tıkladıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: işaretlemek ve **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** Uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `web/`) bulunmaktadır.
- **GitHub Tarafından Oluşturuldu:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde (Windows ve Linux) GitHub Actions tarafından oluşturulur; hiçbir şey manuel olarak yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı Onaylar:** GitHub, her dosyayı hangi derlemenin oluşturduğunu kaydeden bir kayıt imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) içeren bağlantıyı sağlar.
- **Günlük sunucusu yok:** Uygulama, günlük veya rapor göndermek için bir adrese sahip değildir.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları oluştur* iş akışını çalıştırın veya bilgisayarınızda (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Kaldırmak

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: ayarlarınızı ve etkinleştirdiyseniz arama geçmişinizi silerler. **Kaydettiğiniz dosyalar kalır** aşağıda kutuyu işaretlemediğiniz sürece.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla** `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır** `Settings` ve `bin` klasörlerini, kısayollarını ve Windows ile birlikte başlatılmasını (Linux: oturum açmada) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (o da yalnızca uygulamanın klasörü içinde bulunuyorsa silinir; aksi takdirde kendiniz silin). **Kaydettiğiniz kopyalar kalır**, **Ayrıca kayıtlı dosyalarımı sil (N dosya, X MB)** kutusunu işaretlemediğiniz sürece (başlangıçta işaretli değil). Kendi seçtiğiniz bir klasör her zaman kalır. Uygulamanın klasörü yalnızca içinde hiçbir şey kalmadığında gider.

**Elle:**

**Windows:** Kapatın (görev çubuğundan da) ve nereye koyduysanız `aGoldenFinder.exe` dosyasını silin, ardından `C:\Users\<you>\aGolden\aGoldenFinder` (içindeki `Files` klasörü kaydettiklerinizi tutar: isterseniz saklayın). *Windows ile birlikte başlatmayı* etkinleştirdiyseniz, önce kapatın.

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenFinder.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenFinder`. *Oturum açmada başlatmayı* etkinleştirdiyseniz, önce kapatın (veya `~/.config/autostart` içindeki dosyasını silin).

## Notlar

- Windows 10 / 11 (64-bit) ve Linux (64-bit). Henüz Android sürümü yok.
- Arama motorlarının kendi kullanım koşulları vardır; uygulama, tıpkı siz yapacağınız gibi normal web sayfalarını açar. Sayfalar değişebilir ve bu da birinin güncellenene kadar çalışmasını durdurabilir; uygulama bunu söyler.
- Bir hobi projesi, herhangi bir garanti olmaksızın, olduğu gibi sağlanmıştır.
- Bir hata buldunuz mu? [Yeni bir sorun açın](../../issues/new/choose) (kişisel bilgilerinizi dışarıda tutun). Bir güvenlik sorunu mu? [SECURITY.md](.github/SECURITY.md) bölümüne bakın.

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) bölümüne bakın. Her sürüm ayrıca önceki sürüme göre değişen dosyaları, satır satır karşılaştırma bağlantısıyla birlikte listeler.

## Lisans

[MIT](LICENSE).

## Hakkında

İstediğiniz tersine görsel arama motorlarıyla web'deki en büyük, en keskin bir resmin kopyasını bulun. Windows ve Linux. Hesap yok, izleme yok.
