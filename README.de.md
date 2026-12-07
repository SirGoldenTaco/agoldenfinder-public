<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

# aGoldenFinder

Gib ihm ein Bild (einen Repost, einen Screenshot, einen Zuschnitt, eine bearbeitete Kopie) und es findet die größte, schärfste Kopie im Web. Für Windows und Linux.

Kostenlos und Open Source. Die Downloads werden aus dem Code in diesem Repository von GitHub erstellt, und du kannst das selbst überprüfen (siehe [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls verfügbar, andernfalls auf Englisch. **Einstellungen → Sprache** ändert diese jederzeit: ein einklappbares Menü mit einer Suchleiste, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`web/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Find</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Einstellungen (alles deaktiviert)"></a><br><b>Einstellungen (alles deaktiviert)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Verlauf (anfangs deaktiviert)"></a><br><b>Verlauf (anfangs deaktiviert)</b></td><td></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Benutzeroberfläche der App, erstellt mit diesem Code (das kleine *Web*-Label neben dem Namen kennzeichnet den Vorschaumodus, in dem sie aufgenommen wurden). Es gibt absichtlich keinen Screenshot von Suchergebnissen: diese würden Bilder anderer Personen zeigen.</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt eine kurze **Ersteinrichtung** Sie durch jede Einstellung, jeweils auf einem eigenen Bildschirm. Nichts ändert sich, es sei denn, Sie ändern es selbst; **Ersteinrichtung überspringen** lässt alles unverändert, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Was es tut

- **Gib ihm ein Bild:** ein Repost, ein Screenshot, ein Zuschnitt oder eine bearbeitete Kopie (Datei auswählen, einfügen, ablegen oder einen Link einfügen). Es sucht nach der **größten, schärfsten Kopie** im Web und listet auf, was übereinstimmt, von der größten zuerst, mit der Angabe, wie viele mehr Pixel sie als Ihre hat.
- **Suchmaschinen Ihrer Wahl:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu und Sogou (Baidu und Sogou haben ihren eigenen Index: Wallpaper-Websites und Reposts, die die anderen nicht auflisten). **Keine ist standardmäßig aktiviert**: wählen Sie sie in *Einstellungen → Wo suchen*.
- **Während einer Suche, Versuchen Sie auch + <Suchmaschine>** neben den Ergebnissen der Suchmaschinen führt eine Suchmaschine, die Sie ausgeschaltet haben, für diese Suche einmal aus.
- **Filter über den gefundenen Kopien:** *Anzeigen* (Alle, Gleiches Bild, Weiter (unkurz), Bearbeitete Kopien), *Größe* (Beliebig, Größer als Ihre, 2× oder mehr, 4× oder mehr), *Typ* (JPG, PNG, WEBP… von dem, was gefunden wurde) und *Sortieren* (Größte zuerst, Ähnlichste Übereinstimmung, Nach Website). Ein Filter blendet nur aus: der Titel gibt an, wie viele angezeigt werden, und **Filter zurücksetzen** bringt sie alle zurück. Filter bleiben bestehen, bis die App geschlossen wird; die Sortierung wird auf diesem Gerät gespeichert.
- **Website ausblenden:** unter jeder Kopie blendet **<Website> ausblenden** jede Kopie von dieser Website aus, jetzt und bei späteren Suchen (die Liste wird in den App-Einstellungen auf diesem Gerät gespeichert). *Einstellungen → Ausgeblendete Websites* listet sie auf; drücken Sie eine, um sie wieder anzuzeigen.
- **Tiefer suchen:** **Erneut von dieser Kopie suchen** (auf der größten Kopie) und **Von dieser Kopie suchen** (unter jeder Kopie) suchen diese Kopie anstelle Ihres Bildes mit den aktivierten Suchmaschinen. *Einstellungen → Tiefer suchen → Auch ein gespiegeltes Bild suchen* und *Auch seinen mittleren Teil suchen* (beide deaktiviert) fragen jede Suchmaschine erneut mit Ihrem Bild, das gespiegelt ist, und mit seinen mittleren 70 %: jeweils eine zusätzliche Suche pro Suchmaschine, was länger dauert und Robot-Checks früher kommen.
- **Wie suchen (optional, deaktiviert):** innerhalb der Seiten suchen, die es anzeigen, auch zugeschnittene und bearbeitete Übereinstimmungen einschließen, auch kleinere Kopien anzeigen, die Suche beginnen, sobald ein Bild abgelegt wird; *Wie weit suchen*: Schnell, Normal oder Tief.
- **Dann:** **Kopie speichern** (unter `C:\Users\<you>\aGolden\aGoldenFinder\Files` unter Windows, `~/aGolden/aGoldenFinder/Files` unter Linux), kopieren, den Link kopieren oder die Seite öffnen, von der es stammt. *Die beste Kopie am Ende der Suche separat speichern* ist optional (deaktiviert).
- **Ehrliche Antworten:** wenn eine Suchmaschine die Suche ablehnt, einen Robot-Check anfordert oder nicht erreichbar ist, sagt die App dies (z. B. *"TinEye hat die Suche abgelehnt (Fehler 405)"*), niemals "nichts gefunden".
- **Verlauf (optional, deaktiviert):** *Einen Verlauf meiner Suchanfragen speichern*: die letzten 25 Bilder, die Sie gesucht haben, mit der größten gefundenen Kopie, nur auf diesem Gerät. Deaktiviert: nach einer Suche wird nichts gespeichert. Das Deaktivieren fragt, ob das bereits Gespeicherte gelöscht werden soll.
- **Updates:** *Auf Updates prüfen* (die Schaltfläche oben). *Beim Öffnen der App nach Updates suchen* und *Updates sofort installieren, wenn ich auf "Auf Updates prüfen" drücke* (Einstellungen → Updates) sind optional (deaktiviert).
- **Ihr Aussehen:** Helle, dunkle und AMOLED-Themes, Textgröße, Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alles deaktiviert. Unter Linux benötigt das Tray-Symbol AppIndicator-Unterstützung (unter GNOME eine Erweiterung).

**Alles beginnt ausgeschaltet.** Jede Suchmaschine und jeder Schalter in den Einstellungen sind beim ersten Öffnen deaktiviert, und die App geht erst dann online, wenn Sie eine Suche starten oder auf *Nach Updates suchen* klicken. Das Theme orientiert sich an der Helligkeits-/Dunkelheitseinstellung Ihres Geräts, bis Sie eines auswählen.

## Herunterladen und ausführen

### Windows 10 / 11 (64-bit)
1. Lade **`aGoldenFinder.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) herunter.
2. Führe sie aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows *"Windows hat deinen PC geschützt"* anzeigen: klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei wirklich aus diesem Code erstellt wurde, sieh dir [die manuelle Überprüfung](#checking-it-yourself) an.

### Linux (64-bit)
1. Lade **`aGoldenFinder.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) herunter.
2. Mache sie ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführbar erlauben*, oder `chmod +x aGoldenFinder.AppImage`.
3. Öffne sie. Es ist nichts zu installieren, keine Administratorrechte erforderlich. Wenn sie sich nicht öffnet, starte sie über ein Terminal, um die Ursache zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

Es gibt noch keine Android-Version. Oder installiere sie über [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), sobald sie dort gelistet ist.

Die .exe- und die AppImage-Datei laufen von jedem Ordner, in den du sie legst, und du kannst sie jederzeit verschieben: Die App speichert ihre Daten in
einem eigenen Ordner (siehe [Wo es Dinge speichert](#where-it-keeps-things)), niemals neben der Datei selbst.

## Wo es Dinge speichert

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (seine Einstellungen; Ihr Suchverlauf nur, wenn Sie ihn aktivieren), `Files` (die Kopien, die Sie speichern, es sei denn, Sie wählen einen anderen Ordner) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC sein eigenes hat.
- **Linux:** Das Gleiche, in `~/aGolden/aGoldenFinder`.
- **Die .exe-Datei (oder AppImage) kann in jedem Ordner liegen** und Sie können sie jederzeit verschieben: Nichts hängt davon ab, wo sie sich befindet. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version:** Seine Einstellungen werden einmal von `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`) hierher verschoben;
  der alte Ordner wird erst nach der Überprüfung der Kopie entfernt. Ein Ordner für Dateien, der von einer früheren Version verwendet wurde und noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).

**Einstellungen → Ändern…** wählt einen anderen Ordner aus; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob die bereits gespeicherten Daten verschoben werden sollen: Nichts wird aus einem von Ihnen ausgewählten Ordner verschoben (nur aus seinem eigenen Ordner „Files“); alles andere in diesem Ordner bleibt erhalten, und wenn es nichts Eigenes gibt, wird nichts gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt, wo sich die App selbst befindet.

## Was auf Ihrem PC betroffen ist

### Windows
| | |
|---|---|
| **Liest** | Das Bild, das du ihm gibst. Nichts anderes von dir. |
| **Hinweise von aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Notizdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App hinterlassen wird, oder von einer zweiten Kopie dieser App, wenn du dort **Erzwingen schließen** wählst (die offene Kopie schließt sich dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn du die App dort anklickst, während sie bereits geöffnet ist (sie wird dann in den Vordergrund gebracht). Die App löscht die Notiz und liest nichts daraus; sie löscht auch eine verbleibende Notiz beim Start. Nichts geht online. |
| **Schreibt** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (Einstellungen; dein Verlauf nur, wenn du ihn aktivierst) und die Kopien, die du in `C:\Users\<you>\aGolden\aGoldenFinder\Files` (oder dem von dir gewählten Ordner) speicherst. Während eine von dir gewählte Aktualisierung installiert: die neue `.exe` neben der alten, die an ihrer Stelle ausgetauscht wird. |
| **Änderungen an Windows** | Nur wenn du *Mit Windows starten* aktivierst: ein Eintrag in der Startliste deines Benutzers (Task-Manager → Autostart-Apps), der entfernt wird, wenn du ihn deaktivierst. |
| **Administratorrechte** | Werden nie angefordert. |

### Linux
| | |
|---|---|
| **Liest** | Das Bild, das du ihm gibst. Nichts anderes von dir. |
| **Schreibt** | `~/aGolden/aGoldenFinder/Settings` (Einstellungen; dein Verlauf nur, wenn du ihn aktivierst) und die Kopien, die du in `~/aGolden/aGoldenFinder/Files` (oder dem von dir gewählten Ordner) speicherst. Während ein Update, das du auswählst, installiert wird: Die neue `.AppImage` wird neben der aktuell laufenden heruntergeladen und überschreibt diese. |
| **Änderungen an deinem System** | Nur wenn du *Beim Anmelden starten* aktivierst: Eine Datei in `~/.config/autostart`, die beim Deaktivieren entfernt wird. |
| **Administratorrechte** | Werden niemals angefordert. |

## Was es über das Internet sendet

**Von selbst:** nichts. Es wird nichts aus dem Internet geladen, wenn es geöffnet wird (die Rechtschreibprüfung ist deaktiviert). Es sucht nur nach Updates, wenn Sie *Nach Updates suchen* drücken, oder jedes Mal, wenn es geöffnet wird, wenn Sie *Beim Öffnen der App nach Updates suchen* aktivieren. Es installiert sich niemals von selbst: Sie drücken auf Aktualisieren, es sei denn, Sie aktivieren *Sofort installieren, wenn ich nach Updates suche* (dann installiert eine von Ihnen gestartete Überprüfung, was sie findet).

Alles andere geschieht nur, wenn Sie die Funktion verwenden:

- **Eine Suche** (nur wenn Sie eine starten, mit den von Ihnen aktivierten Suchmaschinen): **Ihr Bild** (oder dessen Link, falls es von einem Link stammt) wird an diese Suchmaschinen gesendet: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (dessen Ergebnisadresse, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Mit *Von hier suchen* ist es die Kopie anstelle Ihres Bildes; mit *Tiefere Suche* aktiviert wird auch eine gespiegelte Kopie und der mittlere Teil Ihres Bildes verwendet. Jede öffnet ein eigenes verstecktes Fenster innerhalb der App und wird wie in einem Browser ausgeführt, mit eigenen Skripten und Cookies; **die Cookies werden nur im Speicher gespeichert und beim Schließen der App vergessen**. Die Suchmaschinen sehen Ihre IP-Adresse, wie bei jeder Suche.
- **Vergleichen:** Die Bilder in deren Ergebnissen werden heruntergeladen, um mit Ihrem verglichen zu werden; wenn *Die Seiten öffnen, die es zeigen* aktiviert ist, werden auch die Seiten geöffnet, auf die sie verweisen. Für Bilder auf einigen bekannten Websites (Twitter/X, Reddit, Imgur, Pinterest, Discord-Bildlinks, Wikimedia, Tumblr, Google/Blogger, Flickr, YouTube-Thumbnails, ArtStation, 9GAG) versucht es auch die Vollbildadresse derselben Website.
- **Roboter-Prüfungen:** Wenn eine Suchmaschine Sie bittet, zu beweisen, dass Sie kein Roboter sind, teilt die App dies mit und Sie können deren Fenster öffnen, um selbst zu antworten.
- **Speichern / Kopieren:** Lädt die von Ihnen gewählte Kopie von deren Quelle herunter.
- **Update-Prüfungen:** `github.com`: wohin die Adresse der "neuesten Version" dieses Repositories zeigt (das ist die neueste Version) und der direkte Download-Link der Datei, wenn Sie auf Aktualisieren drücken. GitHub zählt keines von beidem gegen sein stündliches Limit; wenn es jemals "zu viele" anzeigt, teilt die App Ihnen die Zeit mit, zu der Sie es erneut versuchen können.
- **Seite öffnen:** Öffnet diese in Ihrem Browser, nur wenn Sie darauf klicken.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Zeige die aGoldenHub-Leiste am unteren Rand der App** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch sie hindurchgeht. Beides sind
  einfache Links: Nichts wird geladen oder gesendet, bis Sie auf einen klicken.

Das ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analyse und keinen Log-Server.

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up-Fenster innerhalb der App informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke** – die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich selbst) und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt eine eigene Frage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** lässt alles unverändert.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein Kontrollkästchen **Nicht erneut fragen**: Wenn Sie dieses aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können es wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über ein solches Kontrollkästchen; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragen jedes Mal.

## Selbst nachprüfen

- **The code:** alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Built by GitHub:** jede Version wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub (Windows und Linux) erstellt; nichts wird manuell hochgeladen. Jede Version nennt den Commit und verlinkt zum genauen Build.
- **Signed attestations:** GitHub signiert einen Nachweis, welche Build-Datei erstellt wurde. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden.
- **Selber bauen:** Forken Sie das Repository und führen Sie den Workflow *Apps erstellen* aus oder auf Ihrem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen ihre Einstellungen und Ihren Suchverlauf, falls Sie diesen aktiviert haben. **Gespeicherte Dateien bleiben** erhalten, es sei denn, Sie aktivieren das Kontrollkästchen unten.

**In der App:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf einen Button, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was beibehalten wird; nichts passiert, bis Sie Ja sagen.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start mit Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe befindet (sie wird ebenfalls gelöscht, aber nur, wenn sie sich im Ordner der App befindet; andernfalls löschen Sie sie selbst).
  **Von Ihnen gespeicherte Kopien bleiben** erhalten, es sei denn, Sie aktivieren **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig nicht aktiviert). Ein Ordner, den Sie selbst ausgewählt haben, bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn sich nichts mehr darin befindet.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Tray) und löschen Sie `aGoldenFinder.exe` dort, wo Sie sie gespeichert haben, dann `C:\Users\<you>\aGolden\aGoldenFinder`
(ihr `Files`-Ordner enthält, was Sie gespeichert haben: behalten Sie ihn, wenn Sie ihn möchten). Wenn Sie *Start mit Windows* aktiviert haben, deaktivieren Sie es zuerst.

**Linux:** Schließen Sie sie (auch aus dem Tray) und löschen Sie `aGoldenFinder.AppImage`, dann `~/aGolden/aGoldenFinder`. Wenn Sie *Beim Anmelden starten* aktiviert haben,
deaktivieren Sie es zuerst (oder löschen Sie die Datei in `~/.config/autostart`).

## Notes

- Windows 10 / 11 (64-Bit) und Linux (64-Bit). Keine Android-Version verfügbar.
- Die Suchmaschinen haben ihre eigenen Nutzungsbedingungen; die App öffnet ihre normalen Webseiten, genau wie Sie es tun würden. Ihre Seiten können sich ändern, was dazu führen kann, dass eine nicht mehr funktioniert, bis die App aktualisiert wird; die App teilt dies dann mit.
- Ein Hobbyprojekt, das wie es ist bereitgestellt wird, ohne Gewährleistung.
- Einen Fehler gefunden? [Eröffnen Sie ein Issue](../../issues/new/choose) (halten Sie persönliche Daten davon fern). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet auch die seit der vorherigen Version geänderten Dateien mit einem Link zum zeilenweisen Vergleich auf.

## Licence

[MIT](LICENSE).

## About

Finden Sie die größte, schärfste Kopie eines Bildes im Web mit den von Ihnen ausgewählten Reverse-Image-Suchmaschinen. Windows und Linux. Kein Konto, keine Nachverfolgung.
