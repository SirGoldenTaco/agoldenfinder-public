<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Esta página se tradujo automáticamente y puede contener errores. La página en inglés es la referencia: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Dale una imagen (un reenvío, una captura de pantalla, un recorte, una copia editada) y encontrará la copia más grande y nítida de la web. Para Windows y Linux.

Gratis y de código abierto. Las descargas se generan a partir del código de este repositorio por GitHub, y puedes verificarlo tú mismo (ver [Verificarlo tú mismo](#checking-it-yourself)).

## Idiomas

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 idiomas: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 y 繁體中文. Todos, excepto el inglés, fueron traducidos con un modelo de IA local y luego
revisados: algunas líneas pueden permanecer en inglés o leerse un poco rígidas. Se aceptan correcciones (abre un issue).

La app se abre en el idioma de tu dispositivo si lo tiene, en inglés en caso contrario. **Ajustes → Idioma** lo cambia en cualquier momento: un menú que puedes plegar, con una caja de búsqueda, cada idioma escrito con su propio nombre. Todo el texto está en la propia app (`web/lang/`): nada se traduce en línea y nada se descarga.

## Agradecimientos especiales

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): cerebro humano, pruebas e ideas
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): cerebro humano, pruebas e ideas
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): cerebro humano, pruebas e ideas
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): cerebro humano, pruebas e ideas

## Vista previa

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Buscar"></a><br><b>Buscar</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Ajustes (todo desactivado)"></a><br><b>Ajustes (todo desactivado)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Historial (apagado al principio)"></a><br><b>Historial (apagado al principio)</b></td><td></td></tr>
</table>

<sub>Las capturas de pantalla son la propia interfaz de la aplicación creada a partir de este código (la pequeña etiqueta *Web* junto a su nombre es el modo de vista previa en el que se tomaron). No hay ninguna captura de pantalla de los resultados de búsqueda a propósito: mostrarían las fotos de otras personas.</sub>

## Primer inicio

La primera vez que lo abras (y una vez después de una actualización), un breve **Start setup** recorre cada ajuste: un camino de pasos por los que puedes saltar, con los ajustes de cada paso como tarjetas grandes que muestran lo que cambiaste y **Undo**, con Atrás y Siguiente siempre a la vista; si se cierra a mitad, vuelve a abrirse en el mismo paso. Nada cambia a menos que lo cambies; **Keep everything and start** deja todo como está, y Ajustes → Start setup → **Run the start setup again** lo muestra de nuevo. **Bring settings from another aGolden app** (desactivado, se muestra solo cuando otra aplicación aGolden en este ordenador ha guardado sus opciones) copia el tema, el idioma, la barra aGoldenHub y los interruptores de ventana de esa aplicación. **Ask before quitting** (Ajustes, desactivado) hace que la X y Salir pregunten primero.

Para buscar, hay que activar dos cosas: **Ajustes → AI/Internet → Internet** (desactivado al principio) y al menos un motor en **Ajustes → Dónde buscar** (ninguno al principio).

## Qué hace

