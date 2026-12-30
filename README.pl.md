<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Podaj mu obraz (repost, zrzut ekranu, wycinek, edytowaną kopię), a on znajdzie największą i najostrzejszą kopię w internecie. Dla Windows i Linux.

Darmowy i open source. Pliki do pobrania są budowane z kodu w tym repozytorium przez GitHub, a możesz to sam sprawdzić (zobacz [Sprawdzenie samodzielnie](#checking-it-yourself)).

## Języki

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Wszystkie oprócz angielskiego zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie
sprawdzone: kilka linijek może pozostać po angielsku lub brzmieć nieco sztywno. Poprawki są mile widziane (otwórz problem).

Aplikacja otwiera się w języku urządzenia, jeśli jest dostępny, w przeciwnym razie po angielsku. **Ustawienia → Język** pozwala go zmienić w dowolnym momencie: to zwijane menu z polem wyszukiwania, w którym każdy język jest zapisany pod własną nazwą. Wszystkie teksty znajdują się bezpośrednio w aplikacji (`web/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): ludzki mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): ludzki mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): ludzki mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): ludzki mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Szukaj"></a><br><b>Szukaj</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Ustawienia (każdy element wyłączony)"></a><br><b>Ustawienia (każdy element wyłączony)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Historia (wyłączone na początku)"></a><br><b>Historia (wyłączone na początku)</b></td><td></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają interfejs aplikacji stworzony na podstawie tego kodu (mała etykieta *Web* obok nazwy to tryb podglądu, w którym zostały wykonane). Zrzut wyników wyszukiwania celowo pominięto: pokazałby zdjęcia innych osób.</sub>

## Pierwsze uruchomienie

Przy pierwszym otwarciu (oraz po aktualizacji) krótki **Start setup** przeprowadza przez wszystkie ustawienia: ścieżka kroków, po której można się przemieszczać, ustawienia każdego kroku jako duże karty z informacją o wprowadzonych zmianach oraz przyciskiem **Undo**, a przyciski Back i Next są zawsze widoczne; jeśli zostanie zamknięty w połowie, otworzy się ponownie na tym samym kroku. Nic się nie zmienia, dopóki sam tego nie zmienisz; **Keep everything and start** pozostawia wszystko bez zmian, a Ustawienia → Start setup → **Run the start setup again** wyświetla go ponownie. **Bring settings from another aGolden app** (wyłączone, wyświetlane tylko wtedy, gdy inna aplikacja aGolden na tym komputerze zapisała swoje wybory) kopiuje motyw, język, pasek aGoldenHub oraz przełączniki okien z tej aplikacji. **Ask before quitting** (Ustawienia, wyłączone) sprawia, że X i Quit najpierw pytają.

Aby wyszukiwać, należy włączyć dwie rzeczy: **Ustawienia → AI/Internet → Internet** (wyłączone na początku) oraz co najmniej jedną wyszukiwarkę w **Ustawienia → Gdzie szukać** (brak na początku).

## Co robi

- **Podaj obraz:** repost, zrzut ekranu, wycinek lub edytowana kopia (wybierz plik, wklej, upuść go lub wklej link). Szuka **największej, najostrejjszej kopii** w sieci i wypisuje dopasowania, największe na początku, wraz z informacją, o ile więcej pikseli ma każda z nich w porównaniu z Twoją. **Wiele obrazów lub cały folder** czekają w kolejce i są wyszukiwane jeden po drugim. Naciśnij podgląd swojego obrazu lub kopii, aby zobaczyć go w większym rozmiarze.
- **Ekran Szukaj:** w szerokim oknie silniki i przełączniki *Jak szukać* znajdują się po lewej stronie, strefa upuszczania z opisem działania w środku, a Twoje ostatnie wyszukiwania po prawej (tylko gdy Historia jest włączona).
- **Porównaj:** Twój obraz nałożony na znalezioną kopię, rozdzielony uchwytem, który przeciągasz; kółko myszy powiększa oba jednocześnie. **Porównaj, pełne okno** dla najlepszej kopii, **Porównaj** pod każdą kopią.
- **Skąd pochodzi:** gdy *Sprawdź strony, na których się wyświetla* jest włączone, najlepsza kopia pokazuje **najwcześniejszy post** (najwcześniejsza strona, która podaje datę) i **prawdopodobnego autora** (nazwę podaną przez tę stronę). Pochodzą one ze stron: najwcześniejsza znaleziona strona nie zawsze jest pierwszym postem.
- **Preferuj kopie bez znaku wodnego lub ramki (opcjonalnie, wyłączona):** kopie są porównywane ze sobą; ta, która pasuje do innych wszędzie, otrzymuje znacznik **Czysta** i jest wybierana pierwsza, ta z logo, dodanym tekstem lub ramką otrzymuje znacznik **Znak?** (nigdy nie jest ukrywana). Wymaga co najmniej trzech kopii i może się mylić.
- **Biblioteka:** **Zachowaj w Bibliotece** zapisuje kopię do Twojego folderu i wypisuje ją w zakładce Biblioteka wraz ze źródłem, tylko na tym urządzeniu (do 400 obrazów). Foldery wewnątrz Biblioteki (etykiety: pliki pozostają tam, gdzie zostały zapisane), pole wyszukiwania i sortowanie; dla każdego obrazu: zmiana nazwy, otwarcie strony źródłowej, **Szukaj większego**, przeniesienie do folderu, usunięcie (plik pozostaje). *Zachowaj najlepszą kopię w Bibliotece po zakończeniu wyszukiwania* (Ustawienia → Zapisywanie) jest opcjonalne (wyłączone).
- **Schowek i kliknięcie prawym przyciskiem (opcjonalnie, oba wyłączone):** **Zaproponuj wyszukiwanie, gdy skopiuję obraz**: gdy przywrócisz aplikację na pierwszy plan, a schowek zawiera obraz, pojawi się linia proponująca jego wyszukanie (schowek jest odczytywany tylko wtedy i nic nie jest wyszukiwane, dopóki nie naciśniesz). **„Znajdź największe za pomocą aGoldenFinder” w menu kontekstowym Windows** (Windows) dodaje jedną linię do menu plików obrazów, po oknie wyskakującym, które wyjaśnia, co robi. Obraz przekazany w ten sposób lub upuszczony na plik aplikacji jest wyszukiwany.
- **✨ Przewidywanie AI (opcjonalnie, wyłączone; Ustawienia → AI/Internet zaczyna się od Wyłączone):** wybrany przez Ciebie AI patrzy na małą kopię Twojego obrazu, mówi, czym jest i skąd pochodzi, a jego słowa są wyszukiwane również na Bing Images: często znajduje to oryginał. Kto odpowiada, to Twoja decyzja: **Claude** (Twoje własne klucze, `api.anthropic.com`), **OpenRouter** (Twoje własne klucze, `openrouter.ai`; darmowe modele są uruchamiane przez dostawców, którzy mogą przechowywać to, co wysyłasz, a karta to wskazuje), **Inna usługa** (dowolny adres i klucz zgodny z OpenAI, które wpiszesz) lub **Na tym PC (Ollama)** (`127.0.0.1:11434`: nic nie opuszcza Twojego komputera). Można zaznaczyć kilka: każdy ✨ pyta wtedy, który odpowiada. Każda karta wskazuje, dokąd idą dane i co jest wysyłane.
- **Silniki wyszukiwania, które wybierasz:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu i Sogou (Baidu i Sogou mają własny indeks: strony z tapetami i reposty, których inne nigdy nie wypisują). **Żaden nie jest włączony na początku**: wybierz je w *Ustawienia → Gdzie szukać*.
- **Podczas wyszukiwania, Spróbuj też + <silnik>** obok wyników silników uruchamia jeden silnik, który wyłączyłeś, tylko dla tego wyszukiwania.
- **Filtry nad znalezionymi kopiami:** *Pokaż* (Wszystkie, Ten sam obraz, Szersze (nieprzycięte), Edytowane kopie), *Rozmiar* (Dowolny, Większy niż Twój, 2× lub więcej, 4× lub więcej), *Typ* (JPG, PNG, WEBP… z tego, co zostało znalezione) i *Sortuj* (Największe na początku, Najbliższe dopasowanie, Według strony). Filtr tylko ukrywa: tytuł mówi, ile jest wyświetlanych, a **Wyczyść filtry** przywraca je wszystkie. Filtry trwają do zamknięcia aplikacji; sortowanie jest zapamiętywane na tym urządzeniu.
- **Ukryj stronę:** pod każdą kopią, **Ukryj <strona>** ukrywa każdą kopię z tej strony, teraz i w późniejszych wyszukiwaniach (lista jest przechowywana w ustawieniach aplikacji na tym urządzeniu). *Ustawienia → Ukryte strony* wypisuje je; naciśnij jedną, aby ponownie ją pokazać.
- **Szukaj głębiej:** **Szukaj ponownie od tej** (przy największej kopii) i **Szukaj od tej** (pod każdą kopią) wyszukują tę kopię zamiast Twojego obrazu, z silnikami, które włączyłeś. *Ustawienia → Szukaj głębiej → Szukaj też kopii lustrzanej* i *Szukaj też jego środkowej części* (oba wyłączone) pytają każdy silnik ponownie z Twoim obrazem odwróconym oraz z jego środkową częścią 70 %: jedno dodatkowe wyszukiwanie na każdy silnik, więc trwa to dłużej i kontrole robotów pojawiają się wcześniej.
- **Jak szukać (opcjonalnie, wyłączone):** sprawdź strony, na których się wyświetla, włącz dopasowania przycięte i edytowane, pokaż też mniejsze kopie, rozpocznij wyszukiwanie, gdy tylko upuszczony zostanie obraz; *Jak daleko szukać*: Szybki, Normalny lub Głębokie.
- **Następnie:** **Zapisz** kopię (do `C:\Users\<you>\aGolden\aGoldenFinder\Files` na Windows, `~/aGolden/aGoldenFinder/Files` na Linux), zachowaj ją w Bibliotece, skopiuj ją, skopiuj jej link lub otwórz stronę, z której pochodzi. *Zapisz najlepszą automatycznie po zakończeniu wyszukiwania* jest opcjonalne (wyłączone).
- **Szczere odpowiedzi:** jeśli silnik odmówi wyszukiwania, poprosi o kontrolę robota lub będzie niedostępny, aplikacja to powie (na przykład *„TinEye odmówił wyszukiwania (błąd 405)”*), nigdy „nic nie znaleziono”.
- **Historia (opcjonalnie, wyłączona):** *Zachowaj historię wyszukiwań*: ostatnie 25 obrazów, które wyszukałeś, wraz z największą znalezioną kopią, tylko na tym urządzeniu. Wyłączone: nic nie jest przechowywane po wyszukiwaniu. Wyłączenie pyta, czy usunąć to, co już zostało zachowane.
- **Aktualizacje:** *Sprawdź aktualizacje* (przycisk u góry) otwiera ekran z każdym krokiem; to, co dzieje się teraz, pozostaje u góry. Pobieranie aktualizacji, które jest przerwane, nie jest programem lub nie mieści się na pełnym dysku, jest odrzucane i mówi dlaczego. *Sprawdzaj aktualizacje przy uruchomieniu aplikacji* i *Instaluj od razu, gdy naciśniesz Sprawdź aktualizacje* (Ustawienia → Aktualizacje) są opcjonalne (wyłączone).
- **Twój wygląd:** motywy Jasny, Ciemny i AMOLED, rozmiar tekstu, ruch, opcje zasobnika i *Uruchamiaj z Windows* (Linux: *Uruchamiaj, gdy się zaloguję*), wszystkie wyłączone. Na Linux ikona zasobnika wymaga wsparcia AppIndicator (na GNOME, rozszerzenie). Zakładki (Szukaj, Biblioteka, Historia) znajdują się w górnym wierszu obok nazwy, Ustawienia po prawej. Rozmiar tekstu to rzeczywisty zoom okna: przy 150% lub 200% górny wiersz pozostaje jednym wierszem (własne elementy aplikacji skracają się najpierw, a następnie Sprawdź aktualizacje i Ustawienia stają się ikonami), a okna wyskakujące i komunikaty pozostają wewnątrz okna.
- **Ekrany dotykowe:** przesuwaj w lewo lub w prawo, aby zmieniać zakładki.

**Wszystko zaczyna się w stanie wyłączonym.** Każda wyszukiwarka i każdy przełącznik w Ustawieniach jest wyłączony przy pierwszym otwarciu aplikacji, **Internet** (Ustawienia → AI/Internet) jest wyłączony, a **Kto odpowiada ✨** ustawione jest na **Wyłączone**, a aplikacja nie łączy się z internetem, dopóki nie włączysz Internetu i nie rozpoczniesz wyszukiwania, lub nie naciśniesz *Sprawdź aktualizacje*. Motyw podąża za ustawieniem jasnego / ciemnego trybu urządzenia, dopóki nie wybierzesz własnego.

## Ustawienia

- **W szerokim oknie** Ustawienia to tablica: każda grupa to karta, w 2 lub 3 kolumnach, **AI/Internet** na początku, jedno pole wyszukiwania u góry (znajduje też podobne elementy), a Aktualizacje i Strefa niebezpieczna na dole. **Gdzie jest aplikacja** pokazuje .exe (AppImage) z przyciskami **Pokaż** i **Przenieś…** (Start z Windows i skróty podążają za nim).
- **AI/Internet:** **Internet** jest domyślnie wyłączony. Gdy jest wyłączony, nic w aplikacji nie łączy się z internetem, poza sprawdzaniem aktualizacji (mają one własne przełączniki): brak wyszukiwania, brak linków, brak kopii zapasowej WebDAV, brak AI poza Na tym komputerze (Ollama). Wyłączenie najpierw wyświetla listę tego, co przestanie działać. **Kto odpowiada ✨** zaczyna od **Wyłączone** (brak przycisku ✨ w żadnym miejscu, nic nie jest wysyłane do AI).
- **Kopia zapasowa (opcjonalnie, wyłączone):** ikona zapisu obok Ustawień. Kopia ustawień aplikacji (twoje klucze tylko w kopii zabezpieczonej hasłem) trafia do wybranych przez Ciebie miejsc: **folder** (działają też foldery OneDrive, Google Drive lub Dropbox), **klucz USB** (kopiowane, gdy jest podłączony) lub **WebDAV / Nextcloud** (tylko gdy Internet jest włączony), przy każdej zmianie, raz dziennie lub tylko po naciśnięciu. **Zabezpiecz hasłem** szyfruje kopię (AES-256-GCM, klucz z hasła za pomocą scrypt); **Porównaj** pokazuje, co zmieni kopia, a **Przywróć** ją przywraca (zapisywane są tylko własne nazwy ustawień aplikacji). Kopie są przechowywane w `C:\Users\<you>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) i w wybranych przez Ciebie miejscach.
- **Dzienniki:** aplikacja prowadzi krótką listę własnych błędów tylko na tym komputerze (`Settings\logs\errors.txt`, maksymalnie 512 KB, zachowywany jeden starszy plik; Reset czyści go). Nic nie jest wysyłane. **Eksportuj moje dzienniki** zapisuje kopię z wcześniej usuniętymi danymi osobowymi (twoja nazwa użytkownika, nazwa tego komputera, twój folder domowy, adresy e-mail i internetowe, klucze) i pokazuje ją przed zapisaniem.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenFinder.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Uruchom go. Nie ma nic do instalacji.
3. Plik nie jest podpisany cyfrowo (to kosztuje co roku), więc Windows może wyświetlić komunikat *"Windows chronił Twój komputer"*: kliknij **Więcej informacji → Uruchom mimo to**. Aby mieć pewność, że plik został naprawdę skompilowany z tego kodu, zobacz [Sprawdź to samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenFinder.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Umożliw jego uruchomienie: kliknij prawym przyciskiem myszy → Właściwości → *Zezwól na wykonywanie pliku jako programu*, lub użyj polecenia `chmod +x aGoldenFinder.AppImage`.
3. Otwórz go. Nie wymaga instalacji ani uprawnień administratora. Jeśli się nie otworzy, uruchom go z terminala, aby sprawdzić przyczynę; niektóre systemy wymagają FUSE 2 dla plików AppImage (Ubuntu 24.04 lub nowsze: `sudo apt install libfuse2t64`).

Wersja na Androida nie jest jeszcze dostępna. Możesz ją zainstalować z [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), gdy tylko zostanie tam dodana.

Plik .exe i plik AppImage działają z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: dane zapisywane przez aplikację znajdują się
w jej własnym folderze (patrz [Gdzie aplikacja przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze Twojego konta Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (jej ustawienia, lista Biblioteki z małym podglądem każdego obrazu, Twoje klucze AI, jeśli je dodasz, zaszyfrowane, `logs` z jej własnymi błędami; Twoja historia wyszukiwań tylko, jeśli ją włączysz), `Files` (kopie, które zapisujesz lub przechowujesz w Bibliotece, chyba że wybierzesz inny folder), `Backups` (tylko jeśli używasz Backup) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (weryfikowany pod kątem jego
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na wspólnym komputerze ma własne.
- **Linux:** to samo, w `~/aGolden/aGoldenFinder`.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenosić w dowolnym momencie: nic nie zależy od jego lokalizacji. Nigdy
  nie przesuwa się sam.
- **Przechodzenie z wcześniejszej wersji:** jej ustawienia są przenoszone tutaj jednorazowo z `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  stary folder jest usuwany dopiero po sprawdzeniu kopii. Folder plików używany przez wcześniejszą wersję, który nadal zawiera
  pliki, nadal jest używany (nic nie przesuwa się samo).
- **Klucze i hasła (Twoje klucze AI oraz hasła WebDAV i Backup) są przechowywane w formie zaszyfrowanej:** na Windows z własną ochroną Windows dla Twojego konta (DPAPI), na Linux w
  systemowym schowku kluczy (bez schowka kluczy: tylko podczas działania aplikacji, więc ponownie je wprowadzisz za następnym razem).

**Ustawienia → Zmień…** wybiera inny folder; **Użyj domyślnego** wraca do poprzedniego. Gdy zmienisz lokalizację, aplikacja zapyta, czy przenieść to, co już jest zapisane: nic nie jest przenoszone z folderu, który wybrałeś (tylko z jej własnego folderu Files); wszystko inne w tym folderze zostaje, a jeśli nie ma niczego własnego, nie ma pytania. Ustawienia → **Folder tej aplikacji** → **Otwórz** pokazuje folder własny aplikacji, a **Gdzie znajduje się aplikacja** → **Pokaż** pokazuje sam plik .exe (AppImage); **Przenieś…** kopiuje go do wybranego folderu i uruchamia stamtąd (Uruchamianie z Windows i Twoje skróty do niego go podążają; stary plik jest usuwany, gdy nowy się uruchomi; jego ustawienia i pliki zostają tam, gdzie były).

## Czego dotyka na Twoim komputerze

### Windows
| | |
|---|---|
| **Reads** | Obrazy, które mu przekazujesz (także jeden przekazany przez pozycję menu kontekstowego lub upuszczony na pliku aplikacji). Schowek tylko wtedy, gdy naciśniesz Wklej, lub gdy przywołasz aplikację na pierwszy plan z włączoną opcją *Zaproponuj wyszukiwanie, gdy skopiuję obraz*. W konfiguracji startowej plik `Settings\look.json` innych aplikacji aGolden na tym komputerze (motyw, język, pasek aGoldenHub, przełączniki okien), wyłącznie w celu zaoferowania **Przenieś ustawienia z innej aplikacji aGolden**. Nic więcej z Twoich danych. |
| **Notes from aGoldenHub** | Podczas działania aplikacji co około pół sekundy sprawdza dwa małe pliki notatek we własnym folderze `Settings`: `quit.txt`, pozostawiony przez [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) przed aktualizacją, odinstalowaniem lub zamknięciem aplikacji, lub przez drugi egzemplarz tej aplikacji, gdy wybierzesz jej **Wymuś zamknięcie** (otwarty egzemplarz zamyka się wtedy normalnie), oraz `raise.txt`, pozostawiony przez aGoldenHub, gdy klikniesz aplikację tam, gdy jest już otwarta (przychodzi na pierwszy plan). Aplikacja usuwa notatkę i nic z niej nie odczytuje; usuwa również pozostałą notatkę przy starcie. Nic nie jest wysyłane online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (ustawienia, lista Biblioteki, Twoje klucze AI zaszyfrowane, `logs\errors.txt` oraz `look.json` z motywem, językiem, paskiem aGoldenHub i przełącznikami okien tej aplikacji, aby konfiguracja startowa innej aplikacji aGolden mogła je zaoferować; Twoja historia tylko, jeśli ją włączysz), kopie, które zapisujesz lub przechowujesz w `C:\Users\<you>\aGolden\aGoldenFinder\Files` (lub w wybranym przez Ciebie folderze), oraz kopie Backup w `Backups` i w wybranych przez Ciebie miejscach (tylko jeśli włączysz Backup). Podczas instalowania wybranej aktualizacji: nowy `.exe` obok starego, podmieniony na miejscu. |
| **Changes to Windows** | Tylko jeśli włączysz *Uruchamiaj z Windows*: jeden wpis na liście uruchamiania użytkownika (Menedżer zadań → Aplikacje uruchamiane), usuwany, gdy wyłączysz opcję. Tylko jeśli włączysz pozycję menu kontekstowego: jeden klucz w części rejestru Twojego własnego użytkownika (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), zapisany za pomocą własnego `reg.exe` systemu Windows i usuwany, gdy wyłączysz opcję, zresetujesz lub odinstalujesz; jeśli przeniesiesz .exe, wpis go podąży. |
| **Administrator rights** | Nigdy nie są wymagane. |

### Linux
| | |
|---|---|
| **Reads** | Obrazy, które mu dostarczasz (oraz jeden upuszczony na plik aplikacji). Schowek tylko wtedy, gdy naciśniesz Wklej, lub gdy przywrócisz aplikację na pierwszy plan z włączoną opcją *Zaproponuj wyszukiwanie, gdy skopiuję obraz*. W konfiguracji startowej plik `Settings/look.json` innych aplikacji aGolden na tym komputerze, wyłącznie w celu zaoferowania **Przenieś ustawienia z innej aplikacji aGolden**. Nic więcej z Twoich danych. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (ustawienia, lista Biblioteki, Twoje klucze AI w systemowym schowku kluczy, `logs/errors.txt`, `look.json`; Twoja historia tylko, jeśli ją włączysz), kopie, które zapisujesz lub przechowujesz w `~/aGolden/aGoldenFinder/Files` (lub w wybranym folderze), oraz kopie Backup w `Backups` i w wybranych przez Ciebie miejscach (tylko jeśli włączysz Backup). Podczas instalacji wybranej aktualizacji: nowy plik `.AppImage` jest pobierany obok uruchamianego i nadpisywany nad nim. |
| **Changes to your system** | Tylko jeśli włączysz *Uruchamiaj przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu tej opcji. |
| **Administrator rights** | Nigdy nie są wymagane. |

## Co wysyła przez internet

**Samo w sobie:** nic. Nic nie jest pobierane z internetu przy uruchomieniu (sprawdzanie pisowni jest wyłączone). Sprawdza aktualizacje tylko wtedy, gdy naciśniesz *Sprawdzaj aktualizacje*, lub za każdym razem przy uruchomieniu, jeśli włączysz *Sprawdzaj aktualizacje przy uruchomieniu aplikacji*. Nigdy nie instaluje sam: naciśniesz *Aktualizuj*, chyba że włączysz *Instaluj od razu, gdy naciśniesz Sprawdź aktualizacje* (wtedy sprawdzenie, które uruchomisz, zainstaluje to, co znajdzie).

**Ustawienia → AI/Internet → Internet jest domyślnie wyłączony.** Gdy jest wyłączony, nic w aplikacji nie łączy się z internetem, poza sprawdzaniem aktualizacji (mają one własne przełączniki): wyszukiwanie, wklejony link, kopia zapasowa WebDAV i każda AI poza *Na tym PC (Ollama)* są odrzucane z komunikatem wyjaśniającym dlaczego. Wyłączenie tego najpierw wyświetla listę tego, co przestaje działać.

**Nigdy Twój własny komputer ani domowa sieć:** przed pobraniem obrazu lub strony przez aplikację, każdy adres, do którego wskazuje nazwa, jest sprawdzany, również po każdym przekierowaniu, a adresy na tym komputerze lub w Twojej domowej sieci są odrzucane.

Wszystko inne dzieje się tylko wtedy, gdy Internet jest włączony i używasz danej funkcji:

- **Wyszukiwanie** (tylko gdy je rozpoczynasz, z silnikami, które włączyłeś): **twoje zdjęcie** (lub jego link, jeśli pochodziło z linku) jest wysyłane do tych silników: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (adres jego wyników, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. W przypadku *Wyszukaj z tego* to ta kopia jest wysyłana zamiast twojego zdjęcia; przy włączonym *Szukaj głębiej* również odwrócona kopia i środkowa część twojego zdjęcia. Każdy otwiera się w swoim ukrytym oknie wewnątrz aplikacji i działa tak, jak w przeglądarce, z własnymi skryptami i ciasteczkami; **ciasteczka są przechowywane wyłącznie w pamięci i zapomniane po zamknięciu aplikacji**. Silniki widzą twój adres IP, jak przy dowolnym wyszukiwaniu.
- **Porównywanie:** zdjęcia z ich wyników są pobierane, aby porównać je z twoim; przy włączonym *Sprawdź strony, na których się wyświetla*, otwierane są również strony, do których prowadzą. Dla zdjęć z niektórych znanych stron (Twitter/X, Reddit, Imgur, Pinterest, linki do zdjęć Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniatury YouTube, ArtStation, 9GAG) aplikacja próbuje również pełnowymiarowego adresu tego samego serwisu.
- **Sprawdzenia robotów:** jeśli silnik poprosi cię o potwierdzenie, że nie jesteś robotem, aplikacja o tym poinformuje, a ty możesz otworzyć jego okno, aby odpowiedzieć samodzielnie.
- **Zapisz / Kopiuj / Zachowaj w Bibliotece:** pobiera wybraną kopię z miejsca, w którym się znajduje. Kliknięcie podglądu kopii ładuje ją w pełnym rozmiarze również z tego miejsca. **Szukaj większego** w Bibliotece to nowe wyszukiwanie, z silnikami, które włączyłeś.
- **✨ Przewidywanie AI** (tylko gdy wybrałeś AI i włączyłeś przewidywanie): mała kopia twojego zdjęcia jest wysyłana do wybranej przez ciebie AI, z twoim własnym kluczem: **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Inna usługa** adres, który wpisałeś; w przypadku **Na tym PC (Ollama)** (`127.0.0.1:11434`) nigdy nie opuszcza twojego komputera. Słowa, którymi odpowiada, są następnie wyszukiwane w Bing Images (`www.bing.com`), nawet jeśli Bing nie jest jednym z twoich silników.
- **Kopia zapasowa do WebDAV / Nextcloud** (tylko jeśli dodasz to miejsce i Internet jest włączony): kopia ustawień jest wysyłana na adres, który wpisałeś, z nazwą użytkownika i hasłem aplikacji, które podałeś.
- **Sprawdzanie aktualizacji:** `github.com`: adres „najnowszej wersji” tego repozytorium (to jest najnowsza wersja) oraz zwykły link do pobrania pliku, gdy naciśniesz Aktualizuj. GitHub nie nalicza żadnego z nich do godzinowego limitu; jeśli kiedykolwiek wyświetli „za dużo”, aplikacja poda ci czas, po którym możesz spróbować ponownie.
- **Otwórz stronę:** otwiera ją w twojej przeglądarce, tylko gdy na nią klikniesz.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z innych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który umożliwia przełączanie się między nimi. Oba elementy to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego z nich.

To pełna lista adresów w kodzie. Nie ma konta, reklam, analityki ani serwera logów.

## Okna wyskakujące i okna poleceń

Każde pytanie i komunikat to własne okno aplikacji, w jej własnym stylu. Okno poleceń pojawia się tylko w dwóch przypadkach, a wcześniej okno w aplikacji informuje o tym, co się stanie: podczas instalowania aktualizacji (**Aktualizuj do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu, gdy naciśnię Check for updates**: własne okno poleceń Windowsa czeka na zamknięcie aplikacji, zastępuje starą wersję .exe nową, ponownie otwiera aplikację i zamyka się) oraz dla **Reset the app** / **Uninstall** w strefie Danger zone (zadanie kończy się po zamknięciu aplikacji).

**Bez okna (Windows):** Własne narzędzie `reg.exe` systemu Windows, uruchamiane jednorazowo przy starcie aplikacji, aby odczytać, czy wpis w menu kontekstowym istnieje (oraz, jeśli przesunięto plik .exe, aby wskazać nowe miejsce), oraz przy włączaniu lub wyłączaniu tego wpisu. Nic innego nie jest uruchamiane.

**Wymuszone zamknięcie** (oferowane, gdy otwierasz drugi egzemplarz, podczas gdy jeden jest już otwarty): jeśli otwarty egzemplarz działa jako administrator, a Windows odmawia jego zamknięcia, pojawi się okno pop-up informujące o tym i najpierw zadające pytanie. Dopiero po wybraniu **Tak** aplikacja uruchomi Windows PowerShell jednokrotnie, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetli własne pytanie) i zamknąć ten egzemplarz; nic innego nie zostanie uruchomione. **Nie** pozostawia wszystko bez zmian.

Pytanie **Wyjść …?** (wyświetlane, gdy **Pytaj przed wyjściem** jest włączone) ma pole **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Wyjdź** wyłącza **Pytaj przed wyjściem**, a Ustawienia włączają je ponownie. Żadne inne okno nie ma takiego pola; Strefa niebezpieczna oraz wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdź to samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `web/`).
- **Budowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na własnych maszynach GitHub (Windows i Linux); nic nie jest przesyłane ręcznie. Każda wersja zawiera nazwę commita i link do dokładnego buildu.
- **Podpisane poświadczenia:** GitHub podpisuje rekord, który build utworzył każdy plik. Z użyciem [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera listę plików z ich sumami kontrolnymi SHA-256 oraz linkami do skanów w VirusTotal (około 70 silników antywirusowych).
- **Brak serwera logów:** aplikacja nie ma adresu, na który wysyłałaby dzienniki lub raporty. Własna lista błędów pozostaje na tym komputerze (Ustawienia → Dzienniki).
- **Zbuduj sam:** sklonuj repozytorium i uruchom workflow *Build apps*, albo na swoim PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Usuwanie

> ⚠️ **Reset the app** and **Uninstall** nie można cofnąć: usuwają one ustawienia, listę z Library, Twoje klucze AI, dziennik błędów oraz historię wyszukiwania, jeśli ją włączyłeś. **Zapisane pliki pozostają** (tak jak zdjęcia, które zachowałeś w Library), chyba że zaznaczysz pole poniżej, a także kopie z Backup (`Backups` oraz wybrane przez Ciebie lokalizacje): usuń je samodzielnie, jeśli chcesz, aby zniknęły.

**Z aplikacji:** Ustawienia → **Danger zone** (ciemnoczerwony, zwinięty, dopóki go nie rozwiniesz). Naciśnij przycisk 3 razy, a następnie aplikacja
zapyta ponownie i pokaże dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Reset the app** opróżnia folder `Settings` i otwiera go ponownie. Usuwa również wpis z menu kontekstowego i wyłącza uruchamianie z Windows.
- **Uninstall** usuwa foldery `Settings` i `bin`, skróty, wpis z menu kontekstowego oraz uruchamianie z Windows (Linux: przy logowaniu), a następnie informuje Cię,
gdzie znajduje się plik .exe (zostanie on usunięty tylko wtedy, gdy znajduje się w folderze aplikacji; w przeciwnym razie usuń go samodzielnie).
**Zapisane kopie pozostają**, chyba że zaznaczysz **Also delete my saved files (N files, X MB)** (domyślnie niezaznaczone). Folder, który wybrałeś
samodzielnie, zawsze pozostaje. Folder aplikacji zostanie usunięty tylko wtedy, gdy nie będzie w nim niczego.

**Ręcznie:**

**Windows:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenFinder.exe` z dowolnego miejsca, w którym go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenFinder`
(folder `Files` zawiera zapisane pliki, a `Backups` kopie z Backup: zachowaj je, jeśli chcesz). Jeśli włączyłeś *Start with Windows* lub wpis w menu kontekstowym, najpierw je wyłącz.

**Linux:** Zamknij aplikację (także z zasobnika systemowego) i usuń `aGoldenFinder.AppImage`, a następnie `~/aGolden/aGoldenFinder`. Jeśli włączyłeś *Start when I sign in*,
najpierw go wyłącz (albo usuń jego plik w `~/.config/autostart`).

## Uwagi

- Windows 10 / 11 (64-bit) i Linux (64-bit). Brak wersji na Androida.
- Silniki wyszukiwania mają własne warunki korzystania; aplikacja otwiera ich zwykłe strony internetowe, w ten sam sposób, w jaki byś to zrobił. Ich strony mogą się zmieniać, co może uniemożliwić działanie jednego z nich do czasu aktualizacji aplikacji; aplikacja informuje o tym.
- Projekt hobbystyczny, dostarczany „jaki jest”, bez gwarancji.
- Znalazłeś błąd? [Otwórz zgłoszenie](../../issues/new/choose) (nie umieszczaj w nim danych osobowych). Problem bezpieczeństwa? Zobacz [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każde wydanie zawiera również listę plików zmienionych od poprzedniego wydania, wraz z linkiem do porównania wiersz po wierszu.

## Licencja

[MIT](LICENSE).

## O aplikacji

Znajdź największe, najostrejsze kopie obrazu w sieci, korzystając z wybranych przez Ciebie silników wyszukiwania odwróconego. Windows i Linux. Bez konta, bez śledzenia.
