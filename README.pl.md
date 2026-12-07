<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

# aGoldenFinder

Daj mu zdjęcie (repost, zrzut ekranu, wycięcie, edytowaną kopię), a ono znajdzie największą, najostrzejszą kopię w sieci. Działa na Windows i Linux.

Darmowy i otwartego oprogramowania. Pliki do pobrania są budowane z kodu w tym repozytorium przez GitHub, i możesz to sprawdzić sam (zobacz [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Aplikacja otwiera się w języku urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** pozwala zmienić go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, gdzie każdy język jest zapisany własną nazwą. Każdy tekst znajduje się w samej aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Znajdź</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Ustawienia (wszystko wyłączone)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>Historia (wyłączona na początku)</b></td><td></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają własny interfejs aplikacji, utworzony z tego kodu (mała etykieta *Web* obok nazwy wskazuje tryb podglądu, w którym zostały wykonane). Celowo nie ma zrzutu ekranu wyników wyszukiwania: pokazywałby zdjęcia innych osób.</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez każde ustawienie, ekran po ekranie. Nic się nie zmieni, chyba że tego chcesz; **Pomiń start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Co to robi

- **Daj zdjęcie:** repost, zrzut ekranu, wycięcie lub edycja (wybierz plik, wklej, upuść lub wklej link). Szuka **największej, najostrzejszej** kopii w sieci i wyświetla pasujące, od największej, z informacją o liczbie pikseli więcej niż w Twojej.
- **Wyszukiwarki do wyboru:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu i Sogou (Baidu i Sogou mają własny indeks: strony z tapetami i reposty, których inne nie wyszukują). **Żadna nie jest włączona na początku**: wybierz je w *Ustawienia → Gdzie szukać*.
- **Podczas wyszukiwania, Spróbuj też + <wyszukiwarka>** obok wyników wyszukiwarki uruchamia jedną wyłączoną wyszukiwarkę, tylko dla tego wyszukiwania.
- **Filtry nad znalezionymi kopiami:** *Pokaż* (Wszystkie, To samo zdjęcie, Szersze (niekadrowane), Edytowane kopie), *Rozmiar* (Dowolny, Większe niż Twoje, 2× lub więcej, 4× lub więcej), *Typ* (JPG, PNG, WEBP… z znalezionych) i *Sortuj* (Największe na górze, Najbliższe dopasowanie, Według strony). Filtr tylko ukrywa: tytuł informuje, ile jest wyświetlanych, a **Wyczyść filtry** przywraca je wszystkie. Filtry działają do zamknięcia aplikacji; sortowanie jest zapamiętywane na tym urządzeniu.
- **Ukryj stronę:** pod każdą kopią, **Ukryj <stronę>** ukrywa każdą kopię z tej strony, teraz i w przyszłych wyszukiwaniach (lista jest przechowywana w ustawieniach aplikacji na tym urządzeniu). *Ustawienia → Ukryte strony* wyświetla je; naciśnij jedną, aby ją ponownie wyświetlić.
- **Szukaj głębiej:** **Szukaj ponownie od tej kopii** (na największej kopii) i **Szukaj od tej** (pod każdą kopią) wyszukuje tę kopię zamiast Twojego zdjęcia, z włączonymi wyszukiwarkami. *Ustawienia → Szukaj głębiej → Szukaj też kopii lustrzanej* i *Szukaj też jej środkowej części* (oba wyłączone) proszą każdą wyszukiwarkę ponownie z Twoim zdjęciem odbitym lustrzanie i z jego środkowymi 70 %: jedno dodatkowe wyszukiwanie na każdą wyszukiwarkę, więc trwa to dłużej i szybciej pojawiają się kontrole robotów.
- **Jak szukać (opcjonalne, wyłączone):** szukaj wewnątrz stron, które ją pokazują, uwzględniaj wycięte i edytowane dopasowania, wyświetlaj mniejsze kopie, rozpocznij wyszukiwanie zaraz po upuszczeniu zdjęcia; *Jak daleko szukać*: Szybko, Normalnie lub Głęboko.
- **Następnie:** **Zapisz** kopię (do `C:\Users\<you>\aGolden\aGoldenFinder\Files` na Windows, `~/aGolden/aGoldenFinder/Files` na Linux), skopiuj ją, skopiuj jej link lub otwórz stronę, z której pochodzi. *Zapisz najlepszą kopię samodzielnie po zakończeniu wyszukiwania* jest opcjonalne (wyłączone).
- **Szczere odpowiedzi:** jeśli wyszukiwarka odrzuca wyszukiwanie, prosi o kontrolę robotów lub jest niedostępna, aplikacja to informuje (np. *"TinEye odrzuciło wyszukiwanie (błąd 405)"*), nigdy „nic nie znaleziono”.
- **Historia (opcjonalna, wyłączona):** *Zachowaj historię moich wyszukiwań*: ostatnie 25 zdjęć, których szukałeś, z największą znalezioną kopią, tylko na tym urządzeniu. Wyłączone: nic nie jest przechowywane po wyszukiwaniu. Wyłączenie pyta, czy usunąć już przechowywane.
- **Aktualizacje:** *Sprawdź aktualizacje* (przycisk na górze). *Sprawdź aktualizacje po uruchomieniu aplikacji* i *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (Ustawienia → Aktualizacje) są opcjonalne (wyłączone).
- **Twój wygląd:** Jasny, ciemny i motyw AMOLED, rozmiar tekstu, opcje tacy systemowej i *Uruchom z Windowsem* (Linux: *Uruchom po zalogowaniu się*), wszystko wyłączone. Na Linuxie ikona na tacy systemowej wymaga obsługi AppIndicator (na GNOME, rozszerzenie).

**Na początku wszystko jest wyłączone.** Każda wyszukiwarka i każdy przełącznik w Ustawieniach są wyłączone za pierwszym uruchomieniem aplikacji, a aplikacja nie łączy się z Internetem, dopóki nie rozpoczniesz wyszukiwania lub nie naciśniesz *Sprawdź aktualizacje*. Motyw domyślnie podąża za ustawieniem jasnego/ciemnego trybu Twojego urządzenia, dopóki nie wybierzesz własnego.

## Pobieranie i uruchamianie

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenFinder.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Uruchom. Nie wymaga instalacji.
3. Plik nie jest podpisany cyfrowo (to kosztuje pieniądze każdego roku), więc Windows może wyświetlić komunikat *"Windows chroni twój komputer"*: kliknij **Więcej informacji → Uruchom mimo wszystko**. Aby upewnić się, że plik został rzeczywiście zbudowany z tego kodu, zobacz [Sprawdzenie samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenFinder.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Uczyń go wykonywalnym: prawy przycisk myszy → Właściwości → *Zezwól na uruchamianie pliku jako programu*, lub `chmod +x aGoldenFinder.AppImage`.
3. Otwórz go. Nic nie trzeba instalować, nie są wymagane uprawnienia administratora. Jeśli się nie otwiera, uruchom go z terminala, aby zobaczyć przyczynę; niektóre systemy potrzebują FUSE 2 dla AppImages (Ubuntu 24.04 lub nowsze: `sudo apt install libfuse2t64`).

Na razie nie ma wersji na Androida. Możesz też zainstalować go z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) gdy tylko będzie tam dostępny.

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (jej ustawienia; historia wyszukiwania tylko, jeśli ją włączysz), `Files` (kopie, które zapisujesz, chyba że wybierzesz inny folder) i, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenFinder`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się sam.
- **Migracja ze starszej wersji:** ustawienia są przenoszone stąd raz z `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder z plikami, którego używała starsza wersja i który nadal zawiera
  pliki, pozostaje używany (nic nie przesuwa się samoistnie).

**Ustawienia → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Po zmianie aplikacja pyta, czy przenieść już zapisane dane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze pozostaje na miejscu, a jeśli nie ma tam nic jej własnego, nic nie jest pytane. Ustawienia → **Folder aplikacji** → **Otwórz** pokazuje, gdzie znajduje się sama aplikacja.

## Co dotyka w Twoim komputerze PC

### Windows
| | |
|---|---|
| **Odczytuje** | Obraz, który mu podasz. Nic więcej od Ciebie. |
| **Informacje z aGoldenHub** | Podczas działania aplikacja sprawdza około dwa razy na sekundę w swoim folderze `Settings` obecność dwóch małych plików tekstowych: `quit.txt`, pozostawianego przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugą kopię tej aplikacji, gdy wybierzesz **Wymuś zamknięcie** (otwarta kopia wtedy zamyka się normalnie), oraz `raise.txt`, pozostawianego przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przechodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałości przy starcie. Nic nie jest wysyłane online. |
| **Zapisuje** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (ustawienia; Twoja historia tylko jeśli ją włączysz) oraz kopie, które zapisujesz w `C:\Users\<you>\aGolden\aGoldenFinder\Files` (lub w folderze, który wybierzesz). Podczas instalacji wybranej aktualizacji: nowy plik `.exe` obok starego, zamieniany w miejscu. |
| **Zmiany w Windows** | Tylko jeśli włączysz *Uruchom z Windowsem*: jeden wpis na liście autostartu Twojego użytkownika (Menedżer zadań → Aplikacje uruchamiane przy starcie), usuwany po wyłączeniu. |
| **Prawa administratora** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Reads** | Obraz, który mu podasz. Nic więcej od Ciebie. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (ustawienia; Twoja historia tylko jeśli ją włączysz) oraz kopie, które zapisujesz w `~/aGolden/aGoldenFinder/Files` (lub w wybranym folderze). Podczas wybranej aktualizacji: nowy `.AppImage` jest pobierany obok uruchomionego i go nadpisuje. |
| **Changes to your system** | Tylko jeśli włączysz *Uruchom przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu. |
| **Administrator rights** | Nigdy nie wymagane. |

## Co jest wysyłane przez internet

**Samo w sobie:** nic. Nic nie jest ładowane z internetu po uruchomieniu (korektor pisowni jest wyłączony). Sprawdza aktualizacje tylko po naciśnięciu *Sprawdź aktualizacje* lub za każdym razem po uruchomieniu, jeśli włączysz *Sprawdź aktualizacje przy uruchomieniu aplikacji*. Nigdy nie instaluje się samodzielnie: naciskasz Aktualizuj, chyba że włączysz *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (wtedy sprawdzenie, które uruchomisz, zainstaluje to, co znajdzie).

Wszystko inne dzieje się tylko wtedy, gdy korzystasz z funkcji:

- **Wyszukiwanie** (tylko gdy je rozpoczniesz, z włączonymi silnikami): **twoje zdjęcie** (lub jego link, jeśli pochodzi z linku) trafia do tych silników: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (jego adres wyników, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Z *Wyszukaj z tego* jest to kopia zamiast twojego zdjęcia; z włączonym *Wyszukaj głębiej*, również odbita kopia i środkowa część twojego zdjęcia. Każdy otwiera się w ukrytym oknie w aplikacji i działa tak, jak w przeglądarce, z własnymi skryptami i plikami cookie; **pliki cookie są przechowywane tylko w pamięci i zapominane po zamknięciu aplikacji**. Silniki widzą twój adres IP, jak w przypadku każdego wyszukiwania.
- **Porównywanie:** zdjęcia na ich wynikach są pobierane w celu porównania z twoim; z włączonym *Sprawdź strony, na których się pojawia*, otwierane są również strony, do których prowadzą. Dla zdjęć na niektórych popularnych stronach (Twitter/X, Reddit, Imgur, Pinterest, linki do zdjęć Discorda, Wikimedia, Tumblr, Google/Blogger, Flickr, miniaturki YouTube, ArtStation, 9GAG) próbuje również pełny adres tej samej strony.
- **Sprawdzanie robotów:** jeśli silnik poprosi cię o udowodnienie, że nie jesteś robotem, aplikacja to zgłasza i możesz otworzyć jego okno, aby odpowiedzieć samodzielnie.
- **Zapisz / Kopiuj:** pobiera wybraną kopię, z miejsca, w którym się znajduje.
- **Sprawdzanie aktualizacji:** `github.com`: gdzie wskazuje adres „najnowszego wydania” tego repozytorium (czyli najnowsza wersja) oraz bezpośredni link do pobrania pliku po naciśnięciu Aktualizuj. GitHub nie liczy żadnego z nich do swojego limitu godzinowego; jeśli kiedykolwiek wyświetli się „za dużo”, aplikacja poinformuje cię, kiedy spróbować ponownie.
- **Otwórz stronę:** otwiera ją w twojej przeglądarce, tylko gdy na nią klikniesz.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który przechodzi przez nie. Obydwa to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego.

To kompletna lista adresów w kodzie. Nie ma konta, reklam, analityki ani serwera logów.

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, w jej własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: wiersz poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (wykonuje zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna jest już otwarta): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją i prośbą o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdzenie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku i link do skanu VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie ma adresu do wysyłania logów ani raportów.
- **Skompiluj samodzielnie:** rozwidl repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają jej ustawienia i historię wyszukiwania, jeśli ją włączyłeś. **Zapisane pliki pozostają** chyba, że zaznaczysz poniższe pole.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje pytanie jeszcze raz i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Zresetuj aplikację** opróżnia jej folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa jej foldery `Settings` i `bin`, skróty oraz uruchamianie wraz z Windows (Linux: przy logowaniu), a następnie informuje
  o lokalizacji pliku .exe (zostanie usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
  **Zapisane kopie pozostają**, chyba że zaznaczysz **Usuń również moje zapisane pliki (N plików, X MB)** (domyślnie odznaczone). Folder wybrany przez Ciebie zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nic w nim nie zostanie.

**Ręcznie:**

**Windows:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenFinder.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenFinder`
(jej folder `Files` zawiera to, co zapisałeś: zachowaj go, jeśli chcesz). Jeśli włączyłeś *Uruchom z Windows*, wyłącz go najpierw.

**Linux:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenFinder.AppImage`, a następnie `~/aGolden/aGoldenFinder`. Jeśli włączyłeś *Uruchamiaj przy logowaniu*,
wyłącz go najpierw (lub usuń jego plik w `~/.config/autostart`).

## Notes

- Windows 10 / 11 (64-bit) i Linux (64-bit). Jeszcze nie ma wersji na Androida.
- Wyszukiwarki mają własne warunki użytkowania; aplikacja otwiera ich normalne strony internetowe, tak jak Ty. Ich strony mogą się zmieniać, co może spowodować, że jedna z nich przestanie działać do czasu aktualizacji aplikacji; aplikacja wtedy o tym informuje.
- Projekt hobbystyczny, dostarczany w takim stanie, w jakim jest, bez gwarancji.
- Znalazłeś błąd? [Zgłoś problem](../../issues/new/choose) (nie podawaj w nim danych osobowych). Problem z bezpieczeństwem? Zobacz [SECURITY.md](.github/SECURITY.md).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każda wersja zawiera również listę plików zmienionych od poprzedniej, z linkiem do porównania linia po linii.

## Licence

[MIT](LICENSE).

## About

Znajdź największą, najostrzejszą kopię obrazu w sieci, korzystając z wybranych przez Ciebie wyszukiwarek graficznych. Windows i Linux. Bez konta, bez śledzenia.
