<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Forniscigli un'immagine (un repost, uno screenshot, un ritaglio, una copia modificata) e troverà la copia più grande e nitida disponibile sul web. Per Windows e Linux.

Gratuito e open source. I download vengono generati dal codice presente in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Verifica tu stesso](#checking-it-yourself)).

## Lingue

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero restare in inglese o risultare leggermente rigide. Le correzioni sono benvenute (apri un issue).

L'app si apre nella lingua del tuo dispositivo, se disponibile, altrimenti in inglese. **Impostazioni → Language** la modifica in qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, in cui ogni lingua è scritta con il proprio nome. Tutto il testo è all'interno dell'app (`web/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cervello umano, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cervello umano, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cervello umano, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cervello umano, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Trova"></a><br><b>Trova</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Impostazioni (tutto disattivato)"></a><br><b>Impostazioni (tutto disattivato)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Cronologia (off in initial state)"></a><br><b>Cronologia (off in initial state)</b></td><td></td></tr>
</table>

<sub>Le screenshot mostrano l'interfaccia dell'app stessa, creata da questo codice (il piccolo etichetta *Web* accanto al suo nome indica la modalità di anteprima in cui sono state scattate). Non è presente alcuna screenshot dei risultati di ricerca, volutamente: mostrerebbero le foto di altre persone.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** percorre ogni impostazione: un percorso di passaggi a cui puoi saltare, con le impostazioni di ogni passaggio come grandi card che mostrano cosa hai modificato e **Annulla**, con Indietro e Avanti sempre visibili; se lo chiudi a metà, si riapre allo stesso passaggio. Nulla cambia a meno che tu non lo modifichi; **Mantieni tutto e inizia** lascia tutto come è, e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** lo mostra di nuovo. **Porta le impostazioni da un'altra app aGolden** (disattivato, mostrato solo quando un'altra app aGolden su questo computer ha salvato le sue scelte) copia il tema, la lingua, la barra aGoldenHub e gli interruttori delle finestre di quell'app. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che X e Esci chiedano prima.

Per cercare, due cose devono essere attivate: **Impostazioni → AI/Internet → Internet** (disattivato all'inizio) e almeno un motore in **Impostazioni → Dove cercare** (nessuno all'inizio).

## Cosa fa