- **Dale una imagen:** un reenvío, una captura de pantalla, un recorte o una copia editada (elige un archivo, pega, suéltalo o pega un enlace). Busca la **copia más grande y nítida** en la web y enumera las coincidencias, de la más grande a la más pequeña, indicando cuántos píxeles más tiene cada una que la tuya. **Varias imágenes o una carpeta completa** esperan en una cola y se buscan una tras otra. Presiona la vista previa de tu imagen, o la de una copia, para verla más grande.
- **La pantalla Buscar:** en una ventana ancha, los motores y los interruptores de *¿Cómo buscar?* están a la izquierda, la zona de arrastre en el centro con cómo funciona, y tus últimas búsquedas a la derecha (solo cuando Historial está activado).
- **Comparar:** tu imagen superpuesta sobre una copia encontrada, dividida por un control que arrastras; la rueda del ratón hace zoom en ambas a la vez. **Comparar, ventana completa** en la mejor copia, **Comparar** bajo cada copia.
- **De dónde viene:** con *Busca dentro de las páginas que la muestran* activado, la mejor copia muestra la **publicación más antigua** (la página más antigua que da una fecha) y el **autor probable** (el nombre que da esa página). Proviene de las propias páginas: la página más antigua encontrada no siempre es la primera publicación.
- **Preferir copias sin marca de agua o borde (opcional, desactivado):** las copias se comparan entre sí; una que coincide con las demás en todas partes se etiqueta como **Limpia** y se elige primero, una con un logotipo, texto añadido o un marco se etiqueta como **Marca?** (nunca se oculta). Necesita al menos tres copias y puede estar mal.
- **La Biblioteca:** **Guardar en la Biblioteca** guarda una copia en tu carpeta y la lista en la pestaña Biblioteca con su origen, solo en este dispositivo (hasta 400 imágenes). Carpetas dentro de la Biblioteca (etiquetas: los archivos se quedan donde se guardaron), un cuadro de búsqueda y ordenación; en cada imagen: renombrar, abrir la página de origen, **Buscar una más grande**, mover a una carpeta, eliminar (el archivo se queda). *Guardar la mejor copia en la Biblioteca al terminar la búsqueda* (Ajustes → Guardando) es opcional (desactivado).
- **Portapapeles y clic derecho (opcional, ambos desactivados):** **Ofrecer una búsqueda cuando copio una imagen**: cuando pones la aplicación al frente y el portapapeles contiene una imagen, una línea ofrece buscarla (el portapapeles se lee solo entonces, y no se busca nada hasta que presiones). **"Buscar la más grande con aGoldenFinder" en el menú de clic derecho de Windows** (Windows) añade una línea al menú de los archivos de imagen, después de una ventana emergente que dice qué hace. Una imagen entregada de esa manera, o soltada en el archivo de la aplicación, se busca.
- **✨ La suposición de la IA (opcional, desactivado; Ajustes → IA/Internet empieza en Desactivado):** la IA que elijas mira una copia pequeña de tu imagen, dice qué es y de dónde viene, y sus palabras se buscan también en Bing Images: eso a menudo encuentra el original. Quién responde es tu elección: **Claude** (tu propia clave, `api.anthropic.com`), **OpenRouter** (tu propia clave, `openrouter.ai`; los modelos gratuitos son ejecutados por proveedores que pueden conservar lo que envías, y la tarjeta lo dice), **Otro servicio** (cualquier dirección y clave compatibles con OpenAI que escribas) o **En este PC (Ollama)** (`127.0.0.1:11434`: nada sale de tu computadora). Se pueden marcar varias: cada ✨ luego pregunta cuál responde. Cada tarjeta dice a dónde va y qué se envía.
- **Motores de búsqueda que eliges:** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu y Sogou (Baidu y Sogou tienen su propio índice: sitios de fondos de pantalla y reenvíos que los otros nunca listan). **Ninguno está activado al principio**: elígelos en *Ajustes → Dónde buscar*.
- **Durante una búsqueda, También probar + <motor>** junto a los resultados de los motores ejecuta un motor que dejaste desactivado, solo para esa búsqueda.
- **Filtros sobre las copias encontradas:** *Mostrar* (Todas, Misma imagen, Más ancha (sin recortar), Copias editadas), *Tamaño* (Cualquiera, Más grande que la tuya, 2× o más, 4× o más), *Tipo* (JPG, PNG, WEBP… de lo que se encontró) y *Ordenar* (Más grande primero, Coincidencia más cercana, Por sitio). Un filtro solo oculta: el título dice cuántas se muestran, y **Limpiar los filtros** las trae todas de vuelta. Los filtros duran hasta que la aplicación se cierra; la ordenación se recuerda en este dispositivo.
- **Ocultar un sitio:** bajo cada copia, **Ocultar <sitio>** oculta cada copia de ese sitio, ahora y en búsquedas posteriores (la lista se guarda en los ajustes de la aplicación en este dispositivo). *Ajustes → Sitios ocultos* los lista; presiona uno para mostrarlo de nuevo.
- **Buscar más a fondo:** **Buscar de nuevo desde esta** (en la copia más grande) y **Buscar desde esta** (bajo cada copia) buscan esa copia en lugar de tu imagen, con los motores que activaste. *Ajustes → Buscar más a fondo → También buscar una copia reflejada* y *También buscar su parte central* (ambos desactivados) piden a cada motor de nuevo con tu imagen invertida, y con su 70 % central: una búsqueda más por cada motor, por lo que toma más tiempo y las comprobaciones de robot llegan antes.
- **¿Cómo buscar? (opcional, desactivado):** busca dentro de las páginas que la muestran, incluir coincidencias recortadas y editadas, mostrar también copias más pequeñas, empezar a buscar en cuanto se suelte una imagen; *¿Hasta dónde buscar?*: Rápido, Normal o Profundo.
- **Luego:** **Guardar** una copia (a `C:\Users\<you>\aGolden\aGoldenFinder\Files` en Windows, `~/aGolden/aGoldenFinder/Files` en Linux), guardarla en la Biblioteca, copiarla, copiar su enlace o abrir la página de la que vino. *Guardar la mejor sola al terminar la búsqueda* es opcional (desactivado).
- **Respuestas honestas:** si un motor rechaza la búsqueda, pide una comprobación de robot o no se puede alcanzar, la aplicación lo dice (por ejemplo *"TinEye rechazó la búsqueda (error 405)"*), nunca "nada encontrado".
- **Historial (opcional, desactivado):** *Mantener un historial de mis búsquedas*: las últimas 25 imágenes que buscaste, con la copia más grande encontrada, solo en este dispositivo. Desactivado: nada se guarda después de una búsqueda. Al desactivarlo se pregunta si se debe eliminar lo que ya está guardado.
- **Actualizaciones:** *Comprobar actualizaciones* (el botón de arriba) abre una pantalla con cada paso; lo que está pasando ahora se queda arriba. Una descarga de actualización que se corta, no es un programa, o no cabe en un disco lleno se rechaza y dice por qué. *Comprobar actualizaciones cuando se abra la aplicación* e *Instalar de inmediato cuando presione Comprobar actualizaciones* (Ajustes → Actualizaciones) son opcionales (desactivados).
- **Tu apariencia:** temas Claro, Oscuro y AMOLED, tamaño del texto, movimiento, opciones de bandeja y *Iniciar con Windows* (Linux: *Iniciar cuando me conecto*), todos desactivados. En Linux el icono de bandeja necesita soporte de AppIndicator (en GNOME, una extensión). Las pestañas (Buscar, Biblioteca, Historial) están en la fila superior junto al nombre, Ajustes a la derecha. El tamaño del texto es el zoom real de la ventana: al 150% o 200% la fila superior se queda en una fila (las cosas propias de la aplicación se acortan primero, luego Comprobar actualizaciones y Ajustes se convierten en iconos), y las ventanas emergentes y mensajes se quedan dentro de la ventana.
- **Pantallas táctiles:** desliza a la izquierda o a la derecha para cambiar de pestaña.

