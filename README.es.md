<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

# aGoldenFinder

Dale una imagen (una publicación repetida, una captura de pantalla, un recorte, una copia editada) y encuentra la copia más grande y nítida en la web. Para Windows y Linux.

Gratuito y de código abierto. Las descargas se crean a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos excepto el inglés fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o sonar un poco rígidas. Las correcciones son bienvenidas (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Settings → Language** lo cambia en cualquier
momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito en su propio nombre. Todo el texto está en la propia app
(`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Buscar</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Ajustes (todo desactivado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>Historial (desactivado inicialmente)</b></td><td></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la app creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). No hay captura de pantalla de los resultados de búsqueda a propósito: mostrarían imágenes de otras personas.</sub>

## Primera ejecución

La primera vez que lo abras (y una vez después de una actualización), un breve **Asistente de configuración inicial** te guiará a través de cada configuración, una pantalla a la vez. Nada cambia a menos que lo modifiques; **Omitir el asistente de configuración inicial** deja todo como está, y Configuración → Asistente de configuración inicial → **Ejecutar el asistente de configuración inicial de nuevo** lo muestra de nuevo. **Preguntar antes de salir** (Configuración, desactivado) hace que el botón de cerrar y salir pregunte primero.

## Qué hace

- **Dale una imagen:** un repost, una captura de pantalla, un recorte o una copia editada (elige un archivo, pégalo, arrástralo o pega un enlace). Busca la **copia más grande y nítida** en la web y enumera las que coinciden, de la más grande a la más pequeña, con cuántos píxeles más tiene cada una que la tuya.
- **Motores de búsqueda que eliges:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu y Sogou (Baidu y Sogou tienen su propio índice: sitios de fondos de pantalla y reposts que los demás nunca listan). **Ninguno está activado al principio**: selecciónalos en *Configuración → Dónde buscar*.
- **Durante una búsqueda, También prueba + <motor>** junto a los resultados de los motores ejecuta un motor que dejaste desactivado, solo para esa búsqueda.
- **Filtros sobre las copias encontradas:** *Mostrar* (Todas, Misma imagen, Más amplia (sin recortar), Copias editadas), *Tamaño* (Cualquiera, Más grande que la tuya, 2× o más, 4× o más), *Tipo* (JPG, PNG, WEBP… de lo que se encontró) y *Ordenar* (La más grande primero, Coincidencia más cercana, Por sitio). Un filtro solo oculta: el título indica cuántas se muestran y **Borrar los filtros** las devuelve todas. Los filtros duran hasta que se cierra la aplicación; el orden se recuerda en este dispositivo.
- **Ocultar un sitio:** debajo de cada copia, **Ocultar <sitio>** oculta cada copia de ese sitio, ahora y en búsquedas posteriores (la lista se guarda en la configuración de la aplicación en este dispositivo). *Configuración → Sitios ocultos* los enumera; presiona uno para volver a mostrarlo.
- **Buscar más a fondo:** **Buscar de nuevo desde esta** (en la copia más grande) y **Buscar desde esta** (debajo de cada copia) buscan esa copia en lugar de tu imagen, con los motores que activaste. *Configuración → Buscar más a fondo → También buscar una copia reflejada* y *También buscar su parte media* (ambos desactivados) le preguntan a cada motor de nuevo con tu imagen volteada y con su 70 % medio: una búsqueda más por motor cada vez, por lo que tarda más y los controles de robots llegan antes.
- **Cómo buscar (opcional, desactivado):** buscar dentro de las páginas que la muestran, incluir coincidencias recortadas y editadas, mostrar copias más pequeñas también, comenzar a buscar tan pronto como se suelta una imagen; *Qué tan lejos buscar*: Rápido, Normal o Profundo.
- **Luego:** **Guardar** una copia (en `C:\Users\<you>\aGolden\aGoldenFinder\Files` en Windows, `~/aGolden/aGoldenFinder/Files` en Linux), copiarla, copiar su enlace o abrir la página de la que proviene. *Guardar la mejor por sí sola cuando termine la búsqueda* es opcional (desactivado).
- **Respuestas honestas:** si un motor rechaza la búsqueda, pide un control de robot o no se puede alcanzar, la aplicación lo indica (por ejemplo *"TinEye rechazó la búsqueda (error 405)"*), nunca "no se encontró nada".
- **Historial (opcional, desactivado):** *Guardar un historial de mis búsquedas*: las últimas 25 imágenes que buscaste, con la copia más grande encontrada, solo en este dispositivo. Desactivado: no se guarda nada después de una búsqueda. Desactivarlo pregunta si se debe eliminar lo que ya se guardó.
- **Actualizaciones:** *Buscar actualizaciones* (el botón en la parte superior). *Buscar actualizaciones cuando se abra la aplicación* e *Instalar inmediatamente cuando presione Buscar actualizaciones* (Configuración → Actualizaciones) son opcionales (desactivados).
- **Tu apariencia:** Temas claro, oscuro y AMOLED, tamaño de texto, opciones de bandeja del sistema y *Iniciar con Windows* (Linux: *Iniciar cuando inicie sesión*), todo desactivado. En Linux, el icono de la bandeja del sistema necesita soporte para AppIndicator (en GNOME, una extensión).

**Todo comienza desactivado.** Cada motor de búsqueda y cada interruptor en Configuración están apagados la primera vez que abres la aplicación, y la app no se conecta a internet hasta que inicias una búsqueda o pulsas *Buscar actualizaciones*. El tema sigue la configuración de claro/oscuro de tu dispositivo hasta que eliges uno.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenFinder.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Ejecútalo. No requiere instalación.
3. El archivo no está firmado digitalmente (eso cuesta dinero cada año), por lo que Windows podría mostrar *"Windows protegió tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo realmente se compiló a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenFinder.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar el archivo como programa*, o `chmod +x aGoldenFinder.AppImage`.
3. Ábrelo. No hay nada que instalar, no se necesitan derechos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o posterior: `sudo apt install libfuse2t64`).

Aún no hay versión para Android. O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una vez que lo liste.

El .exe y el AppImage se ejecutan desde cualquier carpeta que elijas, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en su propia carpeta (ver [Where it keeps things](#where-it-keeps-things)), nunca junto a ella.

## Donde guarda las cosas

- **Windows:** todo lo que la app guarda está en una carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (su configuración; tu historial de búsqueda solo si lo activas), `Files` (las copias que guardas, a menos que elijas otra carpeta) y, si la app necesita un programa auxiliar, `bin` (verificado con su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, así que cada cuenta
  en un PC compartido tiene la suya propia.
- **Linux:** lo mismo, en `~/aGolden/aGoldenFinder`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo en cualquier momento: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Migrando desde una versión anterior:** su configuración se mueve aquí una vez desde `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que todavía contiene
  archivos sigue siendo utilizada (nada se mueve por sí solo).

**Settings → Cambiar…** elige otra carpeta; **Usar la predeterminada** vuelve atrás. Cuando lo cambias, la app pregunta si quieres mover lo que ya está guardado: nada se mueve desde una carpeta que elegiste (solo desde su propia carpeta Files); cualquier otra cosa en esa carpeta permanece, y si no hay nada propio, no se pregunta nada. Settings → **Carpeta de esta app** → **Abrir** muestra dónde está la app en sí.

## Lo que afecta en tu PC

### Windows
| | |
|---|---|
| **Lee** | La imagen que le proporciones. Nada más tuyo. |
| **Notas de aGoldenHub** | Mientras la aplicación se ejecuta, busca aproximadamente dos veces por segundo dos pequeños archivos de nota en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges su **Cerrar forzadamente** (la copia abierta se cierra de forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (aparece en primer plano). La aplicación elimina la nota y no lee nada de ella; también elimina una copia sobrante al iniciarse. Nada se envía en línea. |
| **Escribe** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (configuración; tu historial solo si lo activas) y las copias que guardas en `C:\Users\<you>\aGolden\aGoldenFinder\Files` (o la carpeta que elijas). Mientras una actualización que elijas se instala: el nuevo `.exe` junto al antiguo, intercambiado en su lugar. |
| **Cambios en Windows** | Solo si activas *Iniciar con Windows*: una entrada en la lista de inicio de tu usuario (Administrador de tareas → Aplicaciones de inicio), eliminada cuando lo desactivas. |
| **Derechos de administrador** | Nunca se solicita. |

### Linux
| | |
|---|---|
| **Lee** | La imagen que le proporciones. Nada más tuyo. |
| **Escribe** | `~/aGolden/aGoldenFinder/Settings` (configuración; tu historial solo si lo activas) y las copias que guardes en `~/aGolden/aGoldenFinder/Files` (o la carpeta que elijas). Durante una actualización que elijas: la nueva `.AppImage` se descarga junto a la que estás ejecutando y la reemplaza. |
| **Cambios en tu sistema** | Solo si activas *Iniciar al iniciar sesión*: un archivo en `~/.config/autostart`, que se elimina cuando lo desactivas. |
| **Derechos de administrador** | Nunca se solicitan. |

## Lo que envía a través de internet

**Por sí solo:** nada. Nada se carga de internet cuando se abre (el corrector ortográfico está desactivado). Solo comprueba si hay actualizaciones cuando presionas *Buscar actualizaciones*, o cada vez que se abre si activas *Comprobar actualizaciones al abrir la aplicación*. Nunca se instala solo: presionas Actualizar, a menos que actives *Instalar inmediatamente cuando presione Buscar actualizaciones* (entonces una comprobación que inicias instala lo que encuentra).

Todo lo demás ocurre solo cuando usas la función:

- **Una búsqueda** (solo cuando la inicias, con los motores que activaste): **tu imagen** (o su enlace, si provino de un enlace) va a esos motores: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (su dirección de resultados, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Con *Buscar desde esto* es esa copia en lugar de tu imagen; con *Buscar más a fondo* activado, también una copia volteada y la parte central de tu imagen. Cada uno se abre en su propia ventana oculta dentro de la aplicación y se ejecuta como lo haría en un navegador, con sus propios scripts y cookies; **las cookies se mantienen solo en la memoria y se olvidan cuando se cierra la aplicación**. Los motores ven tu dirección IP, como en cualquier búsqueda.
- **Comparando:** las imágenes en sus resultados se descargan para compararlas con la tuya; con *Buscar dentro de las páginas que lo muestran* activado, también se abren las páginas a las que apuntan. Para imágenes en algunos sitios conocidos (Twitter/X, Reddit, Imgur, Pinterest, enlaces de imágenes de Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniaturas de YouTube, ArtStation, 9GAG) también intenta la misma dirección de tamaño completo del sitio.
- **Comprobaciones de robot:** si un motor te pide que demuestres que no eres un robot, la aplicación lo indica y puedes abrir su ventana para responder tú mismo.
- **Guardar / Copiar:** descarga la copia que elegiste, desde donde sea.
- **Comprobaciones de actualización:** `github.com`: donde apunta la dirección de "nueva versión" de este repositorio (es decir, la versión más reciente), y el enlace de descarga directa del archivo cuando presionas Actualizar. GitHub no cuenta ninguno de los dos para su límite por hora; si alguna vez dice "demasiadas", la aplicación te indica cuándo volver a intentarlo.
- **Abrir la página:** la abre en tu navegador, solo cuando haces clic en ella.

- **La tarjeta y la barra de aGoldenHub** (Configuración → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada por defecto) añade una barra que recorre todas ellas. Ambos son
  simples enlaces: no se carga ni se envía nada hasta que hagas clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, no hay anuncios, no hay analíticas y no hay servidor de registro. 🚀

## Ventanas emergentes y ventanas de comando

Cada pregunta y mensaje es una ventana emergente propia de la app, con su propia apariencia. Una ventana de comando solo aparece en dos casos, y una ventana emergente dentro de la app lo indica primero, junto con lo que hace: durante la instalación de una actualización (**Actualizar a v…**, **Forzar actualización** o **Instalar inmediatamente al pulsar Comprobar actualizaciones**: el propio indicador de comandos de Windows espera a que la app se cierre, coloca la nueva versión en lugar del .exe antiguo, abre la app de nuevo y se cierra), y para **Restablecer la app** / **Desinstalar** en la Zona de peligro (finaliza la tarea una vez que la app se ha cerrado).

**Cerrar forzadamente** (ofrecido al abrir una segunda copia mientras una ya está abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, aparece una ventana emergente que lo indica y pregunta primero. Solo después de **Sí** la app inicia Windows PowerShell una vez, sin ventana, para pedir a Windows derechos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo como está.

La pregunta **¿Salir de…?** (mostrada cuando **Preguntar antes de salir** está activada) tiene una casilla **No volver a preguntar**: marcarla y pulsar **Salir** desactiva **Preguntar antes de salir**, y Configuración lo vuelve a activar. Ninguna otra ventana emergente tiene dicha casilla; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Comprobarlo por ti mismo

- **El código:** todo el código que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada lanzamiento se crea con GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada lanzamiento nombra el commit y enlaza al build exacto.
- **Atestaciones firmadas:** GitHub firma un registro de qué build creó cada archivo. Con el [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 y VirusTotal:** cada lanzamiento lista el SHA-256 de cada archivo y enlaza a su escaneo en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registro:** la aplicación no tiene ninguna dirección a la que enviar registros o informes.
- **Compílalo tú mismo:** bifurca el repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminándolo

> ⚠️ **Restablecer la app** y **Desinstalar** no se pueden deshacer: borran su configuración y su historial de búsqueda si lo activaste. **Los archivos que guardaste permanecen** a menos que marques la casilla de abajo.

**Desde la app:** Configuración → **Zona de peligro** (rojo oscuro, plegada hasta que la abras). Presiona un botón 3 veces, luego la app
te pregunta una vez más y muestra exactamente qué se va y qué permanece; nada sucede a menos que digas Sí.

- **Restablecer la app** vacía su carpeta `Settings` y la abre de nuevo.
- **Desinstalar** elimina sus carpetas `Settings` y `bin`, sus accesos directos y al inicio con Windows (Linux: al iniciar sesión), luego te
  indica dónde está el .exe (también se elimina solo si está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Las copias que guardaste permanecen**, a menos que marques **También eliminar mis archivos guardados (N archivos, X MB)** (desmarcada por defecto). Una carpeta que
  elegiste siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**A mano:**

**Windows:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenFinder.exe` donde lo hayas puesto, luego `C:\Users\<you>\aGolden\aGoldenFinder`
(su carpeta `Files` contiene lo que guardaste: consérvala si la quieres). Si activaste *Iniciar con Windows*, desactívala primero.

**Linux:** Cierra la app (también desde la bandeja del sistema) y elimina `aGoldenFinder.AppImage`, luego `~/aGolden/aGoldenFinder`. Si activaste *Iniciar al iniciar sesión*,
desactívala primero (o elimina su archivo en `~/.config/autostart`).

## Notes

- Windows 10 / 11 (64-bit) y Linux (64-bit). No hay versión para Android todavía.
- Los motores de búsqueda tienen sus propios términos de uso; la app abre sus páginas web normales, de la misma manera que tú lo harías. Sus páginas pueden cambiar, lo que puede impedir que uno funcione hasta que la app se actualice; la app te lo indica entonces.
- Un proyecto personal, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abrir un issue](../../issues/new/choose) (evita incluir datos personales). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md).

## Qué ha cambiado

Consulta [CHANGELOG.md](CHANGELOG.md). Cada lanzamiento también enumera los archivos modificados desde el anterior, con un enlace a la comparación línea por línea.

## Licence

[MIT](LICENSE).

## About

Encuentra la copia más grande y nítida de una imagen en la web, con los motores de búsqueda de imágenes inversas que elijas. Windows y Linux. Sin cuenta, sin seguimiento.
