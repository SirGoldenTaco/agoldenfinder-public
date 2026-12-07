<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

# aGoldenFinder

Geef het een afbeelding (een repost, een screenshot, een uitsnede, een bewerkte kopie) en het vindt de grootste, scherpste kopie op het web. Voor Windows en Linux.

Gratis en open source. De downloads worden gebouwd van de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven staan of een beetje stijf lezen. Correcties zijn welkom (open een issue).

De app opent in de taal van uw apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat u kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`web/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menselijk brein, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menselijk brein, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menselijk brein, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menselijk brein, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Zoeken</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Instellingen (alles uit)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>Geschiedenis (in eerste instantie uit)</b></td><td></td></tr>
</table>

<sub>De screenshots zijn de eigen interface van de app, gemaakt met deze code (het kleine *Web* label naast de naam geeft de preview-modus aan waarin ze zijn gemaakt). Er is met opzet geen screenshot van zoekresultaten: die zouden foto's van andere mensen laten zien.</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start configuratie** elke instelling, één scherm per keer. Er verandert niets tenzij je het verandert; **Sla de start configuratie over** laat alles zoals het is, en Instellingen → Start configuratie → **Voer de start configuratie opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## Wat het doet

- **Geef het een foto:** een repost, een screenshot, een uitsnede of een bewerkte kopie (kies een bestand, plak het, sleep het of plak een link). Het zoekt naar de **grootste, scherpste kopie** op het web en geeft weer wat overeenkomt, grootste eerst, met hoeveel meer pixels elke kopie heeft dan de jouwe.
- **Zoekmachines die je kiest:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu en Sogou (Baidu en Sogou hebben hun eigen index: wallpaper-sites en reposts die de anderen nooit weergeven). **Geen enkele is standaard ingeschakeld**: kies ze in *Instellingen → Waar te zoeken*.
- **Tijdens een zoekopdracht, Probeer ook + <zoekmachine>** naast de resultaten van de zoekmachines voert één zoekmachine uit die je hebt uitgeschakeld, voor die zoekopdracht alleen.
- **Filters boven de gevonden kopieën:** *Toon* (Alles, Dezelfde afbeelding, Breder (ongesneden), Bewerkte kopieën), *Grootte* (Elke, Groter dan de jouwe, 2× of meer, 4× of meer), *Type* (JPG, PNG, WEBP… van wat is gevonden) en *Sorteer* (Grootste eerst, Meest gelijkend, Per site). Een filter verbergt alleen: de titel geeft aan hoeveel er worden weergegeven, en **Wis de filters** brengt ze allemaal terug. Filters blijven actief totdat de app wordt gesloten; de sorteervolgorde wordt op dit apparaat onthouden.
- **Verberg een site:** onder elke kopie, **Verberg <site>** verbergt elke kopie van die site, nu en bij latere zoekopdrachten (de lijst wordt bewaard in de instellingen van de app op dit apparaat). *Instellingen → Verborgen sites* geeft ze weer; druk op een site om deze opnieuw te tonen.
- **Zoek dieper:** **Zoek opnieuw vanaf deze** (op de grootste kopie) en **Zoek vanaf deze** (onder elke kopie) zoeken die kopie op in plaats van je afbeelding, met de zoekmachines die je hebt ingeschakeld. *Instellingen → Zoek dieper → Zoek ook een gespiegelde kopie* en *Zoek ook het middelste deel ervan* (beide uitgeschakeld) vragen elke zoekmachine opnieuw met je afbeelding omgekeerd, en met het middelste deel ervan (70 %): nog één zoekopdracht per zoekmachine, dus het duurt langer en robotcontroles komen eerder.
- **Hoe te zoeken (optioneel, uitgeschakeld):** kijk in de pagina's die het weergeven, neem bijgesneden en bewerkte overeenkomsten mee, toon ook kleinere kopieën, begin met zoeken zodra een afbeelding is gedropt; *Hoe ver te zoeken*: Snel, Normaal of Diep.
- **Dan:** **Opslaan** een kopie (naar `C:\Users\<you>\aGolden\aGoldenFinder\Files` op Windows, `~/aGolden/aGoldenFinder/Files` op Linux), kopieer het, kopieer de link ervan of open de pagina waar het vandaan komt. *Sla de beste kopie apart op wanneer de zoekopdracht eindigt* is optioneel (uitgeschakeld).
- **Eerlijke antwoorden:** als een zoekmachine de zoekopdracht weigert, om een robotcontrole vraagt of niet bereikbaar is, geeft de app dit aan (bijvoorbeeld *"TinEye heeft de zoekopdracht geweigerd (fout 405)"*), nooit "niets gevonden".
- **Geschiedenis (optioneel, uitgeschakeld):** *Bewaar een geschiedenis van mijn zoekopdrachten*: de laatste 25 afbeeldingen die je hebt opgezocht, met de grootste gevonden kopie, alleen op dit apparaat. Uitgeschakeld: er wordt niets bewaard na een zoekopdracht. Het uitschakelen vraagt of je wilt verwijderen wat al is bewaard.
- **Updates:** *Controleer op updates* (de knop bovenaan). *Controleer op updates wanneer de app wordt geopend* en *Installeer direct wanneer ik op Controleer op updates druk* (Instellingen → Updates) zijn optioneel (uitgeschakeld).
- **Jouw uiterlijk:** Licht, Donker en AMOLED-thema's, tekstgrootte, systeemvakopties en *Start met Windows* (Linux: *Start wanneer ik inlog*), allemaal uitgeschakeld. Op Linux heeft het systeemvak AppIndicator-ondersteuning nodig (op GNOME, een extensie).

**Alles begint in uitgeschakelde staat.** Elke zoekmachine en elke schakelaar in Instellingen is standaard uitgeschakeld wanneer je de app voor het eerst opent, en de app gaat pas online wanneer je een zoekopdracht start of op *Controleer op updates* drukt. Het thema volgt de licht/donker instelling van je apparaat totdat je er zelf een kiest.

## Downloaden en uitvoeren

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenFinder.exe`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Voer het uit. Er is niets te installeren.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan zeggen *"Windows heeft uw pc beschermd"*: klik **Meer informatie → Toch uitvoeren**. Om er zeker van te zijn dat het bestand daadwerkelijk van deze code is gebouwd, zie [Controleer het zelf](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenFinder.AppImage`** van de [laatste versie](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Maak het uitvoerbaar: rechtsklik → Eigenschappen → *Sta toe dat het bestand als programma wordt uitgevoerd*, of `chmod +x aGoldenFinder.AppImage`.
3. Open het. Er is niets te installeren, geen administratorrechten nodig. Als het niet opent, start het dan vanaf een terminal om te zien waarom; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

Er is nog geen Android-versie. Of installeer het vanaf [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) zodra het daar beschikbaar is.

De .exe en de AppImage draaien vanaf elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: de app bewaart alles in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (de instellingen; je zoekgeschiedenis alleen als je dit inschakelt), `Files` (de kopieën die je opslaat, tenzij je een andere map kiest) en, indien de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan deze openen, dus elk account
  op een gedeelde pc heeft zijn eigen map.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenFinder`.
- **De .exe (of AppImage) kan in elke map staan** en je kunt hem op elk moment verplaatsen: er hangt niets af van de locatie. Hij verplaatst zichzelf nooit.
- **Van een eerdere versie:** de instellingen worden hier één keer verplaatst vanuit `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft gebruikt worden (er wordt niets automatisch verplaatst).

**Settings → Wijzigen…** kiest een andere map; **Gebruik de standaard** keert terug. Wanneer je het wijzigt, vraagt de app of je wilt verplaatsen wat er al is opgeslagen: er wordt niets verplaatst vanuit een map die je hebt gekozen (alleen vanuit de eigen Files-map); alles anders in die map blijft staan, en als er niets van de app zelf aanwezig is, wordt er niets gevraagd. Settings → **Map van deze app** → **Openen** toont waar de app zelf staat.

## Waar het je PC aanraakt

### Windows
| | |
|---|---|
| **Leest** | De afbeelding die je eraan geeft. Niets anders van jou. |
| **Notities van aGoldenHub** | Terwijl de app draait, zoekt hij ongeveer twee keer per seconde naar twee kleine notitiebestanden in zijn eigen `Settings` map: `quit.txt`, achtergelaten door [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) voordat hij de app bijwerkt, deinstalleert of sluit, of door een tweede kopie van deze app wanneer je **Forceer sluiten** kiest (de geopende kopie sluit dan op de normale manier), en `raise.txt`, achtergelaten door aGoldenHub wanneer je op de app klikt terwijl deze al open is (hij komt naar voren). De app verwijdert de notitie en leest er niets uit; hij verwijdert ook een achtergebleven notitie bij het opstarten. Niets gaat online. |
| **Schrijft** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (instellingen; je geschiedenis alleen als je het inschakelt) en de kopieën die je opslaat in `C:\Users\<you>\aGolden\aGoldenFinder\Files` (of de map die je kiest). Tijdens een update die je kiest: de nieuwe `.exe` naast de oude, die ter plaatse wordt verwisseld. |
| **Wijzigingen aan Windows** | Alleen als je *Start met Windows* inschakelt: één vermelding in de opstartlijst van je gebruiker (Taakbeheer → Opstartapps), verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

### Linux
| | |
|---|---|
| **Leest** | De afbeelding die je geeft. Niets anders van jou. |
| **Schrijft** | `~/aGolden/aGoldenFinder/Settings` (instellingen; je geschiedenis alleen als je het inschakelt) en de kopieën die je opslaat in `~/aGolden/aGoldenFinder/Files` (of de map die je kiest). Tijdens een update die je kiest wordt: de nieuwe `.AppImage` gedownload naast de huidige en overschreven. |
| **Wijzigingen aan je systeem** | Alleen als je *Starten bij inloggen* inschakelt: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitschakelt. |
| **Administratorrechten** | Nooit gevraagd. |

## Wat het via het internet verstuurt

**Op zichzelf:** niets. Er wordt niets van het internet geladen wanneer het opent (de spellingcontrole is uit). Het controleert alleen op updates wanneer je op *Controleer op updates* drukt, of elke keer dat het opent als je *Controleer op updates bij het openen van de app* inschakelt. Het installeert nooit vanzelf: je drukt op Bijwerken, tenzij je *Direct installeren wanneer ik op Controleer op updates druk* inschakelt (dan installeert een controle die je start wat het vindt).

Alles anders gebeurt alleen wanneer je de functie gebruikt:

- **Een zoekopdracht** (alleen wanneer je er een start, met de zoekmachines die je hebt ingeschakeld): **je afbeelding** (of de link ernaar, als deze van een link kwam) gaat naar die zoekmachines: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (het resultaatadres ervan, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Met *Zoeken vanaf dit* is het die kopie in plaats van je afbeelding; met *Zoek dieper* aan, ook een omgekeerde kopie en het middelste deel van je afbeelding. Elk opent in een eigen verborgen venster binnen de app en draait zoals het in een browser zou doen, met zijn eigen scripts en cookies; **de cookies worden alleen in het geheugen bewaard en vergeten wanneer de app sluit**. De zoekmachines zien je IP-adres, zoals bij elke zoekopdracht.
- **Vergelijken:** de afbeeldingen op hun resultaten worden gedownload om met de jouwe te vergelijken; met *Kijk in de pagina's die het tonen* aan, worden ook de pagina's waarnaar ze verwijzen geopend. Voor afbeeldingen op enkele bekende sites (Twitter/X, Reddit, Imgur, Pinterest, Discord's afbeeldingslinks, Wikimedia, Tumblr, Google/Blogger, Flickr, YouTube-thumbnails, ArtStation, 9GAG) probeert het ook het adres van die site in volledige grootte.
- **Robotcontroles:** als een zoekmachine je vraagt om te bewijzen dat je geen robot bent, geeft de app dit door en kun je het venster openen om het zelf te beantwoorden.
- **Opslaan / Kopiëren:** downloadt de kopie die je hebt gekozen, van waar het is.
- **Updatecontroles:** `github.com`: waar het adres van de "nieuwste release" van deze repo naar verwijst (dat is de nieuwste versie), en de directe downloadlink van het bestand wanneer je op Bijwerken drukt. GitHub telt geen van beide mee voor de uurgrens; als het ooit "te veel" zegt, laat de app je weten wanneer je het opnieuw kunt proberen.
- **Open de pagina:** opent deze in je browser, alleen wanneer je erop klikt.

- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderin de app** (standaard uitgeschakeld) voegt een balk toe die door ze heen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je op een ervan klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analyses en geen logserver.

## Pop-ups en opdrachtvensters

Elke vraag en bericht is de app's eigen pop-up, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**): de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **App resetten** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator draait en Windows weigert het te sluiten, zegt een pop-up dit en vraagt eerst. Pas na **Ja** start de app één keer Windows PowerShell, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en sluit dat exemplaar; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `web/`).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub (Windows en Linux); er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 en VirusTotal:** bij elke release worden de SHA-256-hashes van alle bestanden vermeld en een link naar de VirusTotal-scan (ongeveer 70 antivirusprogramma's).
- **Geen logserver:** de app heeft geen adres waarnaar logs of rapporten worden gestuurd.
- **Zelf bouwen:** fork de repo en voer de *Build apps* workflow uit, of op je PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Reset de app** en **Verwijderen** kunnen niet ongedaan worden: ze verwijderen de instellingen en je zoekgeschiedenis als je die hebt ingeschakeld. **Bestanden die je hebt opgeslagen blijven behouden**, tenzij je de onderstaande optie aanvinkt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en laat precies zien wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset de app** leegt de `Settings` map en opent deze opnieuw.
- **Verwijderen** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (die wordt ook verwijderd als hij zich in de map van de app bevindt; anders moet je hem zelf verwijderen).
  **Kopieën die je hebt opgeslagen blijven behouden**, tenzij je **Verwijder ook mijn opgeslagen bestanden (N bestanden, X MB)** aanvinkt (standaard niet aangevinkt). Een map die je zelf hebt gekozen blijft altijd behouden. De map van de app wordt alleen verwijderd als er niets meer in zit.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenFinder.exe` waar je het ook hebt geplaatst, en vervolgens `C:\Users\<you>\aGolden\aGoldenFinder`
(de `Files` map bevat wat je hebt opgeslagen: bewaar deze als je hem wilt behouden). Als je *Starten met Windows* hebt ingeschakeld, schakel dit dan eerst uit.

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenFinder.AppImage`, en vervolgens `~/aGolden/aGoldenFinder`. Als je *Starten bij inloggen* hebt ingeschakeld,
schakel dit dan eerst uit (of verwijder het bestand in `~/.config/autostart`).

## Notes

- Windows 10 / 11 (64-bit) en Linux (64-bit). Nog geen Android-versie.
- De zoekmachines hebben hun eigen gebruiksvoorwaarden; de app opent hun normale webpagina's, op dezelfde manier als jij dat zou doen. Hun pagina's kunnen veranderen, waardoor er een probleem kan ontstaan totdat de app is bijgewerkt; de app laat dit dan weten.
- Een hobbyproject, aangeboden zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens eruit). Een beveiligingsprobleem? Bekijk [SECURITY.md](.github/SECURITY.md).

## Wat er veranderd is

Bekijk [CHANGELOG.md](CHANGELOG.md). Elke release bevat ook een lijst met de bestanden die zijn gewijzigd sinds de vorige versie, met een link naar de regel-voor-regel vergelijking.

## Licence

[MIT](LICENSE).

## About

Zoek de grootste, scherpste kopie van een afbeelding op het web, met de omgekeerde beeldzoekmachines die je kiest. Windows en Linux. Geen account, geen tracking.