**Todo empieza apagado.** Cada motor de búsqueda y cada interruptor en Ajustes está apagado la primera vez que lo abres, **Internet** (Ajustes → AI/Internet) está apagado y **Quién responde ✨** está en **Apagado**, y la app no se conecta a internet hasta que actives Internet y inicies una búsqueda, o presiones *Check for updates*. El tema sigue la configuración de claro / oscuro de tu dispositivo hasta que elijas uno.

## Ajustes

- **En una ventana ancha** Ajustes es un tablero: cada grupo es una tarjeta, en 2 o 3 columnas, **AI/Internet** primero, una búsqueda arriba (también encuentra coincidencias cercanas), y Updates y la Danger zone en la parte inferior. **Where the app is** muestra el .exe (AppImage) con **Show** y **Move…** (Start with Windows y los accesos directos lo siguen).
- **AI/Internet:** **Internet** está desactivado al inicio. Mientras está desactivado, nada en la app se conecta a internet excepto las comprobaciones de actualización (tienen sus propios interruptores): no hay búsqueda, no hay enlaces, no hay copia de seguridad WebDAV, no hay IA excepto On this PC (Ollama). Al desactivarlo, primero se lista lo que se detiene. **Who answers ✨** comienza en **Off** (no hay ningún botón ✨ en ninguna parte, nada se envía nunca a una IA).
- **Backup (opcional, desactivado):** el icono de guardar junto a Ajustes. Una copia de los ajustes de la app (tus claves solo en una copia bloqueada con contraseña) se envía a los lugares que elijas: **una carpeta** (las carpetas de OneDrive, Google Drive o Dropbox también funcionan), **una unidad USB** (se copia cuando está conectada) o **WebDAV / Nextcloud** (solo mientras Internet está activado), cada cambio, una vez al día o solo cuando pulses. **Lock with a password** cifra la copia (AES-256-GCM, clave derivada de tu contraseña con scrypt); **Compare** muestra lo que cambiaría una copia y **Bring back** la restaura (solo se escriben los nombres de ajustes propios de la app). Las copias se guardan en `C:\Users\<you>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) y en los lugares que elegiste.
- **Logs:** la app mantiene una lista breve de sus propios errores solo en este equipo (`Settings\logs\errors.txt`, máximo 512 KB, se conserva un archivo anterior; Reset lo vacía). No se envía nada. **Export my logs** guarda una copia con los detalles personales eliminados primero (tu nombre de usuario, el nombre de este equipo, tu carpeta de inicio, direcciones de correo electrónico e internet, claves) y la muestra antes de guardarla.

## Descargar y ejecutar

### Windows 10 / 11 (64-bit)
1. Descarga **`aGoldenFinder.exe`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Ejecútalo. No hay nada que instalar.
3. El archivo no tiene firma digital (eso cuesta dinero cada año), por lo que Windows puede mostrar *"Windows ha protegido tu PC"*: haz clic en **Más información → Ejecutar de todos modos**. Para asegurarte de que el archivo se ha creado realmente a partir de este código, consulta [Verificarlo tú mismo](#checking-it-yourself).

### Linux (64-bit)
1. Descarga **`aGoldenFinder.AppImage`** desde la [última versión](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Hazlo ejecutable: clic derecho → Propiedades → *Permitir ejecutar archivo como programa*, o `chmod +x aGoldenFinder.AppImage`.
3. Ábrelo. No hay nada que instalar, no requiere permisos de administrador. Si no se abre, inícialo desde una terminal para ver por qué; algunos sistemas necesitan FUSE 2 para AppImages (Ubuntu 24.04 o más reciente: `sudo apt install libfuse2t64`).

Aún no hay versión para Android. O instálalo desde [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) una vez que lo liste.

El .exe y el AppImage se ejecutan desde cualquier carpeta donde los coloques, y puedes moverlos en cualquier momento: lo que la aplicación guarda está en
su propia carpeta (ver [Dónde guarda las cosas](#where-it-keeps-things)), nunca junto a ella.

## Dónde guarda las cosas

- **Windows:** todo lo que la app guarda está en una sola carpeta de tu propia cuenta de Windows, `C:\Users\<you>\aGolden\aGoldenFinder`:
  `Settings` (sus ajustes, la lista de la Biblioteca con una pequeña vista previa de cada imagen, tus claves de IA si añades alguna, cifradas, `logs` con sus propios errores; tu historial de búsqueda solo si lo activas), `Files` (las copias que guardas o conservas en la Biblioteca, a menos que elijas otra carpeta), `Backups` (solo si usas Backup) y, si la app necesita un programa auxiliar, `bin` (verificado contra su
  SHA-256 antes de cada inicio; nada se ejecuta desde una carpeta temporal). Solo tu cuenta puede abrirla, por lo que cada cuenta
  en un PC compartido tiene la suya.
- **Linux:** lo mismo, en `~/aGolden/aGoldenFinder`.
- **El .exe (o AppImage) puede estar en cualquier carpeta** y puedes moverlo cuando quieras: nada depende de dónde esté. Nunca
  se mueve por sí solo.
- **Si vienes de una versión anterior:** sus ajustes se mueven aquí una vez desde `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  la carpeta antigua se elimina solo después de verificar la copia. Una carpeta de archivos que una versión anterior usaba y que aún contiene
  archivos sigue usándose (nada se mueve por sí solo).