- **Dalle una immagine:** un repost, uno screenshot, un ritaglio o una copia modificata (scegli un file, incolla, trascinala o incolla un link). Cerca la **copia più grande e nitida** sul web ed elenca le corrispondenze, dalla più grande in poi, indicando di quanti pixel in più ciascuna è rispetto alla tua. **Diverse immagini o un'intera cartella** restano in coda e vengono cercate una dopo l'altra. Premi l'anteprima della tua immagine, o di una copia, per vederla più grande.
- **La schermata Trova:** in una finestra ampia, i motori di ricerca e gli interruttori *Come cercare* si trovano a sinistra, la zona di rilascio al centro con le istruzioni su come funziona, e le tue ultime ricerche a destra (solo quando Cronologia è attiva).
- **Confronta:** la tua immagine sovrapposta a una copia trovata, divisa da un manico che trascini; la rotella del mouse ingrandisce entrambe insieme. **Confronta, finestra completa** sulla copia migliore, **Confronta** sotto ciascuna copia.
- **Da dove proviene:** con *Esamina le pagine che la mostrano* attivo, la copia migliore mostra il **post più antico** (la pagina più antica che fornisce una data) e l'**autore probabile** (il nome che la pagina indica). Provengono dalle pagine stesse: la pagina più antica trovata non è sempre il primo post.
- **Preferisci copie senza filigrana o bordo (opzionale, disattivato):** le copie vengono confrontate tra loro; una che corrisponde alle altre ovunque viene contrassegnata come **Pulita** e scelta per prima, una con un logo, testo aggiunto o un bordo viene contrassegnata come **Marchio?** (mai nascosta). Richiede almeno tre copie e può essere errata.
- **La Libreria:** **Mantieni nella Libreria** salva una copia nella tua cartella e la elenca nella scheda Libreria con la sua provenienza, solo su questo dispositivo (fino a 400 immagini). Cartelle all'interno della Libreria (etichette: i file restano dove sono stati salvati), una casella di ricerca e ordinamento; su ciascuna immagine: rinomina, apri la pagina di origine, **Cerca una più grande**, sposta in una cartella, rimuovi (il file resta). *Mantieni la copia migliore nella Libreria quando la ricerca termina* (Impostazioni → Salvataggio…) è opzionale (disattivato).
- **Appunti e tasto destro (opzionale, entrambi disattivati):** **Offri una ricerca quando copio un'immagine**: quando porti l'app in primo piano e gli appunti contengono un'immagine, una riga offre di cercarla (gli appunti vengono letti solo in quel momento e nulla viene cercato finché non premi). **"Trova la più grande con aGoldenFinder" nel menu contestuale di Windows** (Windows) aggiunge una riga al menu dei file immagine, dopo un pop-up che spiega cosa fa. Un'immagine passata in questo modo, o rilasciata sul file dell'app, viene cercata.
- **✨ Stima dell'IA (opzionale, disattivato; Impostazioni → AI/Internet parte da Disattivato):** l'IA che scegli guarda una piccola copia della tua immagine, dice cos'è e da dove proviene, e le sue parole vengono cercate anche su Bing Images: questo spesso trova l'originale. Chi risponde è a tua scelta: **Claude** (la tua chiave, `api.anthropic.com`), **OpenRouter** (la tua chiave, `openrouter.ai`; i modelli gratuiti sono eseguiti da provider che potrebbero conservare ciò che invii, e la carta lo indica), **Altro servizio** (qualsiasi indirizzo e chiave compatibili con OpenAI che digiti) o **Su questo PC (Ollama)** (`127.0.0.1:11434`: nulla lascia il tuo computer). Più di uno può essere spuntato: ogni ✨ chiede poi quale risponde. Ogni carta indica dove va e cosa viene inviato.
- **Motori di ricerca che scegli:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu e Sogou (Baidu e Sogou hanno il loro indice: siti di sfondi e repost che gli altri non elencano mai). **Nessuno è attivo all'inizio**: scegli in *Impostazioni → Dove cercare*.
- **Durante una ricerca, Prova anche + <motore>** accanto ai risultati dei motori esegue un motore che hai lasciato disattivato, solo per quella ricerca.
- **Filtri sopra le copie trovate:** *Mostra* (Tutte, Stessa immagine, Più larga (non ritagliata), Copie modificate), *Dimensione* (Qualsiasi, Più grande della tua, 2× o più, 4× o più), *Tipo* (JPG, PNG, WEBP… da ciò che è stato trovato) e *Ordina* (Più grande prima, Corrispondenza più vicina, Per sito). Un filtro nasconde solo: il titolo indica quante sono mostrate, e **Pulisci i filtri** le riporta tutte. I filtri durano fino alla chiusura dell'app; l'ordinamento viene ricordato su questo dispositivo.
- **Nascondi un sito:** sotto ciascuna copia, **Nascondi <sito>** nasconde ogni copia da quel sito, ora e nelle ricerche successive (l'elenco è mantenuto nelle impostazioni dell'app su questo dispositivo). *Impostazioni → Siti nascosti* li elenca; premi uno per mostrarlo di nuovo.
- **Cerca più a fondo:** **Cerca di nuovo da questa** (sulla copia più grande) e **Cerca da questa** (sotto ciascuna copia) cercano quella copia invece della tua immagine, con i motori che hai attivato. *Impostazioni → Cerca più a fondo → Cerca anche una copia specchiata* e *Cerca anche la sua parte centrale* (entrambi disattivati) chiedono di nuovo a ogni motore con la tua immagine ribaltata, e con il suo 70% centrale: una ricerca in più per ogni motore, quindi richiede più tempo e i controlli anti-robot arrivano prima.
- **Come cercare (opzionale, disattivato):** esamina le pagine che la mostrano, includi corrispondenze ritagliate e modificate, mostra anche copie più piccole, inizia la ricerca non appena un'immagine viene rilasciata; *Quanto cercare*: Veloce, Normale o Approfondita.
- **Poi:** **Salva** una copia (in `C:\Users\<you>\aGolden\aGoldenFinder\Files` su Windows, `~/aGolden/aGoldenFinder/Files` su Linux), mantienila nella Libreria, copiala, copia il suo link o apri la pagina da cui proviene. *Salva la migliore da sola quando la ricerca termina* è opzionale (disattivato).
- **Risposte oneste:** se un motore rifiuta la ricerca, chiede un controllo anti-robot o non è raggiungibile, l'app lo dice (ad esempio *"TinEye ha rifiutato la ricerca (errore 405)"*), mai "niente trovato".
- **Cronologia (opzionale, disattivato):** *Mantieni una cronologia delle mie ricerche*: le ultime 25 immagini che hai cercato, con la copia più grande trovata, solo su questo dispositivo. Disattivato: nulla viene mantenuto dopo una ricerca. Disattivarla chiede se eliminare ciò che è già stato mantenuto.
- **Aggiornamenti:** *Controlla gli aggiornamenti* (il pulsante in alto) apre una schermata con ogni passaggio; ciò che sta succedendo ora resta in alto. Un download di aggiornamento interrotto, che non è un programma, o che non sta su un disco pieno viene rifiutato e dice perché. *Controlla gli aggiornamenti all'apertura dell'app* e *Installa subito quando premo Controlla gli aggiornamenti* (Impostazioni → Aggiornamenti) sono opzionali (disattivati).
- **Il tuo aspetto:** temi Light, Dark e AMOLED, dimensione del testo, movimento, opzioni della tray e *Avvia con Windows* (Linux: *Avvia quando accedo*), tutti disattivati. Su Linux l'icona della tray richiede il supporto AppIndicator (su GNOME, un'estensione). Le schede (Trova, Libreria, Cronologia) si trovano nella riga superiore accanto al nome, Impostazioni a destra. La dimensione del testo è lo zoom reale della finestra: al 150% o 200% la riga superiore resta una riga (le cose dell'app si accorciano prima, poi Controlla gli aggiornamenti e Impostazioni diventano icone), e i pop-up e i messaggi restano dentro la finestra.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda.

**Tutto parte spento.** Ogni motore di ricerca e ogni interruttore in Impostazioni è spento la prima volta che lo apri, **Internet** (Impostazioni → AI/Internet) è spento e **Chi risponde ✨** è su **Spento**, e l'app non va online finché non attivi Internet e non avvii una ricerca, oppure non premi *Verifica aggiornamenti*. Il tema segue l'impostazione chiaro / scuro del tuo dispositivo finché non ne scegli uno.

## Impostazioni

- **In una finestra larga** Impostazioni è una lavagna: ogni gruppo è una card, in 2 o 3 colonne, **AI/Internet** per primo, una ricerca in alto (trova anche corrispondenze approssimative), e Aggiornamenti e la Danger zone in fondo. **Dove si trova l'app** mostra il .exe (AppImage) con **Mostra** e **Sposta…** (Avvia con Windows e le scorciatoie lo seguono).
- **AI/Internet:** **Internet** è disattivato all'avvio. Mentre è disattivato, nulla nell'app va online tranne i controlli degli aggiornamenti (che hanno i propri interruttori): nessuna ricerca, nessun link, nessun backup WebDAV, nessuna AI tranne Su questo PC (Ollama). Disattivandolo elenca prima cosa si ferma. **Chi risponde ✨** parte da **Off** (nessun pulsante ✨ da nessuna parte, nulla viene mai inviato a un'AI).
- **Backup (opzionale, off):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'app (le tue chiavi solo in una copia bloccata con una password) va nei luoghi che scegli: **una cartella** (funzionano anche cartelle di OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (solo mentre Internet è attivo), a ogni modifica, una volta al giorno o solo quando premi. **Blocca con una password** crittografa la copia (AES-256-GCM, chiave derivata dalla tua password con scrypt); **Confronta** mostra cosa cambierebbe una copia e **Ripristina** la ripristina (vengono scritti solo i nomi delle impostazioni dell'app). Le copie sono conservate in `C:\Users\<you>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) e nei luoghi che hai scelto.
- **Log:** l'app mantiene un breve elenco dei propri errori solo su questo computer (`Settings\logs\errors.txt`, al massimo 512 KB, un file più vecchio conservato; Reset lo svuota). Nulla viene inviato. **Esporta i miei log** salva una copia con i dettagli personali rimossi prima (il tuo nome utente, il nome di questo computer, la tua cartella home, indirizzi e-mail e internet, chiavi) e la mostra prima che tu la salvi.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenFinder.exe`** dalla [ultima release](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Esegui il file. Non è necessario installare nulla.
3. Il file non è firmato digitalmente (un costo che si ripete ogni anno), quindi Windows potrebbe visualizzare il messaggio *"Windows ha protetto il tuo PC"*: clicca su **Altre informazioni → Esegui comunque**. Per verificare che il file sia stato effettivamente compilato da questo codice, consulta [Verifica personale](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenFinder.AppImage`** dalla [ultima release](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Rendilo eseguibile: tasto destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenFinder.AppImage`.
3. Aprilo. Non c'è nulla da installare, non servono diritti di amministratore. Se non si apre, avvialo da un terminale per capire il motivo; alcuni sistemi necessitano di FUSE 2 per gli AppImage (Ubuntu 24.04 o versioni successive: `sudo apt install libfuse2t64`).

Non esiste ancora una versione per Android. Oppure installalo da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una volta che lo elencherà.

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: ciò che l'app conserva si trova nella sua cartella dedicata (vedi [Dove conserva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove conserva i dati

- **Windows:** tutto ciò che l'app conserva si trova in una singola cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (le sue impostazioni, l'elenco della Library con un'anteprima piccola di ogni immagine, le tue chiavi AI se ne aggiungi, cifrate, `logs` con i suoi errori; la cronologia delle ricerche solo se la attivi), `Files` (le copie che salvi o conservi nella Library, a meno che tu non scelga un'altra cartella), `Backups` (solo se usi Backup) e, se l'app ha bisogno di un programma ausiliario, `bin` (verificato tramite SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenFinder`.
- **Il .exe (o AppImage) può stare in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende dalla sua posizione. Non si
  sposta mai da solo.
- **Se provieni da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella files usata da una versione precedente che contiene ancora
  file continua a essere utilizzata (nulla si sposta da solo).
- **Chiavi e password (le tue chiavi AI, e le password di WebDAV e Backup) sono conservate cifrate:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi dovrai reinserirla la prossima volta).

**Impostazioni → Change…** sceglie un'altra cartella; **Use the default** torna indietro. Quando la cambi, l'app chiede se spostare ciò che è già salvato: nulla viene spostato da una cartella che hai scelto (solo dalla sua cartella Files); qualsiasi altra cosa in quella cartella resta al suo posto, e se non c'è nulla di suo, non viene fatta alcuna domanda. Impostazioni → **This app's folder** → **Open** mostra la cartella dell'app, e **Where the app is** → **Show** mostra il .exe (AppImage) stesso; **Move…** lo copia in una cartella che scegli e riavvia da lì (Start with Windows e i tuoi collegamenti a esso lo seguono; il vecchio file viene eliminato una volta avviato quello nuovo; le sue impostazioni e i suoi file restano dove sono).

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Reads** | Le immagini che gli fornisci (anche una passata tramite la voce del menu contestuale o trascinata sul file dell'app). Gli appunti solo quando premi Incolla, o quando porti l'app in primo piano con *Offri una ricerca quando copio un'immagine* attivato. Nella configurazione iniziale, il `Settings\look.json` di altre app aGolden su questo computer (tema, lingua, barra aGoldenHub, interruttori finestra), solo per offrire **Porta le impostazioni da un'altra app aGolden**. Nient'altro di tuo. |
| **Notes from aGoldenHub** | Mentre l'app è in esecuzione, cerca circa due volte al secondo due piccoli file di nota nella sua cartella `Settings`: `quit.txt`, lasciato da [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) prima di aggiornare, disinstallare o chiudere l'app, o da una seconda copia di questa app quando scegli **Chiudi forzatamente** (la copia aperta si chiude quindi nel modo normale), e `raise.txt`, lasciato da aGoldenHub quando fai clic sull'app lì mentre è già aperta (viene portata in primo piano). L'app elimina la nota e non legge nulla da essa; elimina anche una nota residua all'avvio. Nulla viene inviato online. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (impostazioni, l'elenco della Libreria, le tue chiavi AI crittografate, `logs\errors.txt`, e `look.json` con il tema, la lingua, la barra aGoldenHub e gli interruttori finestra di questa app in modo che la configurazione iniziale di un'altra app aGolden possa offrirli; la tua cronologia solo se la attivi), le copie che salvi o conservi in `C:\Users\<you>\aGolden\aGoldenFinder\Files` (o la cartella che scegli), e le copie di Backup in `Backups` e nei luoghi che hai scelto (solo se attivi Backup). Durante l'installazione di un aggiornamento scelto: il nuovo `.exe` accanto a quello vecchio, sostituito in posizione. |
| **Changes to Windows** | Solo se attivi *Avvia con Windows*: una voce nell'elenco di avvio del tuo utente (Gestione attività → App di avvio), rimossa quando la disattivi. Solo se attivi la voce del menu contestuale: una chiave nella parte del registro relativa al tuo utente (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), scritta con `reg.exe` di Windows e rimossa quando la disattivi, Reset o Disinstalla; se sposti il .exe, la voce lo segue. |
| **Administrator rights** | Mai richieste. |

### Linux
| | |
|---|---|
| **Reads** | Le immagini che gli fornisci (anche una trascinata sul file dell'app). Gli appunti solo quando premi Incolla, o quando porti l'app in primo piano con *Offri una ricerca quando copio un'immagine* attivo. Nella configurazione iniziale, il `Settings/look.json` di altre app aGolden su questo computer, solo per offrire **Porta le impostazioni da un'altra app aGolden**. Nient'altro di tuo. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (impostazioni, l'elenco della Libreria, le tue chiavi AI nel portachiavi di sistema, `logs/errors.txt`, `look.json`; la tua cronologia solo se la attivi), le copie che salvi o conservi in `~/aGolden/aGoldenFinder/Files` (o la cartella che scegli), e le copie di Backup in `Backups` e nei luoghi che hai scelto (solo se attivi Backup). Durante l'installazione di un aggiornamento che hai scelto: il nuovo `.AppImage` viene scaricato accanto a quello in esecuzione e rinominato al suo posto. |
| **Changes to your system** | Solo se attivi *Avvia quando accedo*: un file in `~/.config/autostart`, rimosso quando lo disattivi. |
| **Administrator rights** | Mai richieste. |

## Cosa invia su internet

**Da solo:** niente. Non viene caricato nulla da internet all'apertura (il controllo ortografico è disattivato). Controlla gli aggiornamenti solo quando premi *Controlla gli aggiornamenti*, oppure ogni volta che si apre se attivi *Controlla gli aggiornamenti all'apertura dell'app*. Non si installa mai da solo: premi Aggiorna, a meno che non attivi *Installa subito quando premo Controlla gli aggiornamenti* (in tal caso, un controllo avviato da te installa ciò che trova).

**Impostazioni → AI/Internet → Internet è disattivato di default.** Mentre è disattivato, nulla nell'app va online, tranne i controlli degli aggiornamenti (che hanno i propri interruttori): una ricerca, un link che incolli, un backup WebDAV e ogni AI tranne *Su questo PC (Ollama)* vengono rifiutati con un messaggio che spiega il motivo. Disattivarlo prima elenca cosa viene bloccato.

**Mai il tuo PC o la rete domestica:** prima che l'app recuperi un'immagine o una pagina, ogni indirizzo a cui punta il nome viene verificato, anche dopo ogni reindirizzamento, e gli indirizzi su questo computer o sulla tua rete domestica vengono rifiutati.

Tutto il resto avviene solo quando Internet è attivo e usi la funzione:

- **Una ricerca** (solo quando ne avvii una, con i motori che hai attivato): **la tua immagine** (o il suo link, se proveniva da un link) viene inviata a quei motori: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (il suo indirizzo dei risultati, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Con *Cerca da qui* è quella copia invece della tua immagine; con *Cerca più a fondo* attivo, anche una copia capovolta e la parte centrale della tua immagine. Ciascuno si apre nella propria finestra nascosta all'interno dell'app e funziona come farebbe in un browser, con i propri script e cookie; **i cookie sono mantenuti solo in memoria e dimenticati quando l'app si chiude**. I motori vedono il tuo indirizzo IP, come per qualsiasi ricerca.
- **Confronto:** le immagini nei loro risultati vengono scaricate per essere confrontate con la tua; con *Esamina le pagine che la mostrano* attivo, vengono aperte anche le pagine a cui puntano. Per immagini su alcuni siti ben noti (Twitter/X, Reddit, Imgur, Pinterest, link alle immagini di Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniature di YouTube, ArtStation, 9GAG) prova anche l'indirizzo a piena dimensione di quello stesso sito.
- **Controlli robot:** se un motore ti chiede di dimostrare di non essere un robot, l'app lo segnala e puoi aprire la sua finestra per rispondere tu stesso.
- **Salva / Copia / Mantieni nella Libreria:** scarica la copia che hai scelto, da dove si trova. Premendo l'anteprima di una copia la carica a piena dimensione da lì. **Cercane una più grande** nella Libreria è una nuova ricerca, con i motori che hai attivato.
- **✨ Ipotesi dell'IA** (solo quando hai scelto un'IA e hai attivato l'ipotesi): una piccola copia della tua immagine viene inviata all'IA che hai scelto, con la tua chiave: **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Altro servizio** l'indirizzo che hai digitato; con **Su questo PC (Ollama)** (`127.0.0.1:11434`) non lascia mai il tuo computer. Le parole con cui risponde vengono poi cercate su Bing Images (`www.bing.com`), anche quando Bing non è uno dei tuoi motori.
- **Backup su WebDAV / Nextcloud** (solo se aggiungi quel luogo e Internet è attivo): la copia delle impostazioni viene inviata all'indirizzo che hai digitato, con il nome utente e la password dell'app che hai fornito.
- **Controlli aggiornamento:** `github.com`: dove punta l'indirizzo "ultima release" di questo repository (cioè la versione più recente) e il link di download diretto del file quando premi Aggiorna. GitHub non conta nessuno dei due contro il suo limite orario; se mai dice "troppi", l'app ti indica l'ora in cui riprovare.
- **Apri la pagina:** la apre nel tuo browser, solo quando la clicchi.

- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub in basso nell'app** (disattivata inizialmente) aggiunge una barra che le elenca. Entrambe sono
  semplici link: nulla viene caricato o inviato finché non si fa clic su uno di essi.

Questa è l'elenco completo degli indirizzi nel codice. Non ci sono account, pubblicità, analisi o server di log.

## Finestre di dialogo e finestre di comando

Ogni domanda e messaggio è una finestra di dialogo dell'app, con il suo aspetto. Una finestra di comando viene mostrata solo in due casi, e una finestra di dialogo interna all'app lo comunica prima, specificando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiornamento forzato** o **Installa subito quando premo Cerca aggiornamenti**: il prompt dei comandi di Windows attende che l'app si chiuda, sostituisce la vecchia .exe con la nuova versione, riapre l'app e si chiude da solo) e per **Reimposta l'app** / **Disinstalla** nella Zona di pericolo (completa l'operazione una volta chiusa l'app).

**Senza finestra (Windows):** il proprio `reg.exe` di Windows, una volta all'avvio dell'app, per verificare se la voce nel menu di scelta rapida è presente (e, se hai spostato la .exe, per puntarla alla nuova posizione) e quando attivi o disattivi quella voce. Non viene eseguito nient'altro.

**Chiusura forzata** (proposta quando apri una seconda copia mentre una è già aperta): se la copia aperta viene eseguita come amministratore e Windows rifiuta di chiuderla, una finestra di dialogo lo comunica e chiede prima. Solo dopo **Sì** l'app avvia Windows PowerShell una volta, senza finestra, per richiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito nient'altro. **No** lascia tutto com'è.

La domanda **Uscire …?** (mostrata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** si disattiva **Chiedi prima di uscire**, e Impostazioni lo riattiva. Nessuna altra finestra di dialogo ha una casella del genere; la Zona di pericolo e qualsiasi operazione che sposti o elimini file chiede ogni volta.

## Verificalo tu stesso

- **Il codice:** tutto ciò che l'app esegue si trova in questo repository (`desktop/` e `web/`).
- **Creato da GitHub:** ogni release viene generata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub (Windows e Linux); nulla viene caricato manualmente. Ogni release indica il commit e collega alla build esatta.
- **Attestazioni firmate:** GitHub firma un registro che indica quale build ha creato ciascun file. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 and VirusTotal:** ogni release elenca lo SHA-256 di ciascun file e collega la sua scansione VirusTotal (circa 70 motori antivirus).
- **Nessun server di log:** l'app non ha un indirizzo a cui inviare log o report. La sua lista di errori rimane su questo computer (Impostazioni → Logs).
- **Compila tu stesso:** fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Rimuoverlo

> ⚠️ **Reset the app** e **Uninstall** non possono essere annullati: eliminano le sue impostazioni, l'elenco della Library, le tue chiavi AI, il suo registro degli errori e la cronologia delle ricerche se l'hai attivata. **I file che hai salvato restano** (anche le immagini che hai conservato nella Library) a meno che non spunti la casella qui sotto, e così fanno le copie di Backup (`Backups`, e le posizioni che hai scelto): eliminali tu stesso se vuoi che vengano rimossi.

**Dall'app:** Impostazioni → **Danger zone** (rosso scuro, ripiegato finché non lo apri). Premi un pulsante 3 volte, poi l'app
chiede una volta in più e mostra esattamente cosa viene rimosso e cosa resta; non succede nulla a meno che non tu dica Sì.

- **Reset the app** svuota la sua cartella `Settings` e la riapre. Rimuove anche la voce dal menu di tasto destro e disattiva l'avvio con Windows.
- **Uninstall** rimuove le sue cartelle `Settings` e `bin`, i suoi collegamenti, la voce dal menu di tasto destro e l'avvio con Windows (Linux: all'accesso), poi ti dice
  dove si trova il .exe (viene eliminato solo se si trova all'interno della cartella dell'app; altrimenti eliminalo tu stesso).
  **Le copie che hai salvato restano**, a meno che non spunti **Also delete my saved files (N files, X MB)** (non spuntata all'inizio). Una cartella che
  hai scelto tu resta sempre. La cartella dell'app viene rimossa solo se non contiene più nulla.

**A mano:**

**Windows:** Chiudilo (anche dalla tray) ed elimina `aGoldenFinder.exe` ovunque lo hai messo, poi `C:\Users\<you>\aGolden\aGoldenFinder`
(la sua cartella `Files` contiene ciò che hai salvato e `Backups` le copie di Backup: conservali se vuoi). Se hai attivato *Start with Windows* o la voce dal menu di tasto destro, disattivali prima.

**Linux:** Chiudilo (anche dalla tray) ed elimina `aGoldenFinder.AppImage`, poi `~/aGolden/aGoldenFinder`. Se hai attivato *Start when I sign in*,
disattivalo prima (oppure elimina il suo file in `~/.config/autostart`).

## Note

- Windows 10 / 11 (64-bit) e Linux (64-bit). Nessuna versione per Android al momento.
- I motori di ricerca hanno i propri termini di utilizzo; l'app apre le loro normali pagine web, nello stesso modo in cui lo faresti tu. Le loro pagine possono cambiare, il che può impedire il funzionamento di uno di essi fino all'aggiornamento dell'app; l'app lo comunica quindi.
- Un progetto hobbistico, fornito così com'è, senza garanzia.
- Hai trovato un bug? [Apri un issue](../../issues/new/choose) (non inserire dettagli personali). Un problema di sicurezza? Vedi [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Vedi [CHANGELOG.md](CHANGELOG.md). Ogni rilascio elenca anche i file modificati rispetto al precedente, con un link al confronto riga per riga.

## Licenza

[MIT](LICENSE).

## About

Trova la più grande, più nitida copia di un'immagine sul web, con i motori di ricerca inversa per immagini che scegli. Windows e Linux. Nessun account, nessun tracciamento.
