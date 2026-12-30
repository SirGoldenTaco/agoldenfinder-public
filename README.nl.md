<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Geef het een afbeelding (een repost, een screenshot, een uitsnede, een bewerkt exemplaar) en het vindt de grootste en scherpste kopie op het web. Voor Windows en Linux.

Gratis en open source. De downloads worden gebouwd vanuit de code in deze repository door GitHub, en dat kun je zelf controleren (zie [Zelf controleren](#checking-it-yourself)).

## Talen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Alle talen behalengels zijn vertaald met een lokaal AI-model en vervolgens
gecontroleerd: enkele regels kunnen in het Engels blijven of wat stijf klinken. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt vouwen, met een zoekvak, waarbij elke taal in zijn eigen naam is geschreven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en er wordt niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Zoek"></a><br><b>Zoek</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Instellingen (allemaal uit)"></a><br><b>Instellingen (allemaal uit)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Geschiedenis (uit bij het opstarten)"></a><br><b>Geschiedenis (uit bij het opstarten)</b></td><td></td></tr>
</table>

<sub>De schermafbeeldingen zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web*-label naast de naam is de voorbeeldmodus waarin ze zijn gemaakt). Er is opzettelijk geen schermafbeelding van zoekresultaten: die zouden foto's van andere mensen tonen.</sub>

## Eerste start

De eerste keer dat je het opent (en een keer na een update), loopt een korte **Start setup** alle instellingen door: een pad van stappen waar je doorheen kunt springen, met de instellingen van elke stap als grote kaarten met wat je hebt gewijzigd en **Ongedaan maken**, Terug en Volgende altijd zichtbaar; als je het halverwege sluit, opent het opnieuw bij dezelfde stap. Er verandert niets tenzij jij iets wijzigt; **Alles behouden en starten** laat alles zoals het is, en Instellingen → Start setup → **Start setup opnieuw uitvoeren** toont het opnieuw. **Instellingen overnemen uit een andere aGolden-app** (uit, alleen zichtbaar wanneer een andere aGolden-app op deze computer zijn keuzes heeft opgeslagen) kopieert het thema, de taal, de aGoldenHub-balk en de vensterschakelaars van die app. **Vragen voor afsluiten** (Instellingen, uit) zorgt ervoor dat het X-icoon en Afsluiten eerst vragen.

Om te zoeken, moeten twee dingen ingeschakeld zijn: **Instellingen → AI/Internet → Internet** (in eerste instantie uit) en minstens één engine in **Instellingen → Waar zoeken** (in eerste instantie geen).

## Wat het doet

- **Geef het een afbeelding:** een repost, een screenshot, een uitsnede of een bewerkt exemplaar (kies een bestand, plak, sleep erheen of plak een link). Het zoekt naar het **grootste, scherpste exemplaar** op het web en toont een lijst met wat overeenkomt, grootste eerst, met hoeveel pixels meer elk heeft dan de jouwe. **Meerdere afbeeldingen of een hele map** wachten in een wachtrij en worden één voor één doorzocht. Druk op de voorvertoning van je afbeelding, of op die van een exemplaar, om het groter te zien.
- **Het Zoek-scherm:** in een breed venster staan de zoekmachines en de *Hoe te zoeken*-schakelaars links, de dropzone in het midden met uitleg over hoe het werkt, en je laatste zoekopdrachten rechts (alleen wanneer Geschiedenis aan staat).
- **Vergelijken:** je afbeelding over een gevonden exemplaar heen, gesplitst door een handvat dat je versleept; het muiswiel zoomt beide tegelijk. **Vergelijken, volledig venster** op het beste exemplaar, **Vergelijken** onder elk exemplaar.
- **Waar het vandaan komt:** met *Bekijk de pagina's waarop het staat* aan, toont het beste exemplaar de **eerste post** (de oudste pagina die een datum geeft) en de **waarschijnlijke auteur** (de naam die die pagina geeft). Ze komen van de pagina's zelf: de oudste gevonden pagina is niet altijd de eerste post.
- **Voorkeur voor exemplaren zonder watermerk of rand (optioneel, uit):** de exemplaren worden met elkaar vergeleken; één dat overal met de anderen overeenkomt wordt gemarkeerd als **Schoon** en eerst gekozen, één met een logo, toegevoegde tekst of een kader wordt gemarkeerd als **Gemarkeerd?** (nooit verborgen). Het heeft minstens drie exemplaren nodig en kan onjuist zijn.
- **De Bibliotheek:** **Bewaar in de Bibliotheek** slaat een exemplaar op in je map en toont het in het Bibliotheek-tabblad met de oorsprong, alleen op dit apparaat (maximaal 400 afbeeldingen). Mappen binnen de Bibliotheek (labels: de bestanden blijven waar ze zijn opgeslagen), een zoekvak en sortering; bij elke afbeelding: hernoemen, de bronpagina openen, **Zoek naar een grotere**, verplaatsen naar een map, verwijderen (het bestand blijft). *Bewaar het beste exemplaar in de Bibliotheek wanneer de zoekopdracht eindigt* (Instellingen → Bezig met opslaan) is optioneel (uit).
- **Klembord en rechtermuisknop (optioneel, beide uit):** **Bied een zoekopdracht aan wanneer ik een afbeelding kopieer**: wanneer je de app naar voren brengt en het klembord een afbeelding bevat, biedt een regel aan om het op te zoeken (het klembord wordt dan pas gelezen, en er wordt niets doorzocht totdat je drukt). **"Zoek de grootste met aGoldenFinder" in het rechtermuismenu van Windows** (Windows) voegt een regel toe aan het menu van afbeeldingsbestanden, na een pop-up die uitlegt wat het doet. Een afbeelding die op die manier wordt overgedragen, of op het appbestand wordt gesleept, wordt opgezocht.
- **✨ AI's gok (optioneel, uit; Instellingen → AI/Internet begint op Uit):** de AI die je kiest kijkt naar een klein exemplaar van je afbeelding, zegt wat het is en waar het vandaan komt, en zijn woorden worden ook op Bing Images doorzocht: dat vindt vaak het origineel. Wie antwoordt is jouw keuze: **Claude** (je eigen sleutel, `api.anthropic.com`), **OpenRouter** (je eigen sleutel, `openrouter.ai`; gratis modellen worden uitgevoerd door providers die wat je stuurt kunnen bewaren, en de kaart zegt dat), **Andere dienst** (elk OpenAI-compatibel adres en sleutel dat je typt) of **Op deze PC (Ollama)** (`127.0.0.1:11434`: niets verlaat je computer). Meerdere kunnen worden aangevinkt: elke ✨ vraagt dan welke antwoordt. Elke kaart zegt waar het naartoe gaat en wat er wordt gestuurd.
- **Door jou gekozen zoekmachines:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu en Sogou (Baidu en Sogou hebben hun eigen index: wallpaper-sites en reposts die de anderen nooit vermelden). **Geen is aanvankelijk aan**: kies ze in *Instellingen → Waar zoeken*.
- **Tijdens een zoekopdracht, Probeer ook + <engine>** naast de resultaten van de zoekmachines voert één machine uit die je uit hebt gelaten, alleen voor die zoekopdracht.
- **Filters boven de gevonden exemplaren:** *Toon* (Alle, Zelfde afbeelding, Breder (niet afgesneden), Bewerkte exemplaren), *Grootte* (Elke, Groter dan de jouwe, 2× of meer, 4× of meer), *Type* (JPG, PNG, WEBP… van wat werd gevonden) en *Sorteer* (Grootste eerst, Dichtste match, Per site). Een filter verbergt alleen: de titel zegt hoeveel er worden getoond, en **Wis de filters** brengt ze allemaal terug. Filters gelden totdat de app sluit; de sortering wordt op dit apparaat onthouden.
- **Verberg een site:** onder elk exemplaar, **Verberg <site>** verberkt elk exemplaar van die site, nu en in latere zoekopdrachten (de lijst wordt bewaard in de instellingen van de app op dit apparaat). *Instellingen → Verborgen sites* toont ze; druk erop om het weer te tonen.
- **Zoek dieper:** **Zoek opnieuw vanaf deze** (op het grootste exemplaar) en **Zoek vanaf deze** (onder elk exemplaar) zoeken dat exemplaar op in plaats van je afbeelding, met de zoekmachines die je aan hebt gezet. *Instellingen → Zoek dieper → Zoek ook naar een gespiegelde kopie* en *Zoek ook naar het middelste deel* (beide uit) vragen elke zoekmachine opnieuw met je afbeelding gespiegeld, en met het middelste 70 %: nog één zoekopdracht per machine, dus het duurt langer en robotcontroles komen sneller.
- **Hoe te zoeken (optioneel, uit):** bekijk de pagina's waarop het staat, sluit afgesneden en bewerkte matches in, toon ook kleinere exemplaren, begin met zoeken zodra een afbeelding wordt gedropt; *Hoe ver te zoeken*: Snel, Normaal of Diep.
- **Dan:** **Sla op** een exemplaar (naar `C:\Users\<you>\aGolden\aGoldenFinder\Files` op Windows, `~/aGolden/aGoldenFinder/Files` op Linux), bewaar het in de Bibliotheek, kopieer het, kopieer de link thereof of open de pagina waar het vandaan komt. *Sla het beste alleen op wanneer de zoekopdracht eindigt* is optioneel (uit).
- **Eerlijke antwoorden:** als een zoekmachine de zoekopdracht weigert, om een robotcontrole vraagt of niet bereikbaar is, zegt de app dat (bijvoorbeeld *"TinEye weigerde de zoekopdracht (fout 405)"*), nooit "niets gevonden".
- **Geschiedenis (optioneel, uit):** *Houd een geschiedenis van mijn zoekopdrachten bij*: de laatste 25 afbeeldingen die je opzocht, met het grootste gevonden exemplaar, alleen op dit apparaat. Uit: er wordt niets bewaard na een zoekopdracht. Het uitschakelen vraagt of wat al is bewaard moet worden verwijderd.
- **Updates:** *Controleer op updates* (de knop bovenaan) opent een scherm met elke stap; wat er nu gebeurt blijft bovenaan. Een update-download die wordt afgebroken, geen programma is, of niet past op een vol disk wordt geweigerd en zegt waarom. *Controleer op updates wanneer de app opent* en *Installeer direct wanneer ik op Controleer op updates druk* (Instellingen → Updates) zijn optioneel (uit).
- **Jouw uiterlijk:** Lichte, Donkere en AMOLED-thema's, tekstgrootte, beweging, tray-opties en *Start met Windows* (Linux: *Start wanneer ik inlog*), allemaal uit. Op Linux heeft het tray-icoon AppIndicator-ondersteuning nodig (op GNOME, een extensie). De tabbladen (Zoek, Bibliotheek, Geschiedenis) zitten in de bovenste rij naast de naam, Instellingen rechts. Tekstgrootte is de echte zoom van het venster: bij 150% of 200% blijft de bovenste rij één rij (de eigen dingen van de app worden eerst korter, dan worden Controleer op updates en Instellingen iconen), en pop-ups en berichten blijven binnen het venster.
- **Touchscreens:** veeg naar links of rechts om van tabblad te wisselen.

**Alles begint uitgeschakeld.** Elke zoekmachine en elke schakelaar in Instellingen staat de eerste keer dat je de app opent uit, **Internet** (Instellingen → AI/Internet) staat uit en **Wie antwoordt ✨** staat op **Uit**, en de app gaat niet online totdat je Internet aanzet en een zoekopdracht start, of op *Controleer op updates* drukt. Het thema volgt de licht/donker-instelling van je apparaat totdat je er zelf een kiest.

## Instellingen

- **In een breed venster** is Instellingen een bord: elke groep een kaart, in 2 of 3 kolommen, **AI/Internet** eerst, één zoekbalk bovenaan (vindt ook bijna-overeenkomendes), en Updates en het Gevaarzone-gedeelte onderaan. **Waar de app staat** toont de .exe (AppImage) met **Toon** en **Verplaatsen…** (Start met Windows en de snelkoppelingen volgen hiermee mee).
- **AI/Internet:** **Internet** staat standaard aan. Zolang het uit staat, gaat niets in de app online, behalve updatecontroles (die hebben hun eigen schakelaars): geen zoekopdrachten, geen links, geen WebDAV-backup, geen AI behalve Op deze PC (Ollama). Als je het uitzet, wordt eerst weergegeven wat er stopt. **Wie antwoordt ✨** staat standaard op **Uit** (geen ✨-knop ergens, er wordt niets naar een AI gestuurd).
- **Back-up (optioneel, uit):** het bewaar-icoon naast Instellingen. Een kopie van de app-instellingen (je sleutels alleen in een met een wachtwoord vergrendelde kopie) gaat naar de locaties die je kiest: **een map** (mappen van OneDrive, Google Drive of Dropbox werken ook), **een USB-stick** (gekopieerd wanneer deze is aangesloten) of **WebDAV / Nextcloud** (alleen wanneer Internet aan staat), bij elke wijziging, een keer per dag of alleen wanneer je drukt. **Vergrendelen met een wachtwoord** versleutelt de kopie (AES-256-GCM, sleutel afgeleid van je wachtwoord met scrypt); **Vergelijken** toont wat een kopie zou wijzigen en **Terughalen** herstelt deze (alleen de eigen instellingsnamen van de app worden geschreven). Kopieën worden bewaard in `C:\Users\<you>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) en de locaties die je hebt gekozen.
- **Logs:** de app houdt een korte lijst bij van zijn eigen fouten, alleen op deze computer (`Settings\logs\errors.txt`, maximaal 512 KB, één oudere bestand wordt bewaard; Reset leegt dit). Er wordt niets verzonden. **Mijn logs exporteren** bewaart een kopie waarbij eerst persoonlijke gegevens zijn verwijderd (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont deze voordat je hem opslaat.

## Downloaden en starten

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenFinder.exe`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Voer het uit. Er hoeft niets geïnstalleerd te worden.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan *"Windows heeft je pc beschermd"* tonen: klik op **Meer info → Alsnog uitvoeren**. Om zeker te zijn dat het bestand echt is gebouwd uit deze code, zie [Zelf controleren](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenFinder.AppImage`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Maak het uitvoerbaar: rechtermuisknop → Eigenschappen → *Bestand als programma uitvoeren*, of `chmod +x aGoldenFinder.AppImage`.
3. Open het. Er hoeft niets geïnstalleerd te worden en er zijn geen beheerdersrechten nodig. Als het niet opent, start het dan vanuit een terminal om de reden te zien; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

Er is nog geen Android-versie. Of installeer het via [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) zodra het daar staat.

De .exe en de AppImage werken vanuit elke map waarin je ze plaatst en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het zijn gegevens bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (de instellingen ervan, de lijst van de Library met een kleine voorvertoning van elke afbeelding, je AI-sleutels als je er enige toevoegt, versleuteld, `logs` met de eigen fouten; je zoekgeschiedenis alleen als je dit inschakelt), `Files` (de kopieën die je opslaat of in de Library bewaart, tenzij je een andere map kiest), `Backups` (alleen als je Backup gebruikt) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd op de SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account op een gedeelde PC heeft de zijne.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenFinder`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt deze op elk moment verplaatsen: niets hangt af van de locatie. Hij verplaatst zichzelf nooit.
- **Kom je van een eerdere versie:** de instellingen worden hier één keer verplaatst vanuit `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  de oude map wordt alleen verwijderd nadat de kopie is gecontroleerd. Een mappen voor bestanden die een eerdere versie gebruikte en nog steeds bestanden bevat, blijft in gebruik (niets verplaatst zichzelf).
- **Sleutels en wachtwoorden (je AI-sleutels, en de WebDAV- en Backup-wachtwoorden) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de systeemkeyring (zonder keyring: alleen terwijl de app draait, dus je voert het de volgende keer opnieuw in).

**Instellingen → Wijzig…** kiest een andere map; **Gebruik de standaard** gaat terug. Als je dit wijzigt, vraagt de app of wat al is opgeslagen moet worden verplaatst: niets wordt verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf is, wordt er niets gevraagd. Instellingen → **Map van deze app** → **Openen** toont de eigen map van de app, en **Waar de app staat** → **Weergeven** toont de .exe (AppImage) zelf; **Verplaatsen…** kopieert deze naar een map die je kiest en start opnieuw vanaf daar (Start met Windows en je snelkoppelingen volgen deze; het oude bestand wordt verwijderd zodra het nieuwe draait; de instellingen en bestanden blijven waar ze zijn).

## Wat het op je pc aanraakt

### Windows
| | |
|---|---|
| **Leest** | De afbeeldingen die je geeft (ook één die via het contextmenu-item wordt overgedragen of op het appbestand wordt gesleept). De klembord alleen als je Plakken drukt, of als je de app naar voren brengt met *Bied een zoekopdracht aan als ik een afbeelding kopieer* ingeschakeld. In de startopstelling: de `Settings\look.json` van andere aGolden-apps op deze computer (thema, taal, aGoldenHub-balk, vensterschakelaars), alleen om **Instellingen van een andere aGolden-app overnemen** aan te bieden. Niets anders van jou. |
| **Notities van aGoldenHub** | Terwijl de app draait, kijkt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings`-map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app als je **Force close** kiest (de open kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub als je de app daar klikt terwijl deze al open is (hij komt dan naar voren). De app verwijdert de notitie en leest niets uit; hij verwijdert ook een overgebleven notitie bij het opstarten. Niets gaat online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (instellingen, de lijst van de Bibliotheek, je versleutelde AI-sleutels, `logs\errors.txt`, en `look.json` met het thema, de taal, de aGoldenHub-balk en de vensterschakelaars van deze app, zodat de startopstelling van een andere aGolden-app ze kan aanbieden; je geschiedenis alleen als je deze inschakelt), de kopieën die je opslaat of bewaart in `C:\Users\<you>\aGolden\aGoldenFinder\Files` (of de map die je kiest), en de kopieën van Backup in `Backups` en de locaties die je hebt gekozen (alleen als je Backup inschakelt). Tijdens een door jou gekozen update: de nieuwe `.exe` naast de oude, ter plaatse verwisseld. |
| **Wijzigingen aan Windows** | Alleen als je *Start met Windows* inschakelt: één item in de opstartlijst van je gebruiker (Taakbeheer → Opstartprogramma's), verwijderd als je het uitschakelt. Alleen als je het contextmenu-item inschakelt: één sleutel in het deel van het register voor je eigen gebruiker (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), geschreven met Windows' eigen `reg.exe` en verwijderd als je het uitschakelt, Reset of Deïnstalleer; als je de .exe verplaatst, volgt het item hem. |
| **Beheerdersrechten** | Nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | De afbeeldingen die je geeft (ook één die je op het bestand van de app sleept). Het klembord alleen wanneer je Plakken indrukt, of wanneer je de app naar voren brengt met *Bied een zoekopdracht aan wanneer ik een afbeelding kopieer* aan. In de startconfiguratie, de `Settings/look.json` van andere aGolden-apps op deze computer, alleen om **Haal instellingen uit een andere aGolden-app** aan te bieden. Niets anders van jou. |
| **Schrijft** | `~/aGolden/aGoldenFinder/Settings` (instellingen, de lijst van de Bibliotheek, je AI-sleutels in de systeemkeyring, `logs/errors.txt`, `look.json`; je geschiedenis alleen als je het aanzet), de kopieën die je opslaat of bewaart in `~/aGolden/aGoldenFinder/Files` (of de map die je kiest), en de kopieën van Back-up in `Backups` en de locaties die je hebt gekozen (alleen als je Back-up aanzet). Tijdens een door jou gekozen update: de nieuwe `.AppImage` wordt gedownload naast de one die je uitvoert en daarover hernoemd. |
| **Wijzigingen aan je systeem** | Alleen als je *Start wanneer ik inlog* aanzet: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitzet. |
| **Beheerdersrechten** | Nooit gevraagd. |

## Wat het via internet verstuurt

**Op zichzelf:** niets. Er wordt niets van het internet geladen wanneer het opent (de spellingscontrole staat uit). Het controleert alleen op updates wanneer je *Controleer op updates* indrukt, of elke keer dat het opent als je *Controleer op updates wanneer de app opent* inschakelt. Het installeert nooit vanzelf: je drukt op Bijwerken, tenzij je *Installeer direct wanneer ik op Controleer op updates druk* inschakelt (dan installeert een controle die je start wat het vindt).

**Instellingen → AI/Internet → Internet staat standaard uit.** Zolang het uit staat, gaat niets in de app online, behalve de updatecontroles (die hebben hun eigen schakelaars): een zoekopdracht, een link die je plakt, een WebDAV-backup en elke AI behalve *Op deze PC (Ollama)* worden geweigerd met een bericht dat uitlegt waarom. Als je het eerst uitschakelt, wordt er eerst een lijst getoond van wat stopt.

**Nooit je eigen PC of thuismacht:** voordat de app een afbeelding of een pagina ophaalt, wordt elk adres waarnaar de naam wijkt gecontroleerd, ook na elke redirect, en adressen op deze computer of in je thuismacht worden geweigerd.

Alles andere gebeurt alleen wanneer Internet aan staat en je de functie gebruikt:

- **Een zoekopdracht** (alleen wanneer je er een start, met de zoekmachines die je hebt ingeschakeld): **je afbeelding** (of de link ernaar, als deze uit een link kwam) gaat naar die zoekmachines: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (het resultaatadres, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Met *Zoek vanaf deze* is het die kopie in plaats van je afbeelding; met *Zoek dieper* aan, ook een gespiegelde kopie en het midden van je afbeelding. Elke opent in een eigen verborgen venster binnen de app en draait zoals in een browser, met zijn eigen scripts en cookies; **de cookies worden alleen in het geheugen bewaard en vergeten wanneer de app sluit**. De zoekmachines zien je IP-adres, zoals bij elke zoekopdracht.
- **Vergelijken:** de afbeeldingen op hun resultaten worden gedownload om te vergelijken met de jouwe; met *Bekijk de pagina's waarop het staat* aan, worden de pagina's waarnaar ze verwijzen ook geopend. Voor afbeeldingen op sommige bekende sites (Twitter/X, Reddit, Imgur, Pinterest, Discord-afbeeldingslinks, Wikimedia, Tumblr, Google/Blogger, Flickr, YouTube-miniatuurafbeeldingen, ArtStation, 9GAG) probeert het ook het volledige adres van diezelfde site.
- **Robotcontroles:** als een zoekmachine je vraagt aan te tonen dat je geen robot bent, zegt de app dat en kun je het venster openen om het zelf te beantwoorden.
- **Opslaan / Kopieëren / Bewaren in de Bibliotheek:** downloadt de kopie die je hebt gekozen, van waar deze zich bevindt. Als je op de voorvertoning van een kopie drukt, wordt deze daar ook in volledige grootte geladen. **Zoek naar een grotere** in de Bibliotheek is een nieuwe zoekopdracht, met de zoekmachines die je hebt ingeschakeld.
- **✨ Raad van de AI** (alleen wanneer je een AI hebt gekozen en de raad hebt ingeschakeld): een kleine kopie van je afbeelding gaat naar de AI die je hebt gekozen, met je eigen sleutel: **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Andere dienst** het adres dat je hebt ingetypt; met **Op deze PC (Ollama)** (`127.0.0.1:11434`) verlaat het nooit je computer. De woorden waarmee het antwoordt, worden dan gezocht op Bing Images (`www.bing.com`), zelfs als Bing niet een van je zoekmachines is.
- **Back-up naar WebDAV / Nextcloud** (alleen als je die locatie toevoegt en Internet aan is): de instellingenkopie gaat naar het adres dat je hebt ingetypt, met de gebruikersnaam en het app-wachtwoord dat je hebt gegeven.
- **Bijwerkcontroles:** `github.com`: waar het "nieuwste release"-adres van deze repo naartoe wijst (dat is de nieuwste versie), en de gewone downloadlink van het bestand wanneer je op Bijwerken drukt. GitHub telt geen van beide tegen de uurlimiet; als het ooit "te veel" zegt, vertelt de app je het tijdstip om het opnieuw te proberen.
- **Open de pagina:** opent deze in je browser, alleen wanneer je erop klikt.

- **De aGoldenHub-kaart en -balk** (Instellingen → aGoldenHub): de kaart toont een van de andere openbare aGolden-apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **De aGoldenHub-balk onderaan de app tonen** (standaard uit) voegt een balk toe die door deze apps bladeren. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je erop klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analytics en geen logserver.

## Pop-ups en commando-vensters

Elke vraag en bericht is een eigen pop-up van de app, in de eigen stijl. Een commando-venster verschijnt alleen in twee gevallen, en een pop-up in de app geeft dit eerst aan, met wat het doet: terwijl een update wordt geïnstalleerd (**Bijwerken naar v…**, **Force update**, of **Direct installeren wanneer ik op Updates controleren druk**: het eigen commandoprompt van Windows wacht tot de app is gesloten, plaatst de nieuwe versie ter vervanging van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in het Gevaarzone (het voltooit het werk nadat de app is gesloten).

**Zonder venster (Windows):** Het eigen `reg.exe` van Windows, één keer bij het starten van de app, om te controleren of het item in het rechtermuiskiemenu aanwezig is (en, als je de .exe hebt verplaatst, om het naar de nieuwe locatie te wijzen), en wanneer je dat item in- of uitschakelt. Er wordt niets anders uitgevoerd.

**Force close** (biedt zich aan wanneer u een tweede exemplaar opent terwijl er al één open is): als het open exemplaar als beheerder wordt uitgevoerd en Windows het sluiten weigert, verschijnt er een melding met die informatie en wordt u eerst gevraagd. Pas na **Ja** start de app Windows PowerShell één keer, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en dat exemplaar te sluiten; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Afsluiten …?** (getoond wanneer **Vragen vóór afsluiten** is ingeschakeld) bevat een **Niet meer vragen**-vakje: als u dit vakje aanvinkt en op **Afsluiten** drukt, wordt **Vragen vóór afsluiten** uitgeschakeld, en Instellingen schakelt het weer in. Geen ander pop-upvenster heeft zo'n vakje; het Gevaarzone-gedeelte en alles dat bestanden verplaatst of verwijdert, vraagt elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert, staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions uit deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op GitHub's eigen machines (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende attestaties:** GitHub ondertekent een record van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 en VirusTotal:** elke release bevat de SHA-256 van elk bestand en koppelt naar de VirusTotal-scan (ongeveer 70 antivirus-engines).
- **Geen logserver:** de app heeft geen adres om logs of rapporten naar te sturen. De eigen foutenlijst blijft op deze computer (Instellingen → Logs).
- **Zelf bouwen:** fork de repo en voer de *Build apps*-workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Verwijderen

> ⚠️ **Reset the app** en **Uninstall** zijn onomkeerbaar: ze verwijderen de instellingen, de lijst van de Library, je AI-sleutels, de foutlog en je zoekgeschiedenis (als je deze had ingeschakeld). **Bestanden die je hebt opgeslagen blijven** (ook de afbeeldingen die je in de Library hebt bewaard), tenzij je het vakje hieronder aan vinkt, en ook de kopieën van Backup (`Backups` en de locaties die je hebt gekozen): verwijder deze zelf als je ze niet meer wilt.

**Via de app:** Instellingen → **Danger zone** (donkerrood, ingeklapt totdat je het opent). Druk 3 keer op een knop, waarna de app
nog één keer vraagt en precies toont wat er wordt verwijderd en wat blijft; er gebeurt niets tenzij je Ja kiest.

- **Reset the app** leegt de `Settings`-map en opent deze opnieuw. Het verwijdert ook het item in het rechtermuisknopmenu en schakelt starten met Windows uit.
- **Uninstall** verwijdert de `Settings`- en `bin`-mappen, de snelkoppelingen, het item in het rechtermuisknopmenu en starten met Windows (Linux: bij inloggen), en geeft daarna aan
  waar de .exe zich bevindt (deze wordt alleen verwijderd als deze zich in de map van de app bevindt; anders verwijder je deze zelf).
  **Kopieën die je hebt opgeslagen blijven**, tenzij je **Also delete my saved files (N files, X MB)** aan vinkt (standaard uit). Een map die je
  zelf hebt gekozen, blijft altijd. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenFinder.exe` waar je deze ook hebt geplaatst, daarna `C:\Users\<you>\aGolden\aGoldenFinder`
(de `Files`-map bevat wat je hebt opgeslagen en `Backups` de kopieën van Backup: bewaar deze als je ze wilt). Als je *Start with Windows* of het item in het rechtermuisknopmenu had ingeschakeld, schakel deze dan eerst uit.

**Linux:** Sluit de app (ook via het systeemvak) en verwijder `aGoldenFinder.AppImage`, daarna `~/aGolden/aGoldenFinder`. Als je *Start when I sign in* had ingeschakeld,
schakel deze dan eerst uit (of verwijder het bijbehorende bestand in `~/.config/autostart`).

## Opmerkingen

- Windows 10 / 11 (64-bit) en Linux (64-bit). Nog geen Android-versie.
- De zoekmachines hebben hun eigen gebruiksvoorwaarden; de app opent hun normale webpagina's, op dezelfde manier als jij dat zou doen. Hun pagina's kunnen veranderen, waardoor er tijdelijk één kan stoppen met werken tot de app is bijgewerkt; de app geeft dit dan aan.
- Een hobbyproject, geleverd zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Zie [SECURITY.md](.github/SECURITY.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat er veranderd is

Zie [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de bestanden die sinds de vorige release zijn gewijzigd, met een link naar de regel-voor-regelvergelijking.

## Licentie

[MIT](LICENSE).

## Over

Zoek de grootste, scherpste kopie van een afbeelding op het web, met de omgekeerde afbeeldingszoekmachines die jij kiest. Windows en Linux. Geen account, geen tracking.