- **Las claves y contraseñas (tus claves de IA, y las contraseñas de WebDAV y Backup) se guardan cifradas:** en Windows con la protección propia de Windows para tu cuenta (DPAPI), en Linux en el
  almacén de claves del sistema (sin almacén de claves: solo mientras la app está en ejecución, por lo que la vuelves a introducir la próxima vez).

**Ajustes → Change…** elige otra carpeta; **Use the default** vuelve atrás. Cuando lo cambias, la app pregunta si se mueve lo que ya está guardado: nada se mueve desde una carpeta que elegiste (solo desde su propia carpeta Files); lo demás en esa carpeta se queda, y si no hay nada propio, no se pregunta nada. Ajustes → **This app's folder** → **Open** muestra la carpeta propia de la app, y **Where the app is** → **Show** muestra el .exe (AppImage) en sí; **Move…** lo copia a una carpeta que elijas y reinicia desde allí (Start with Windows y tus accesos directos a él lo siguen; el archivo antiguo se elimina una vez que el nuevo se ejecuta; sus ajustes y archivos se quedan donde están).

## Qué toca en tu PC

### Windows
| | |
|---|---|
| **Reads** | Las imágenes que le proporciones (también una entregada por la entrada del menú contextual o arrastrada al archivo de la aplicación). El portapapeles solo cuando presionas Pegar, o cuando pones la aplicación al frente con *Ofrecer una búsqueda cuando copio una imagen* activado. En la configuración inicial, el `Settings\look.json` de otras aplicaciones aGolden en este equipo (tema, idioma, barra de aGoldenHub, conmutadores de ventana), solo para ofrecer **Traer ajustes de otra aplicación aGolden**. Nada más tuyo. |
| **Notes from aGoldenHub** | Mientras la aplicación está en ejecución, busca aproximadamente dos veces por segundo dos pequeños archivos de notas en su propia carpeta `Settings`: `quit.txt`, dejado por [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) antes de actualizar, desinstalar o cerrar la aplicación, o por una segunda copia de esta aplicación cuando eliges su **Forzar cierre** (la copia abierta luego se cierra de la forma normal), y `raise.txt`, dejado por aGoldenHub cuando haces clic en la aplicación allí mientras ya está abierta (viene al frente). La aplicación elimina la nota y no lee nada de ella; también elimina una residual al iniciar. Nada se envía en línea. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (ajustes, la lista de la Biblioteca, tus claves de IA cifradas, `logs\errors.txt`, y `look.json` con el tema, idioma, barra de aGoldenHub y conmutadores de ventana de esta aplicación para que la configuración inicial de otra aplicación aGolden pueda ofrecerlos; tu historial solo si lo activas), las copias que guardas o conservas en `C:\Users\<you>\aGolden\aGoldenFinder\Files` (o la carpeta que elijas), y las copias de Backup en `Backups` y los lugares que elegiste (solo si activas Backup). Mientras se instala una actualización que elegiste: el nuevo `.exe` junto al antiguo, intercambiado en su lugar. |
| **Changes to Windows** | Solo si activas *Iniciar con Windows*: una entrada en la lista de inicio de tu usuario (Administrador de tareas → Aplicaciones de inicio), eliminada cuando la desactivas. Solo si activas la entrada del menú contextual: una clave en la parte del registro de tu propio usuario (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), escrita con el propio `reg.exe` de Windows y eliminada cuando la desactivas, Reinicias o Desinstalas; si mueves el .exe, la entrada lo sigue. |
| **Administrator rights** | Nunca se solicitan. |

