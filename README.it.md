<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

# aGoldenFinder

Forniscigli un'immagine (un repost, uno screenshot, un ritaglio, una copia modificata) e troverà la copia più grande e nitida sul web. Per Windows e Linux.

Gratuito e open source. I download sono creati a partire dal codice in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o suonare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in
qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno dell'app stessa (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): mente umana, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mente umana, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mente umana, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mente umana, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Trova</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Impostazioni (tutto disattivato)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>Cronologia (inizialmente disattivata)</b></td><td></td></tr>
</table>

<sub>Gli screenshot sono l'interfaccia dell'app realizzata con questo codice (la piccola etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono stati scattati). Non c'è uno screenshot dei risultati di ricerca di proposito: mostrerebbe immagini di altre persone.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, una schermata alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui nuovamente la configurazione iniziale** la mostra di nuovo. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma.

## A cosa serve

- **Dai una foto:** un repost, uno screenshot, un ritaglio o una copia modificata (scegli un file, incollalo, trascinalo o incolla un link). Cerca la **copia più grande e nitida** sul web e elenca le corrispondenze, dalla più grande alla più piccola, indicando di quanti pixel in più è rispetto alla tua.
- **Motori di ricerca che scegli:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu e Sogou (Baidu e Sogou hanno il loro indice: siti di sfondi e repost che gli altri non elencano). **Nessuno è attivo all'inizio**: selezionali in *Impostazioni → Dove cercare*.
- **Durante una ricerca, Prova anche + <motore>** accanto ai risultati dei motori di ricerca esegue un motore che hai lasciato disattivato, solo per quella ricerca.
- **Filtri sopra le copie trovate:** *Mostra* (Tutte, Immagine identica, Più ampia (non ritagliata), Copie modificate), *Dimensione* (Qualsiasi, Più grande della tua, 2× o più, 4× o più), *Tipo* (JPG, PNG, WEBP… da ciò che è stato trovato) e *Ordina* (Dalla più grande, Corrispondenza più vicina, Per sito). Un filtro nasconde solo: il titolo indica quante vengono mostrate e **Cancella i filtri** le ripristina tutte. I filtri rimangono attivi fino alla chiusura dell'app; l'ordinamento viene memorizzato su questo dispositivo.
- **Nascondi un sito:** sotto ogni copia, **Nascondi <sito>** nasconde ogni copia da quel sito, ora e nelle ricerche successive (l'elenco viene conservato nelle impostazioni dell'app su questo dispositivo). *Impostazioni → Siti nascosti* li elenca; premine uno per mostrarlo di nuovo.
- **Cerca più a fondo:** **Cerca di nuovo da questa** (sulla copia più grande) e **Cerca da questa** (sotto ogni copia) cercano quella copia invece della tua, con i motori di ricerca che hai attivato. *Impostazioni → Cerca più a fondo → Cerca anche una copia speculare* e *Cerca anche la sua parte centrale* (entrambi disattivati) richiedono a ciascun motore di ricerca di nuovo con la tua immagine capovolta e con la sua parte centrale del 70%: una ricerca in più per motore, quindi ci vuole più tempo e i controlli robot arrivano prima.
- **Come cercare (opzionale, disattivato):** cerca all'interno delle pagine che la mostrano, includi corrispondenze ritagliate e modificate, mostra anche copie più piccole, inizia a cercare non appena viene rilasciata un'immagine; *Quanto cercare*: Veloce, Normale o Approfondito.
- **Poi:** **Salva** una copia (in `C:\Users\<you>\aGolden\aGoldenFinder\Files` su Windows, `~/aGolden/aGoldenFinder/Files` su Linux), copiala, copia il suo link o apri la pagina da cui proviene. *Salva automaticamente la migliore quando la ricerca termina* è opzionale (disattivato).
- **Risposte oneste:** se un motore di ricerca rifiuta la ricerca, richiede un controllo robot o non è raggiungibile, l'app lo indica (ad esempio *"TinEye ha rifiutato la ricerca (errore 405)"*), mai "nessuna corrispondenza trovata".
- **Cronologia (opzionale, disattivato):** *Conserva la cronologia delle mie ricerche*: le ultime 25 immagini che hai cercato, con la copia più grande trovata, solo su questo dispositivo. Disattivato: nulla viene conservato dopo una ricerca. Disattivandolo ti viene chiesto se eliminare ciò che è già stato conservato.
- **Aggiornamenti:** *Controlla aggiornamenti* (il pulsante in alto). *Controlla aggiornamenti all'apertura dell'app* e *Installa subito quando premo Controlla aggiornamenti* (Impostazioni → Aggiornamenti) sono opzionali (disattivati).
- **Il tuo aspetto:** temi Chiaro, Scuro e AMOLED, dimensione del testo, opzioni della barra delle applicazioni e *Avvia con Windows* (Linux: *Avvia quando effettuo l'accesso*), tutto disattivato. Su Linux l'icona della barra delle applicazioni richiede il supporto AppIndicator (su GNOME, un'estensione).

**Tutto ha inizio.** Ogni motore di ricerca e ogni interruttore nelle Impostazioni sono disattivati la prima volta che apri l'app, e l'app non si connette online finché non avvii una ricerca o premi *Verifica aggiornamenti*. Il tema segue l'impostazione chiara/scura del tuo dispositivo finché non ne scegli uno.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenFinder.exe`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Esegui il file. Non è necessaria alcuna installazione.
3. Il file non è firmato digitalmente (questo ha un costo annuale), quindi Windows potrebbe visualizzare *"Windows ha protetto il tuo PC"*: clicca **Maggiori informazioni → Esegui comunque**. Per assicurarti che il file sia effettivamente costruito da questo codice, consulta [Verificalo tu stesso](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenFinder.AppImage`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Rendilo eseguibile: clic destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenFinder.AppImage`.
3. Aprilo. Non c'è nulla da installare, non servono diritti di amministratore. Se non si apre, avvialo da terminale per capire perché; alcuni sistemi necessitano di FUSE 2 per le AppImage (Ubuntu 24.04 o successivo: `sudo apt install libfuse2t64`).

Non è ancora disponibile una versione per Android. Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una volta che sarà presente.

Il file .exe e l'AppImage si eseguono da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: l'app salva i dati nella
sua cartella (vedi [Dove salva i dati](#where-it-keeps-things)), mai accanto ad esso.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (le sue impostazioni; la cronologia di ricerca solo se la attivi), `Files` (le copie che salvi, a meno che tu non scelga un'altra cartella) e, se l'app necessita di un programma di supporto, `bin` (verificato con il suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenFinder`.
- **L' .exe (o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella Files utilizzata da una versione precedente che contiene ancora
  file continua ad essere utilizzata (nulla si sposta da solo).

**Settings → Cambia…** seleziona un'altra cartella; **Usa l'impostazione predefinita** torna indietro. Quando la cambi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella rimane, e se non c'è nulla di suo, non viene chiesto nulla. Settings → **Cartella di questa app** → **Apri** mostra dove si trova l'app stessa.

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Legge** | L'immagine che gli fornisci. Nient'altro di tuo. |
| **Note da aGoldenHub** | Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di notifica nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli **Forza chiusura** (la copia aperta si chiude normalmente), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche un residuo all'avvio. Niente viene inviato online. |
| **Scrive** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (impostazioni; la tua cronologia solo se la attivi) e le copie che salvi in `C:\Users\<you>\aGolden\aGoldenFinder\Files` (o la cartella che scegli). Durante un aggiornamento scelto: il nuovo `.exe` accanto a quello vecchio, sostituito al suo posto. |
| **Modifiche a Windows** | Solo se attivi *Avvia con Windows*: una voce nella lista di avvio del tuo utente (Task Manager → App di avvio), rimossa quando la disattivi. |
| **Diritti di amministratore** | Non richiesti mai. |

### Linux
| | |
|---|---|
| **Legge** | L'immagine che gli fornisci. Nient'altro di tuo. |
| **Scrive** | `~/aGolden/aGoldenFinder/Settings` (impostazioni; la tua cronologia solo se la attivi) e le copie che salvi in `~/aGolden/aGoldenFinder/Files` (o nella cartella che scegli). Durante un aggiornamento che scegli: la nuova `.AppImage` viene scaricata accanto a quella in esecuzione e la sovrascrive. |
| **Modifiche al tuo sistema** | Solo se attivi *Avvia all'accesso*: un file in `~/.config/autostart`, rimosso quando lo disattivi. |
| **Privilegi di amministratore** | Non richiesti. |

## Cosa invia tramite internet

**Di per sé:** nulla. Non viene caricato nulla da internet all'apertura (il correttore ortografico è disattivato). Controlla gli aggiornamenti solo quando premi *Verifica aggiornamenti*, o ogni volta che si apre se attivi *Verifica aggiornamenti all'apertura dell'app*. Non si installa da solo: premi Aggiorna, a meno che tu non attivi *Installa subito quando premo Verifica aggiornamenti* (in tal caso, un controllo che avvii installa ciò che trova).

Tutto il resto avviene solo quando utilizzi la funzione:

- **Una ricerca** (solo quando la inizi, con i motori che hai attivato): **la tua immagine** (o il suo link, se proveniva da un link) viene inviata a questi motori: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (il suo indirizzo dei risultati, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Con *Cerca da questo* viene inviata quella copia invece della tua immagine; con *Cerca più a fondo* attivato, anche una copia capovolta e la parte centrale della tua immagine. Ognuno si apre in una finestra nascosta all'interno dell'app e funziona come farebbe in un browser, con i suoi script e cookie; **i cookie vengono conservati solo in memoria e dimenticati quando l'app si chiude**. I motori vedono il tuo indirizzo IP, come per qualsiasi ricerca.
- **Confronto:** le immagini nei loro risultati vengono scaricate per essere confrontate con la tua; con *Esamina le pagine che le mostrano* attivato, anche le pagine a cui puntano vengono aperte. Per le immagini su alcuni siti noti (Twitter/X, Reddit, Imgur, Pinterest, link alle immagini di Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniature di YouTube, ArtStation, 9GAG) prova anche l'indirizzo completo della stessa dimensione del sito.
- **Controlli robot:** se un motore ti chiede di dimostrare di non essere un robot, l'app lo comunica e puoi aprire la sua finestra per rispondere tu stesso.
- **Salva / Copia:** scarica la copia che hai scelto, da dove si trova.
- **Controlli aggiornamenti:** `github.com`: dove punta l'indirizzo "ultima versione" di questo repository (cioè l'ultima versione), e il link di download diretto del file quando premi Aggiorna. GitHub non conta nessuno dei due ai fini del suo limite orario; se dovesse mai dire "troppe richieste", l'app ti indica quando riprovare.
- **Apri la pagina:** la apre nel tuo browser, solo quando ci fai clic.

- **La scheda e la barra di aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app aGolden pubbliche, con un collegamento a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra di aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che scorre attraverso di esse. Entrambi sono
  semplici collegamenti: nulla viene caricato o inviato finché non ne clicchi uno.

Questa è la lista completa degli indirizzi nel codice. Non ci sono account, pubblicità, analisi o server di log.

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Forza aggiornamento**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua richiesta) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: selezionandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiede conferma ogni volta.

## Verifica manuale

- **Il codice:** tutto il codice eseguito dall'app si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento alla build esatta.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'hash SHA-256 di ogni file e fornisce un collegamento alla scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **Compilalo tu stesso:** clona il repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuovendolo

> ⚠️ **Ripristina l'app** e **Disinstalla** non possono essere annullate: cancellano le sue impostazioni e la cronologia delle tue ricerche se l'hai attivata. **I file che hai salvato rimangono** a meno che tu non spunti la casella qui sotto.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
ti chiede ancora una volta e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e l'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il file .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti, eliminalo tu stesso).
  **Le copie che hai salvato rimangono**, a meno che tu non spunti **Elimina anche i miei file salvati (N file, X MB)** (deselezionata inizialmente). Una cartella che
  hai scelto tu rimane sempre. La cartella dell'app va solo se non è rimasto nulla al suo interno.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenFinder.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenFinder`
(la sua cartella `Files` contiene ciò che hai salvato: conservala se la vuoi). Se hai attivato *Avvia con Windows*, disattivala prima.

**Linux:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenFinder.AppImage`, quindi `~/aGolden/aGoldenFinder`. Se hai attivato *Avvia all'accesso*,
disattivala prima (o elimina il suo file in `~/.config/autostart`).

## Notes

- Windows 10 / 11 (64-bit) e Linux (64-bit). Nessuna versione Android per ora.
- I motori di ricerca hanno i propri termini di utilizzo; l'app apre le loro normali pagine web, nello stesso modo in cui lo faresti tu. Le loro pagine possono cambiare, il che può impedire il funzionamento di uno fino all'aggiornamento dell'app; l'app lo segnala.
- Un progetto hobby, fornito così com'è, senza garanzia.
- Hai trovato un bug? [Apri una segnalazione](../../issues/new/choose) (evita di includere dettagli personali). Un problema di sicurezza? Consulta [SECURITY.md](.github/SECURITY.md).

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md). Ogni rilascio elenca anche i file modificati rispetto a quello precedente, con un link al confronto riga per riga.

## Licence

[MIT](LICENSE).

## About

Trova la copia più grande e nitida di un'immagine sul web, con i motori di ricerca immagini inversa che scegli. Windows e Linux. Nessun account, nessun tracciamento.
