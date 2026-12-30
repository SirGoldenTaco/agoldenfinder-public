<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Gib ihm ein Bild (ein Re-Post, einen Screenshot, einen Ausschnitt, eine bearbeitete Kopie) und er findet die größte und schärfste Kopie im Web. Für Windows und Linux.

Kostenlos und Open Source. Die Downloads werden von GitHub aus dem Code in diesem Repository erstellt, und du kannst das selbst überprüfen (siehe [Selbst überprüfen](#checking-it-yourself)).

## Sprachen

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 und 繁體中文. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und anschließend
geprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (Issue eröffnen).

Die App öffnet sich in der Sprache Ihres Geräts, sofern diese verfügbar ist, andernfalls auf Englisch. **Einstellungen → Sprache** ändert dies jederzeit: ein einklappbares Menü mit einer Suchbox, in der jede Sprache in ihrer eigenen Bezeichnung angegeben ist. Jeder Text befindet sich in der App selbst (`web/lang/`): nichts wird online übersetzt und nichts wird heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Finden"></a><br><b>Finden</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Einstellungen (alle aus)"></a><br><b>Einstellungen (alle aus)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Verlauf (standardmäßig deaktiviert)"></a><br><b>Verlauf (standardmäßig deaktiviert)</b></td><td></td></tr>
</table>

<sub>Die Screenshots zeigen die eigene Oberfläche der App, erstellt aus diesem Code (das kleine *Web*-Label neben dem Namen ist der Vorschau-Modus, in dem sie aufgenommen wurden). Absichtlich gibt es keinen Screenshot der Suchergebnisse: Diese würden Bilder anderer Personen zeigen.</sub>

## Erster Start

Beim ersten Öffnen (und einmal nach einem Update) führt ein kurzes **Start setup** durch alle Einstellungen: ein Pfad aus Schritten, zwischen denen du springen kannst, wobei die Einstellungen jedes Schritts als große Karten mit deinen Änderungen und **Undo** dargestellt werden; Zurück und Weiter sind immer sichtbar; wird es unterbrochen, öffnet es sich wieder beim selben Schritt. Es ändert sich nichts, es sei denn, du änderst es; **Alles behalten und starten** lässt alles so, wie es ist, und Einstellungen → Start setup → **Start setup erneut ausführen** zeigt es erneut an. **Einstellungen aus einer anderen aGolden-App übernehmen** (aus, wird nur angezeigt, wenn eine andere aGolden-App auf diesem Computer ihre Auswahl gespeichert hat) kopiert das Thema, die Sprache, die aGoldenHub-Leiste und die Fensterumschalter dieser App. **Vor dem Beenden fragen** (Einstellungen, aus) lässt das X und Beenden zuerst fragen.

Zum Suchen müssen zwei Dinge aktiviert sein: **Einstellungen → AI/Internet → Internet** (anfangs aus) und mindestens eine Engine in **Einstellungen → Wo suchen** (anfangs keine).

## Was sie macht

- **Gib ihm ein Bild:** ein Re-Post, ein Screenshot, ein Ausschnitt oder eine bearbeitete Kopie (Datei auswählen, einfügen, ablegen oder einen Link einfügen). Es sucht nach der **größten, schärfsten Kopie** im Web und listet auf, was übereinstimmt, die größte zuerst, mit wie vielen Pixeln mehr jede im Vergleich zu deiner hat. **Mehrere Bilder oder ein ganzes Ordner** warten in einer Warteschlange und werden nacheinander durchsucht. Drücke auf die Vorschau deines Bildes oder auf die einer Kopie, um sie größer anzuzeigen.
- **Der Finden-Bildschirm:** In einem breiten Fenster befinden sich die Suchmaschinen und die *Wie suchen*-Schalter links, die Ablegezone in der Mitte mit einer Erklärung, wie es funktioniert, und deine letzten Suchen rechts (nur wenn Verlauf aktiviert ist).
- **Vergleichen:** Dein Bild, überlagert mit einer gefundenen Kopie, getrennt durch einen Griff, den du ziehst; das Mausrad zoomt beide zusammen. **Vergleichen, Vollbild** auf der besten Kopie, **Vergleichen** unter jeder Kopie.
- **Woher es stammt:** Wenn *Innerhalb der Seiten suchen, die es anzeigen* aktiviert ist, zeigt die beste Kopie den **frühesten Beitrag** (die früheste Seite, die ein Datum angibt) und den **vermutlichen Autor** (den Namen, den diese Seite angibt). Sie stammen von den Seiten selbst: Die früheste gefundene Seite ist nicht immer der erste Beitrag.
- **Kopien ohne Wasserzeichen oder Rand bevorzugen (optional, aus):** Die Kopien werden miteinander verglichen; eine, die überall mit den anderen übereinstimmt, wird mit **Sauber** markiert und zuerst ausgewählt, eine mit einem Logo, hinzugefügtem Text oder einem Rahmen wird mit **Mark?** markiert (nie ausgeblendet). Dafür werden mindestens drei Kopien benötigt und es kann falsch sein.
- **Die Bibliothek:** **In der Bibliothek behalten** speichert eine Kopie in deinem Ordner und listet sie im Bibliothek-Tab mit ihrem Ursprung auf, nur auf diesem Gerät (bis zu 400 Bilder). Ordner innerhalb der Bibliothek (Beschriftungen: Die Dateien bleiben dort, wo sie gespeichert wurden), ein Suchfeld und Sortierung; bei jedem Bild: umbenennen, Quellseite öffnen, **Nach einer größeren suchen**, in einen Ordner verschieben, entfernen (die Datei bleibt). *Die beste Kopie in der Bibliothek behalten, wenn die Suche endet* (Einstellungen → Wird gespeichert…) ist optional (aus).
- **Zwischenablage und Rechtsklick (optional, beide aus):** **Eine Suche anbieten, wenn ich ein Bild kopiere**: Wenn du die App in den Vordergrund bringst und die Zwischenablage ein Bild enthält, bietet eine Zeile an, es zu durchsuchen (die Zwischenablage wird nur dann gelesen und nichts wird durchsucht, bis du drückst). **„Größtes finden mit aGoldenFinder“ im Windows-Rechtsklickmenü** (Windows) fügt eine Zeile zum Menü von Bilddateien hinzu, nach einem Pop-up, das erklärt, was es tut. Ein Bild, das auf diese Weise übergeben oder auf die App-Datei abgelegt wird, wird durchsucht.
- **✨ Vermutung der KI (optional, aus; Einstellungen → KI/Internet startet auf Aus):** Die von dir gewählte KI betrachtet eine kleine Kopie deines Bildes, sagt, was es ist und woher es stammt, und ihre Worte werden auch auf Bing Images durchsucht: Das findet oft das Original. Wer antwortet, ist deine Wahl: **Claude** (dein eigener Schlüssel, `api.anthropic.com`), **OpenRouter** (dein eigener Schlüssel, `openrouter.ai`; kostenlose Modelle werden von Anbietern ausgeführt, die das, was du sendest, möglicherweise aufbewahren, und die Karte sagt das), **Anderer Dienst** (jede OpenAI-kompatible Adresse und jeder Schlüssel, den du eingibst) oder **Auf diesem PC (Ollama)** (`127.0.0.1:11434`: nichts verlässt deinen Computer). Mehrere können ausgewählt werden: Jede ✨ fragt dann, welche antwortet. Jede Karte sagt, wohin es geht und was gesendet wird.
- **Von dir gewählte Suchmaschinen:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu und Sogou (Baidu und Sogou haben ihren eigenen Index: Wallpaper-Seiten und Re-Posts, die die anderen nie auflisten). **Keine ist zuerst aktiv**: Wähle sie in *Einstellungen → Wo suchen*.
- **Während einer Suche, Auch versuchen + <Suchmaschine>** neben den Ergebnissen der Suchmaschinen führt eine Suchmaschine aus, die du deaktiviert hast, nur für diese Suche.
- **Filter über den gefundenen Kopien:** *Anzeigen* (Alle, Gleiches Bild, Breiter (nicht beschnitten), Bearbeitete Kopien), *Größe* (Beliebig, Größer als deine, 2× oder mehr, 4× oder mehr), *Typ* (JPG, PNG, WEBP… aus dem, was gefunden wurde) und *Sortieren* (Größte zuerst, Nächste Übereinstimmung, Nach Seite). Ein Filter blendet nur aus: Der Titel sagt, wie viele angezeigt werden, und **Filter zurücksetzen** bringt sie alle zurück. Filter gelten, bis die App geschlossen wird; die Sortierung wird auf diesem Gerät erinnert.
- **Eine Seite ausblenden:** Unter jeder Kopie blendet **<Seite> ausblenden** jede Kopie von dieser Seite aus, jetzt und in späteren Suchen (die Liste wird in den Einstellungen der App auf diesem Gerät gespeichert). *Einstellungen → Versteckte Seiten* listet sie auf; drücke eine, um sie wieder anzuzeigen.
- **Tiefer suchen:** **Nochmal von dieser suchen** (auf der größten Kopie) und **Von dieser suchen** (unter jeder Kopie) durchsuchen diese Kopie anstelle deines Bildes, mit den Suchmaschinen, die du eingeschaltet hast. *Einstellungen → Tiefer suchen → Auch nach einer gespiegelten Kopie suchen* und *Auch nach dem mittleren Teil suchen* (beide aus) fragen jede Suchmaschine erneut mit deinem gespiegelten Bild und mit dessen mittleren 70 %: eine weitere Suche pro Suchmaschine, daher dauert es länger und Roboterkontrollen kommen früher.
- **Wie suchen (optional, aus):** Innerhalb der Seiten suchen, die es anzeigen, beschnittene und bearbeitete Übereinstimmungen einbeziehen, auch kleinere Kopien anzeigen, die Suche sofort starten, sobald ein Bild abgelegt wird; *Wie weit suchen*: Schnell, Normal oder Tief.
- **Dann:** **Speichern** einer Kopie (nach `C:\Users\<du>\aGolden\aGoldenFinder\Files` auf Windows, `~/aGolden/aGoldenFinder/Files` auf Linux), sie in der Bibliothek behalten, sie kopieren, ihren Link kopieren oder die Seite öffnen, von der sie stammt. *Die beste automatisch speichern, wenn die Suche endet* ist optional (aus).
- **Ehrliche Antworten:** Wenn eine Suchmaschine die Suche verweigert, eine Roboterkontrolle anfordert oder nicht erreichbar ist, sagt die App das (zum Beispiel *„TinEye verweigerte die Suche (Fehler 405)"*), nie „nichts gefunden“.
- **Verlauf (optional, aus):** *Suchverlauf speichern*: Die letzten 25 Bilder, die du durchsucht hast, mit der größten gefundenen Kopie, nur auf diesem Gerät. Aus: Nach einer Suche wird nichts gespeichert. Wenn es deaktiviert wird, wird gefragt, ob das bereits Gespeicherte gelöscht werden soll.
- **Updates:** *Nach Updates suchen* (die Schaltfläche oben) öffnet einen Bildschirm mit jedem Schritt; was gerade passiert, bleibt oben. Ein Update-Download, der abgebrochen wird, kein Programm ist oder auf einer vollen Festplatte nicht passt, wird abgelehnt und sagt warum. *Beim Öffnen der App nach Updates suchen* und *Sofort installieren, wenn ich Nach Updates suchen drücke* (Einstellungen → Updates) sind optional (aus).
- **Dein Look:** Light, Dark und AMOLED-Themen, Textgröße, Bewegung, Tray-Optionen und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alle aus. Auf Linux benötigt das Tray-Symbol AppIndicator-Unterstützung (auf GNOME eine Erweiterung). Die Tabs (Finden, Bibliothek, Verlauf) befinden sich in der oberen Zeile neben dem Namen, Einstellungen rechts. Die Textgröße ist der echte Zoom des Fensters: Bei 150 % oder 200 % bleibt die obere Zeile eine Zeile (die eigenen Elemente der App werden zuerst verkürzt, dann werden Nach Updates suchen und Einstellungen zu Icons), und Pop-ups und Nachrichten bleiben innerhalb des Fensters.
- **Touchscreens:** Wische nach links oder rechts, um Tabs zu wechseln.

**Alles startet aus.** Jede Suchmaschine und jeder Schalter in Einstellungen ist beim ersten Öffnen deaktiviert, **Internet** (Einstellungen → KI/Internet) ist deaktiviert und **Wer antwortet ✨** steht auf **Aus**, und die App geht nicht online, bis Sie Internet aktivieren und eine Suche starten oder auf *Nach Updates suchen* tippen. Das Design folgt der Hell-/Dunkelmodus-Einstellung Ihres Geräts, bis Sie eines auswählen.

## Einstellungen

- **Im breiten Fenster** ist **Einstellungen** ein Board: Jede Gruppe ist eine Karte, in 2 oder 3 Spalten, **KI/Internet** zuerst, eine Suche oben (findet auch ähnliche Treffer), und Updates und die Gefahrenzone unten quer. **Wo die App ist** zeigt die .exe (AppImage) mit **Anzeigen** und **Verschieben…** (Startet mit Windows, und die Shortcuts folgen ihr).
- **KI/Internet:** **Internet** ist standardmäßig aktiv. Während es aus ist, geht nichts in der App online, außer Update-Checks (die haben eigene Schalter): keine Suche, kein Link, kein WebDAV-Backup, keine KI außer Auf diesem PC (Ollama). Wenn man es deaktiviert, wird zuerst aufgelistet, was gestoppt wird. **Wer antwortet ✨** startet auf **Aus** (kein ✨-Button irgendwo, nichts wird jemals an eine KI gesendet).
- **Backup (optional, aus):** Das Speichern-Symbol neben Einstellungen. Eine Kopie der App-Einstellungen (deine Schlüssel nur in einer kopierten, mit Passwort gesperrten Version) geht an die Orte, die du wählst: **ein Ordner** (OneDrive-, Google Drive- oder Dropbox-Ordner funktionieren auch), **ein USB-Stick** (wird kopiert, wenn er eingesteckt ist) oder **WebDAV / Nextcloud** (nur wenn Internet an ist), bei jeder Änderung, einmal am Tag oder nur wenn du drückst. **Mit Passwort sperren** verschlüsselt die Kopie (AES-256-GCM, Schlüssel aus deinem Passwort mit scrypt); **Vergleichen** zeigt, was eine Kopie ändern würde, und **Wiederherstellen** stellt sie wieder her (nur die eigenen Einstellungsnamen der App werden geschrieben). Kopien werden in `C:\Users\<du>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) und an den Orten, die du gewählt hast, aufbewahrt.
- **Protokolle:** Die App führt eine kurze Liste ihrer eigenen Fehler nur auf diesem Computer (`Settings\logs\errors.txt`, maximal 512 KB, eine ältere Datei wird aufbewahrt; Zurücksetzen leert sie). Nichts wird gesendet. **Meine Protokolle exportieren** speichert eine Kopie, wobei zuerst persönliche Details entfernt werden (dein Benutzername, der Name dieses Computers, dein Home-Ordner, E-Mail- und Internetadressen, Schlüssel) und zeigt sie an, bevor du sie speicherst.

## Herunterladen und starten

### Windows 10 / 11 (64-bit)
1. Lade **`aGoldenFinder.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) herunter.
2. Führe es aus. Es muss nichts installiert werden.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows die Meldung *"Windows hat deinen PC geschützt"* anzeigen: Klicke auf **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei wirklich aus diesem Code erstellt wurde, siehe [Selbst prüfen](#checking-it-yourself).

### Linux (64-Bit)
1. Lade **`aGoldenFinder.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) herunter.
2. Mache es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführen erlauben*, oder `chmod +x aGoldenFinder.AppImage`.
3. Öffne es. Nichts zu installieren, keine Administratorrechte erforderlich. Falls es sich nicht öffnet, starte es aus einem Terminal, um den Grund zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

Noch keine Android-Version verfügbar. Oder installiere es von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), sobald es dort gelistet ist.

Die .exe- und die AppImage-Datei können aus jedem beliebigen Ordner ausgeführt werden, in den du sie legst, und du kannst sie jederzeit verschieben: Was die App speichert, befindet sich in
ihrem eigenen Ordner (siehe [Wo die App Daten speichert](#where-it-keeps-things)), niemals daneben.

## Wo sie ihre Daten ablegt

- **Windows:** Alles, was die App speichert, befindet sich in einem Ordner Ihres eigenen Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (deren Einstellungen, die Liste der Library mit einer kleinen Vorschau jedes Bildes, Ihre AI-Keys, falls Sie welche hinzufügen, verschlüsselt, `logs` mit deren eigenen Fehlern; Ihr Suchverlauf nur, wenn Sie ihn aktivieren), `Files` (die Kopien, die Sie speichern oder in der Library behalten, es sei denn, Sie wählen einen anderen Ordner), `Backups` (nur, wenn Sie Backup verwenden) und, falls die App ein Hilfsprogramm benötigt, `bin` (wird vor jedem Start anhand des
  SHA-256-Werts geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann ihn öffnen, daher hat jedes Konto
  auf einem geteilten PC sein eigenes.
- **Linux:** dasselbe, in `~/aGolden/aGoldenFinder`.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und jederzeit verschoben werden: nichts hängt davon ab, wo sie sich befindet. Sie wird nie
  von selbst verschoben.
- **Kommen Sie von einer früheren Version:** deren Einstellungen werden einmalig von `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`) hierher verschoben;
  der alte Ordner wird erst nach Überprüfung der Kopie entfernt. Ein Dateien-Ordner, den eine frühere Version verwendet hat und der noch
  Dateien enthält, wird weiterhin verwendet (nichts wird von selbst verschoben).
- **Keys und Passwörter (Ihre AI-Keys sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** auf Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), auf Linux im
  System-Keyring (ohne Keyring: nur, während die App läuft, sodass Sie es beim nächsten Mal erneut eingeben müssen).

**Einstellungen → Ändern…** wählt einen anderen Ordner; **Standard verwenden** kehrt zurück. Wenn Sie ihn ändern, fragt die App, ob bereits Gespeichertes verschoben werden soll: nichts wird aus einem von Ihnen gewählten Ordner verschoben (nur aus dem eigenen Files-Ordner); alles andere in diesem Ordner bleibt erhalten, und wenn es nichts Eigenes gibt, wird nicht gefragt. Einstellungen → **Ordner dieser App** → **Öffnen** zeigt den eigenen Ordner der App, und **Ort der App** → **Anzeigen** zeigt die .exe (AppImage) selbst an; **Verschieben…** kopiert sie in einen von Ihnen gewählten Ordner und startet von dort neu (Start mit Windows und Ihre Verknüpfungen dazu folgen ihr; die alte Datei wird gelöscht, sobald die neue läuft; deren Einstellungen und Dateien bleiben an ihrem Ort).

## Was sie auf deinem PC anfasst

### Windows
| | |
|---|---|
| **Liest** | Die Bilder, die Sie ihm geben (auch eines, das über den Eintrag im Kontextmenü übergeben oder auf die App-Datei gezogen wird). Die Zwischenablage nur, wenn Sie auf **Einfügen** drücken, oder wenn Sie die App in den Vordergrund bringen, während *Suche anbieten, wenn ich ein Bild kopiere* aktiviert ist. In der Starteinstellung die `Settings\look.json`-Dateien anderer aGolden-Apps auf diesem Computer (Design, Sprache, aGoldenHub-Leiste, Fensterschalter), nur um **Einstellungen aus einer anderen aGolden-App übernehmen** anzubieten. Nichts anderes von Ihnen. |
| **Hinweise von aGoldenHub** | Während die App läuft, sucht sie etwa zweimal pro Sekunde nach zwei kleinen Hinweisdateien in ihrem eigenen `Settings`-Ordner: `quit.txt`, die von [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) vor dem Aktualisieren, Deinstallieren oder Schließen der App hinterlassen wird, oder von einer zweiten Kopie dieser App, wenn Sie deren **Erzwungenes Schließen** wählen (die offene Kopie schließt dann auf normalem Weg), und `raise.txt`, die von aGoldenHub hinterlassen wird, wenn Sie die App dort anklicken, während sie bereits geöffnet ist (sie kommt dann in den Vordergrund). Die App löscht den Hinweis und liest nichts daraus; sie löscht auch einen verbliebenen Hinweis beim Start. Nichts wird online gesendet. |
| **Schreibt** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (Einstellungen, die Liste der Bibliothek, Ihre verschlüsselten KI-Schlüssel, `logs\errors.txt` und `look.json` mit dem Design, der Sprache, der aGoldenHub-Leiste und den Fensterschaltern dieser App, damit die Starteinstellung einer anderen aGolden-App sie anbieten kann; Ihr Verlauf nur, wenn Sie ihn aktivieren), die Kopien, die Sie in `C:\Users\<you>\aGolden\aGoldenFinder\Files` speichern oder dort aufbewahren (oder im Ordner, den Sie wählen), und die Kopien von Backup in `Backups` und den Orten, die Sie ausgewählt haben (nur, wenn Sie Backup aktivieren). Während eine von Ihnen gewählte Aktualisierung installiert wird: die neue `.exe` neben der alten, an Ort und Stelle ausgetauscht. |
| **Änderungen an Windows** | Nur, wenn Sie *Mit Windows starten* aktivieren: Ein Eintrag in der Autostartliste Ihres Benutzers (Task-Manager → Startprogramme), der entfernt wird, wenn Sie es deaktivieren. Nur, wenn Sie den Eintrag im Kontextmenü aktivieren: Ein Schlüssel im Bereich Ihrer eigenen Benutzereinstellungen in der Registry (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), geschrieben mit dem eigenen `reg.exe` von Windows und entfernt, wenn Sie es deaktivieren, Zurücksetzen oder Deinstallieren; wenn Sie die .exe verschieben, folgt der Eintrag ihr. |
| **Administratorrechte** | Nie angefordert. |

### Linux
| | |
|---|---|
| **Reads** | Die Bilder, die du ihm gibst (auch eines, das auf die Datei der App gezogen wird). Die Zwischenablage nur, wenn du auf Einfügen drückst, oder wenn du die App in den Vordergrund bringst und *Suche anbieten, wenn ich ein Bild kopiere* aktiviert ist. In der Starteinstellung die `Settings/look.json`-Dateien anderer aGolden-Apps auf diesem Computer, nur um **Einstellungen aus einer anderen aGolden-App übernehmen** anzubieten. Nichts anderes von dir. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (Einstellungen, die Liste der Bibliothek, deine AI-Keys im System-Keyring, `logs/errors.txt`, `look.json`; dein Verlauf nur, wenn du ihn aktivierst), die Kopien, die du in `~/aGolden/aGoldenFinder/Files` speicherst oder behältst (oder den Ordner, den du wählst), und die Kopien von Backup in `Backups` und den Orten, die du gewählt hast (nur, wenn du Backup aktivierst). Während ein Update, das du gewählt hast, installiert wird: Das neue `.AppImage` wird neben dem heruntergeladen, das du ausführst, und darüber umbenannt. |
| **Changes to your system** | Nur, wenn du *Beim Anmelden starten* aktivierst: eine Datei in `~/.config/autostart`, entfernt, wenn du es deaktivierst. |
| **Administrator rights** | Nie angefordert. |

## Was über das Internet gesendet wird

**Von selbst:** nichts. Beim Öffnen wird nichts aus dem Internet geladen (der Rechtschreibprüfer ist aus). Es wird nur nach Updates gesucht, wenn Sie auf *Nach Updates suchen* klicken, oder jedes Mal beim Öffnen, wenn Sie *Beim Öffnen der App nach Updates suchen* aktivieren. Es installiert nie von selbst: Sie klicken auf Aktualisieren, es sei denn, Sie aktivieren *Sofort installieren, wenn ich auf Nach Updates suche klicke* (dann installiert eine von Ihnen gestartete Prüfung, was sie findet).

**Einstellungen → KI/Internet → Internet ist standardmäßig aus.** Während es aus ist, geht nichts in der App online, außer die Update-Prüfungen (die haben eigene Schalter): Eine Suche, ein eingefügter Link, ein WebDAV-Backup und jede KI außer *Auf diesem PC (Ollama)* werden mit einer Meldung abgelehnt, die den Grund angibt. Wenn Sie es zuerst ausschalten, wird aufgelistet, was gestoppt wird.

**Nie Ihr eigener PC oder Ihr Heimnetzwerk:** Bevor die App ein Bild oder eine Seite lädt, wird jede Adresse, auf die ihr Name verweist, geprüft, auch nach jedem Weiterleitungsschritt, und Adressen auf diesem Computer oder in Ihrem Heimnetzwerk werden abgelehnt.

Alles andere passiert nur, wenn Internet aktiviert ist und Sie die Funktion verwenden:

- **Eine Suche** (nur wenn du eine startest, mit den Suchmaschinen, die du eingeschaltet hast): **dein Bild** (oder dessen Link, falls es von einem Link stammt) wird an diese Suchmaschinen gesendet: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (deren Ergebnisadresse, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Mit *Von hier suchen* wird diese Kopie anstelle deines Bildes verwendet; bei aktiviertem *Tiefer suchen* auch eine umgekehrte Kopie und der mittlere Teil deines Bildes. Jede öffnet sich in ihrem eigenen versteckten Fenster innerhalb der App und läuft so, wie es in einem Browser laufen würde, mit eigenen Skripten und Cookies; **die Cookies werden nur im Arbeitsspeicher gespeichert und vergessen, wenn die App geschlossen wird**. Die Suchmaschinen sehen deine IP-Adresse, wie bei jeder Suche.
- **Vergleichen:** Die Bilder auf deren Ergebnissen werden heruntergeladen, um sie mit deinen zu vergleichen; bei aktiviertem *Innerhalb der Seiten suchen, die es anzeigen*, werden auch die Seiten geöffnet, auf die sie verweisen. Für Bilder auf einigen bekannten Seiten (Twitter/X, Reddit, Imgur, Pinterest, Discord-Bildlinks, Wikimedia, Tumblr, Google/Blogger, Flickr, YouTube-Vorschaubilder, ArtStation, 9GAG) wird auch die Vollbildadresse derselben Seite versucht.
- **Roboterprüfungen:** Wenn eine Suchmaschine dich bittet, nachzuweisen, dass du kein Roboter bist, teilt die App dies mit und du kannst ihr Fenster öffnen, um es selbst zu beantworten.
- **Speichern / Kopieren / In der Bibliothek behalten:** Lädt die Kopie herunter, die du gewählt hast, von dort, wo sie sich befindet. Wenn du die Vorschau einer Kopie drückst, wird sie dort ebenfalls in voller Größe geladen. **Nach einer größeren suchen** in der Bibliothek ist eine neue Suche, mit den Suchmaschinen, die du eingeschaltet hast.
- **✨ KI-Vermutung** (nur wenn du eine KI gewählt und die Vermutung eingeschaltet hast): Eine kleine Kopie deines Bildes wird an die von dir gewählte KI gesendet, mit deinem eigenen Schlüssel: **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Andere Dienst** die Adresse, die du eingegeben hast; bei **Auf diesem PC (Ollama)** (`127.0.0.1:11434`) verlässt sie nie deinen Computer. Die Wörter, mit denen sie antwortet, werden dann in Bing Images (`www.bing.com`) gesucht, auch wenn Bing nicht eine deiner Suchmaschinen ist.
- **Sicherung auf WebDAV / Nextcloud** (nur wenn du diesen Ort hinzufügst und Internet aktiv ist): Die Kopie der Einstellungen wird an die Adresse gesendet, die du eingegeben hast, mit dem Benutzernamen und App-Passwort, die du angegeben hast.
- **Aktualisierungsprüfungen:** `github.com`: Wo die „Neueste Veröffentlichung“-Adresse dieses Repositories hinweist (das ist die neueste Version), und der direkte Downloadlink der Datei, wenn du auf Aktualisieren drückst. GitHub zählt weder das eine noch das andere gegen sein stündliches Limit; wenn es jemals „zu viele“ sagt, teilt die App dir die Zeit mit, zu der du es erneut versuchen kannst.
- **Seite öffnen:** Öffnet sie in deinem Browser, nur wenn du darauf klickst.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps, mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **aGoldenHub-Leiste am unteren Rand der App anzeigen** (anfangs deaktiviert) fügt eine Leiste hinzu, die durch diese führt. Beide sind
  einfache Links: Es wird nichts geladen oder gesendet, bis Sie auf einen klicken.

Das ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analysen und keinen Protokollierungsserver.

## Pop-ups und Befehlfenster

Jede Frage und jede Meldung ist ein eigenes Pop-up der App mit eigenem Design. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up innerhalb der App kündigt dies vorher an und erklärt, was es tut: während eine Installation läuft (**Update to v…**, **Force update** oder **Install right away when I press Check for updates**: Die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe durch die neue Version, öffnet die App erneut und schließt sich dann) und für **Reset the app** / **Uninstall** im Bereich Danger zone (es führt den Vorgang aus, sobald die App geschlossen ist).

**Ohne Fenster (Windows):** Das eigene `reg.exe` von Windows, einmal beim Start der App, um zu prüfen, ob der Eintrag im Kontextmenü vorhanden ist (und, falls Sie die .exe verschoben haben, um ihn auf den neuen Ort zu verweisen), sowie beim Aktivieren oder Deaktivieren dieses Eintrags. Es wird nichts anderes ausgeführt.

**Erzwungenes Beenden** (wird angeboten, wenn eine zweite Kopie geöffnet wird, während bereits eine geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Beenden verweigert, erscheint ein Popup, das dies mitteilt und zunächst fragt. Erst nach **Ja** startet die App Windows PowerShell einmalig, ohne Fenster, um Windows um Administratorrechte zu bitten (Windows zeigt seine eigene Abfrage) und diese Kopie zu beenden; es wird nichts anderes ausgeführt. **Nein** lässt alles unverändert.

Die **Beenden …?**-Frage (wird angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) enthält ein **Nicht mehr fragen**-Kästchen: Wenn dieses angekreuzt und **Beenden** gedrückt wird, wird **Vor dem Beenden fragen** deaktiviert, und Einstellungen aktiviert es wieder. Kein anderes Pop-up hat ein solches Kästchen; die Gefahrenzone und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst nachprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `web/`).
- **Von GitHub erstellt:** Jede Version wird von GitHub Actions aus diesem Code erstellt ([`.github/workflows/build.yml`](.github/workflows/build.yml)), auf den eigenen Maschinen von GitHub (Windows und Linux); nichts wird manuell hochgeladen. Jede Version benennt den Commit und verlinkt den exakten Build.
- **Signierte Attestierungen:** GitHub signiert einen Nachweis darüber, welcher Build jede Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 und VirusTotal:** Jede Veröffentlichung listet den SHA-256-Hash jeder Datei auf und verlinkt deren VirusTotal-Scan (ca. 70 Antivirus-Engines).
- **Kein Log-Server:** Die App hat keine Adresse, an die Logs oder Berichte gesendet werden. Ihre eigene Fehlerliste bleibt auf diesem Computer (Einstellungen → Logs).
- **Selbst bauen:** Fork das Repo und führe den *Build apps*-Workflow aus, oder auf deinem PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Entfernen

> ⚠️ **App zurücksetzen** und **Deinstallieren** sind nicht rückgängig zu machen: Sie löschen die Einstellungen, die Liste der Bibliothek, deine AI-Keys, das Fehlerprotokoll und deinen Suchverlauf, falls du ihn aktiviert hast. **Von dir gespeicherte Dateien bleiben erhalten** (auch die Bilder, die du in der Bibliothek aufbewahrt hast), es sei denn, du aktivierst das Kästchen unten. Ebenso bleiben die Kopien der Sicherungen (`Backups` und die von dir gewählten Orte) erhalten: Lösche sie selbst, falls du sie entfernen möchtest.

**Über die App:** Einstellungen → **Gefahrenzone** (dunkelrot, eingeklappt, bis du sie öffnest). Drücke eine Schaltfläche 3-mal, dann fragt die App noch einmal nach und zeigt genau an, was gelöscht und was behalten wird; es passiert nichts, solange du nicht Ja sagst.

- **App zurücksetzen** leert den `Settings`-Ordner und öffnet ihn erneut. Es entfernt auch den Eintrag im Kontextmenü und deaktiviert das Starten mit Windows.
- **Deinstallieren** entfernt `Settings` und `bin`, die Verknüpfungen, den Eintrag im Kontextmenü und das Starten mit Windows (Linux: beim Anmelden), und zeigt dir dann an, wo sich die .exe befindet (sie wird nur gelöscht, wenn sie sich im Ordner der App befindet; andernfalls löschst du sie selbst).
  **Von dir gespeicherte Kopien bleiben erhalten**, es sei denn, du aktivierst **Auch meine gespeicherten Dateien löschen (N Dateien, X MB)** (standardmäßig deaktiviert). Ein von dir selbst gewählter Ordner bleibt immer erhalten. Der Ordner der App wird nur gelöscht, wenn nichts mehr darin enthalten ist.

**Manuell:**

**Windows:** Schließe die App (auch aus dem Systembereich) und lösche `aGoldenFinder.exe`, wo auch immer du sie abgelegt hast, dann `C:\Users\<you>\aGolden\aGoldenFinder`
(der `Files`-Ordner enthält deine gespeicherten Dateien und `Backups` die Kopien der Sicherungen: Behalte sie, falls du sie brauchst). Falls du *Mit Windows starten* oder den Eintrag im Kontextmenü aktiviert hast, deaktiviere sie zuerst.

**Linux:** Schließe die App (auch aus dem Systembereich) und lösche `aGoldenFinder.AppImage`, dann `~/aGolden/aGoldenFinder`. Falls du *Beim Anmelden starten* aktiviert hast,
deaktiviere es zuerst (oder lösche seine Datei in `~/.config/autostart`).

## Hinweise

- Windows 10 / 11 (64-Bit) und Linux (64-Bit). Noch keine Android-Version.
- Die Suchmaschinen haben eigene Nutzungsbedingungen; die App öffnet deren normale Webseiten, genau wie du es selbst tun würdest. Ihre Seiten können sich ändern, wodurch eine Suchmaschine vorübergehend nicht funktioniert, bis die App aktualisiert wird; die App weist dann entsprechend darauf hin.
- Ein Hobbyprojekt, bereitgestellt wie es ist, ohne Gewährleistung.
- Einen Fehler gefunden? [Issue eröffnen](../../issues/new/choose) (persönliche Daten bitte weglassen). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Was sich geändert hat

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet außerdem die seit der vorherigen Version geänderten Dateien auf, mit einem Link zum zeilenweisen Vergleich.

## Lizenz

[MIT](LICENSE).

## Über

Finde die größte und schärfste Kopie eines Bildes im Web, mit den umgekehrten Bildsuchmaschinen deiner Wahl. Windows und Linux. Kein Konto, keine Verfolgung.