### Linux
| | |
|---|---|
| **Lee** | Las imágenes que le proporciones (también una soltada en el archivo de la aplicación). El portapapeles solo cuando presionas Pegar, o cuando pones la aplicación al frente con *Ofrecer una búsqueda cuando copio una imagen* activado. En la configuración inicial, el `Settings/look.json` de otras aplicaciones aGolden en este equipo, solo para ofrecer **Traer ajustes de otra aplicación aGolden**. Nada más tuyo. |
| **Escribe** | `~/aGolden/aGoldenFinder/Settings` (ajustes, la lista de la Biblioteca, tus claves de IA en el anillo de claves del sistema, `logs/errors.txt`, `look.json`; tu historial solo si lo activas), las copias que guardas o mantienes en `~/aGolden/aGoldenFinder/Files` (o la carpeta que elijas), y las copias de Copia de seguridad en `Backups` y los lugares que elegiste (solo si activas Copia de seguridad). Mientras se instala una actualización que elijas: el nuevo `.AppImage` se descarga junto al que estás ejecutando y se renombra sobre él. |
| **Cambios en tu sistema** | Solo si activas *Iniciar cuando inicio sesión*: un archivo en `~/.config/autostart`, eliminado cuando lo desactivas. |
| **Permisos de administrador** | Nunca se solicitan. |

## Lo que envía por internet

**Por sí solo:** nada. No se carga nada desde internet al abrirse (el corrector ortográfico está desactivado). Solo comprueba actualizaciones cuando pulsas *Comprobar actualizaciones*, o cada vez que se abre si activas *Comprobar actualizaciones cuando se abra la aplicación*. Nunca se instala por sí solo: pulsas *Actualizar*, a menos que actives *Instalar de inmediato cuando pulse Comprobar actualizaciones* (en ese caso, una comprobación que inicies instala lo que encuentre).

**Ajustes → AI/Internet → Internet starts off.** Mientras esté desactivado, nada en la aplicación se conecta a internet excepto las comprobaciones de actualización (que tienen sus propios interruptores): una búsqueda, un enlace que pegues, una copia de seguridad WebDAV y todas las IA excepto *On this PC (Ollama)* se rechazan con un mensaje que indica por qué. Al desactivarlo primero, se lista lo que deja de funcionar.

**Nunca tu propio PC o red doméstica:** antes de que la aplicación obtenga una imagen o una página, se comprueba cada dirección a la que apunta su nombre, también después de cada redirección, y las direcciones de este equipo o de tu red doméstica se rechazan.

Todo lo demás solo ocurre cuando Internet está activado y usas la función:

- **Una búsqueda** (solo cuando la inicies, con los motores que activaste): **tu imagen** (o su enlace, si provino de un enlace) se envía a esos motores: `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (su dirección de resultados, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Con *Buscar desde esto* es esa copia en lugar de tu imagen; con *Buscar más a fondo* activado, también una copia invertida y la parte central de tu imagen. Cada uno se abre en su propia ventana oculta dentro de la app y se ejecuta como lo haría en un navegador, con sus propios scripts y cookies; **las cookies se mantienen solo en memoria y se olvidan cuando la app se cierra**. Los motores ven tu dirección IP, como en cualquier búsqueda.
- **Comparación:** las imágenes de sus resultados se descargan para compararse con las tuyas; con *Busca dentro de las páginas que la muestran* activado, también se abren las páginas a las que apuntan. Para imágenes en algunos sitios conocidos (Twitter/X, Reddit, Imgur, Pinterest, enlaces de imágenes de Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniaturas de YouTube, ArtStation, 9GAG) también intenta la dirección de tamaño completo de ese mismo sitio.
- **Verificaciones de robot:** si un motor te pide demostrar que no eres un robot, la app lo indica y puedes abrir su ventana para responderlo tú mismo.
- **Guardar / Copiar / Mantener en la Biblioteca:** descarga la copia que elegiste, desde donde se encuentra. Al presionar la vista previa de una copia, se carga en tamaño completo desde allí también. **Buscar una más grande** en la Biblioteca es una nueva búsqueda, con los motores que activaste.
- **✨ Suposición de la IA** (solo cuando elegiste una IA y activaste la suposición): una copia pequeña de tu imagen se envía a la IA que elegiste, con tu propia clave: **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Otro servicio** la dirección que escribiste; con **En este PC (Ollama)** (`127.0.0.1:11434`) nunca sale de tu computadora. Las palabras con las que responde luego se buscan en Bing Images (`www.bing.com`), incluso cuando Bing no es uno de tus motores.
- **Copia de seguridad a WebDAV / Nextcloud** (solo si agregas ese lugar y hay Internet): la copia de la configuración se envía a la dirección que escribiste, con el nombre de usuario y la contraseña de la app que proporcionaste.
- **Comprobaciones de actualización:** `github.com`: a donde apunta la dirección de "última versión" de este repositorio (esa es la versión más reciente), y el enlace de descarga directa del archivo cuando presionas Actualizar. GitHub no cuenta ninguno de los dos contra su límite horario; si alguna vez dice "demasiados", la app te indica la hora para reintentar.
- **Abrir la página:** la abre en tu navegador, solo cuando haces clic en ella.

- **La tarjeta y la barra de aGoldenHub** (Ajustes → aGoldenHub): la tarjeta muestra una de las otras aplicaciones públicas de aGolden, con un enlace a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostrar la barra de aGoldenHub en la parte inferior de la aplicación** (desactivada al inicio) añade una barra que permite navegar entre ellas. Ambas son
  enlaces simples: no se carga ni se envía nada hasta que haces clic en uno.

Esa es la lista completa de direcciones en el código. No hay cuenta, no hay anuncios, no hay analítica y no hay servidor de registros.

## Pop-ups y ventanas de comandos

Cada pregunta y mensaje es un propio pop-up de la app, con su propio aspecto. Una ventana de comandos solo aparece en dos casos, y un
pop-up dentro de la app lo indica primero, junto con lo que hace: mientras se instala una actualización (**Actualizar a v…**, **Forzar actualización**, o
**Instalar de inmediato al presionar Buscar actualizaciones**: el propio símbolo del sistema de Windows espera a que la app se cierre, coloca la
nueva versión en lugar del antiguo .exe, vuelve a abrir la app y se cierra a sí misma), y para **Restablecer la app** / **Desinstalar**
en la Zona de peligro (termina el trabajo una vez que la app se ha cerrado).

**Sin ventana (Windows):** el propio `reg.exe` de Windows, una vez al iniciar la app, para leer si la entrada del menú de clic derecho existe (y, si has movido el .exe, para apuntar a la nueva ubicación), y al activar o desactivar esa entrada. No se ejecuta nada más.

**Cerrar forzosamente** (se ofrece al abrir una segunda copia cuando ya hay una abierta): si la copia abierta se ejecuta como administrador y Windows se niega a cerrarla, un mensaje emergente lo indica y pregunta primero. Solo tras **Sí**, la app inicia Windows PowerShell una vez, sin ventana, para solicitar a Windows permisos de administrador (Windows muestra su propia pregunta) y cerrar esa copia; no se ejecuta nada más. **No** deja todo tal como está.

La pregunta **¿Salir …?** (que se muestra cuando **Preguntar antes de salir** está activado) tiene una casilla **No volver a preguntar**: si se marca y se pulsa **Salir**, **Preguntar antes de salir** se desactiva, y Ajustes lo vuelve a activar. Ningún otro emergente tiene una casilla así; la Zona de peligro y cualquier cosa que mueva o elimine archivos pregunta cada vez.

## Compruébalo tú mismo

- **El código:** todo lo que ejecuta la app está en este repositorio (`desktop/` y `web/`).
- **Construido por GitHub:** cada versión se crea mediante GitHub Actions a partir de este código ([`.github/workflows/build.yml`](.github/workflows/build.yml)), en las propias máquinas de GitHub (Windows y Linux); nada se sube manualmente. Cada versión indica el commit y enlaza a la compilación exacta.
- **Atestaciones firmadas:** GitHub firma un registro de qué compilación generó cada archivo. Con la [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 y VirusTotal:** cada versión lista el SHA-256 de cada archivo y enlaza su análisis en VirusTotal (aproximadamente 70 motores antivirus).
- **Sin servidor de registros:** la aplicación no tiene ninguna dirección a la que enviar registros o informes. Su propia lista de errores se queda en este equipo (Ajustes → Registros).
- **Compílalo tú mismo:** haz un fork del repositorio y ejecuta el flujo de trabajo *Build apps*, o en tu PC (Node.js 22):

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Eliminarlo

> ⚠️ **Reset the app** y **Uninstall** no se pueden deshacer: eliminan sus ajustes, la lista de la Library, tus claves de IA, su registro de errores y tu historial de búsqueda si lo habilitaste. **Los archivos que guardaste permanecen** (también las imágenes que conservaste en la Library) a menos que marques la casilla de abajo, y lo mismo ocurre con las copias de Backup (`Backups`, y los lugares que elegiste): elimínalas tú mismo si quieres que desaparezcan.

**Desde la app:** Settings → **Danger zone** (rojo oscuro, plegado hasta que lo abras). Presiona un botón 3 veces, y luego la app
pregunta una vez más y muestra exactamente lo que se elimina y lo que permanece; no sucede nada a menos que digas Sí.

- **Reset the app** vacía su carpeta `Settings` y la abre de nuevo. También elimina la entrada del menú de clic derecho y desactiva el inicio con Windows.
- **Uninstall** elimina sus carpetas `Settings` y `bin`, sus accesos directos, la entrada del menú de clic derecho y el inicio con Windows (Linux: al iniciar sesión), y luego te indica
  dónde está el .exe (se elimina también solo cuando está dentro de la carpeta de la app; de lo contrario, elimínalo tú mismo).
  **Las copias que guardaste permanecen**, a menos que marques **Also delete my saved files (N files, X MB)** (desmarcado inicialmente). Una carpeta que
  elegiste tú mismo siempre permanece. La carpeta de la app se elimina solo si no queda nada en ella.

**Manualmente:**

**Windows:** Ciérrala (también desde la bandeja) y elimina `aGoldenFinder.exe` donde lo hayas colocado, y luego `C:\Users\<you>\aGolden\aGoldenFinder`
(su carpeta `Files` contiene lo que guardaste y `Backups` las copias de Backup: consérvalas si las quieres). Si habilitaste *Start with Windows* o la entrada del menú de clic derecho, desactívalos primero.

**Linux:** Ciérrala (también desde la bandeja) y elimina `aGoldenFinder.AppImage`, y luego `~/aGolden/aGoldenFinder`. Si habilitaste *Start when I sign in*,
desactívalo primero (o elimina su archivo en `~/.config/autostart`).

## Notas

- Windows 10 / 11 (64 bits) y Linux (64 bits). Todavía no hay versión para Android.
- Los motores de búsqueda tienen sus propios términos de uso; la app abre sus páginas web normales, de la misma manera que lo harías tú. Sus páginas pueden cambiar, lo cual puede dejar de funcionar uno hasta que la app se actualice; la app luego lo indica.
- Un proyecto de afición, proporcionado tal cual, sin garantía.
- ¿Encontraste un error? [Abre un issue](../../issues/new/choose) (no incluyas detalles personales en él). ¿Un problema de seguridad? Consulta [SECURITY.md](.github/SECURITY.md). En la app: **Ajustes → Proponer una idea o informar de un error** (abre esta página; la app no envía nada).

## Qué ha cambiado

Véase [CHANGELOG.md](CHANGELOG.md). Cada versión también enumera los archivos modificados desde la anterior, con un enlace a la comparación línea por línea.

## Licencia

[MIT](LICENSE).

## Acerca de

Busca la más grande y nítida copia de una imagen en la web, con los motores de búsqueda inversa de imágenes que elijas. Windows y Linux. Sin cuenta, sin seguimiento.
