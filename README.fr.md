<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

Donnez-lui une image (un repost, une capture d'écran, un recadrage, une copie modifiée) et il trouvera la copie la plus grande et la plus nette sur le web. Pour Windows et Linux.

Gratuit et open source. Les téléchargements sont générés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Vérifier par vous-même](#checking-it-yourself)).

## Langues

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sonner un peu rigides. Les corrections sont les bienvenues (ouvrez un issue).

L'application s'ouvre dans la langue de votre appareil si elle est disponible, sinon en anglais. **Paramètres → Language** permet de la modifier à tout moment : un menu repliable, avec une boîte de recherche, chaque langue écrite dans sa propre langue. Tout le texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Rechercher"></a><br><b>Rechercher</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Paramètres (tout désactivé)"></a><br><b>Paramètres (tout désactivé)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="Historique (désactivé au départ)"></a><br><b>Historique (désactivé au départ)</b></td><td></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application créée à partir de ce code (le petit label *Web* à côté de son nom est le mode d'aperçu dans lequel elles ont été prises). Il n'y a pas de capture d'écran des résultats de recherche volontairement : elles montreraient les photos d'autres personnes.</sub>

## Premier démarrage

La première fois que vous l'ouvrez (et une fois après une mise à jour), un court **Start setup** parcourt tous les paramètres : un chemin d'étapes que vous pouvez parcourir, les paramètres de chaque étape sous forme de grandes cartes indiquant ce que vous avez modifié et **Undo**, Back et Next toujours visibles ; fermé en cours de route, il s'ouvre à nouveau à la même étape. Rien ne change à moins que vous ne le changiez ; **Keep everything and start** laisse tout en l'état, et Paramètres → Start setup → **Run the start setup again** l'affiche à nouveau. **Bring settings from another aGolden app** (désactivé, affiché uniquement lorsqu'une autre application aGolden sur cet ordinateur a enregistré ses choix) copie le thème, la langue, la barre aGoldenHub et les interrupteurs de fenêtre de cette application. **Ask before quitting** (Paramètres, désactivé) fait en sorte que X et Quit demandent d'abord.

Pour rechercher, deux éléments doivent être activés : **Paramètres → AI/Internet → Internet** (désactivé au départ) et au moins un moteur dans **Paramètres → Où chercher** (aucun au départ).

## Ce qu'elle fait

- **Donnez-lui une image :** un repost, une capture d'écran, un recadrage ou une copie modifiée (choisissez un fichier, collez, déposez, ou collez un lien). Il recherche la **copie la plus grande et la plus nette** sur le web et liste ce qui correspond, la plus grande en premier, avec combien de pixels de plus chacune a par rapport à la vôtre. **Plusieurs images ou un dossier entier** attendent dans une file d'attente et sont recherchées les unes après les autres. Appuyez sur l'aperçu de votre image, ou sur celui d'une copie, pour l'afficher en plus grand.
- **L'écran Find :** dans une fenêtre large, les moteurs et les interrupteurs *How to look* sont à gauche, la zone de dépôt au centre avec son fonctionnement, et vos dernières recherches à droite (uniquement lorsque History est activé).
- **Compare :** votre image superposée à une copie trouvée, séparée par une poignée que vous faites glisser ; la molette de la souris zoome les deux ensemble. **Compare, full window** sur la meilleure copie, **Compare** sous chaque copie.
- **D'où elle vient :** avec *Look inside the pages that show it* activé, la meilleure copie affiche le **premier post** (la page la plus ancienne qui donne une date) et l'**auteur probable** (le nom que cette page donne). Ils proviennent des pages elles-mêmes : la page la plus ancienne trouvée n'est pas toujours le premier post.
- **Préférer les copies sans filigrane ni bordure (optionnel, désactivé) :** les copies sont comparées entre elles ; une qui correspond aux autres partout est étiquetée **Clean** et choisie en premier, une avec un logo, un texte ajouté ou un cadre est étiquetée **Mark?** (jamais masquée). Cela nécessite au moins trois copies et peut se tromper.
- **La Library :** **Keep in the Library** enregistre une copie dans votre dossier et la liste dans l'onglet Library avec sa provenance, uniquement sur cet appareil (jusqu'à 400 images). Dossiers dans la Library (étiquettes : les fichiers restent là où ils ont été enregistrés), une boîte de recherche et un tri ; sur chaque image : renommer, ouvrir la page source, **Look for a bigger one**, déplacer vers un dossier, supprimer (le fichier reste). *Keep the best copy in the Library when the search ends* (Settings → Saving) est optionnel (désactivé).
- **Presse-papiers et clic droit (optionnel, tous deux désactivés) :** **Offer a search when I copy a picture** : lorsque vous ramenez l'application au premier plan et que le presse-papiers contient une image, une ligne propose de la rechercher (le presse-papiers n'est lu qu'alors, et rien n'est recherché tant que vous n'appuyez pas). **"Find the biggest with aGoldenFinder" dans le menu clic droit de Windows** (Windows) ajoute une ligne au menu des fichiers image, après une fenêtre contextuelle qui explique ce qu'elle fait. Une image transmise de cette manière, ou déposée sur le fichier de l'application, est recherchée.
- **✨ Estimation de l'IA (optionnel, désactivé ; Settings → AI/Internet commence à Off) :** l'IA que vous choisissez regarde une petite copie de votre image, dit ce que c'est et d'où elle vient, et ses mots sont aussi recherchés sur Bing Images : cela trouve souvent l'original. Qui répond est votre choix : **Claude** (votre propre clé, `api.anthropic.com`), **OpenRouter** (votre propre clé, `openrouter.ai` ; les modèles gratuits sont exécutés par des fournisseurs qui peuvent conserver ce que vous envoyez, et la carte le dit), **Other service** (toute adresse et clé compatibles OpenAI que vous tapez) ou **On this PC (Ollama)** (`127.0.0.1:11434` : rien ne quitte votre ordinateur). Plusieurs peuvent être cochés : chaque ✨ demande alors lequel répond. Chaque carte indique où cela va et ce qui est envoyé.
- **Moteurs de recherche que vous choisissez :** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu et Sogou (Baidu et Sogou ont leur propre index : sites de fonds d'écran et reposts que les autres ne listent jamais). **Aucun n'est activé au départ** : choisissez-les dans *Settings → Where to look*.
- **Pendant une recherche, Also try + <engine>** à côté des résultats des moteurs exécute un moteur que vous avez laissé désactivé, pour cette recherche uniquement.
- **Filtres au-dessus des copies trouvées :** *Show* (All, Same picture, Wider (uncropped), Edited copies), *Size* (Any, Bigger than yours, 2× or more, 4× or more), *Type* (JPG, PNG, WEBP… selon ce qui a été trouvé) et *Sort* (Biggest first, Closest match, By site). Un filtre ne fait que masquer : le titre indique combien sont affichés, et **Clear the filters** les ramène tous. Les filtres durent jusqu'à la fermeture de l'application ; le tri est mémorisé sur cet appareil.
- **Masquer un site :** sous chaque copie, **Hide <site>** masque toutes les copies de ce site, maintenant et dans les recherches ultérieures (la liste est conservée dans les paramètres de l'application sur cet appareil). *Settings → Hidden sites* les liste ; appuyez sur l'un pour l'afficher à nouveau.
- **Search deeper :** **Search again from this one** (sur la plus grande copie) et **Search from this** (sous chaque copie) recherchent cette copie au lieu de votre image, avec les moteurs que vous avez activés. *Settings → Search deeper → Also search a mirrored copy* et *Also search its middle part* (tous deux désactivés) demandent à chaque moteur à nouveau avec votre image inversée, et avec son centre de 70 % : une recherche de plus par moteur chacun, donc cela prend plus de temps et les vérifications anti-robot arrivent plus tôt.
- **How to look (optionnel, désactivé) :** rechercher à l'intérieur des pages qui l'affichent, inclure les correspondances recadrées et modifiées, afficher aussi les copies plus petites, commencer la recherche dès qu'une image est déposée ; *How far to look* : Quick, Normal ou Deep.
- **Ensuite :** **Save** une copie (vers `C:\Users\<you>\aGolden\aGoldenFinder\Files` sur Windows, `~/aGolden/aGoldenFinder/Files` sur Linux), la garder dans la Library, la copier, copier son lien ou ouvrir la page d'où elle vient. *Save the best one by itself when the search ends* est optionnel (désactivé).
- **Réponses honnêtes :** si un moteur refuse la recherche, demande une vérification anti-robot ou n'est pas accessible, l'application le dit (par exemple *"TinEye refused the search (error 405)"*), jamais "rien trouvé".
- **History (optionnel, désactivé) :** *Keep a history of my searches* : les 25 dernières images que vous avez recherchées, avec la plus grande copie trouvée, uniquement sur cet appareil. Désactivé : rien n'est conservé après une recherche. Le désactiver demande s'il faut supprimer ce qui a déjà été conservé.
- **Mises à jour :** *Check for updates* (le bouton en haut) ouvre un écran avec chaque étape ; ce qui se passe maintenant reste en haut. Un téléchargement de mise à jour qui est interrompu, n'est pas un programme, ou ne tient pas sur un disque plein est refusé et dit pourquoi. *Check for updates when the app opens* et *Install right away when I press Check for updates* (Settings → Updates) sont optionnels (désactivés).
- **Votre apparence :** thèmes Light, Dark et AMOLED, taille du texte, animations, options de la barre d'état système et *Start with Windows* (Linux : *Start when I sign in*), tous désactivés. Sur Linux, l'icône de la barre d'état système nécessite le support AppIndicator (sur GNOME, une extension). Les onglets (Find, Library, History) sont dans la rangée du haut à côté du nom, Settings à droite. La taille du texte est le zoom réel de la fenêtre : à 150 % ou 200 %, la rangée du haut reste une seule rangée (les éléments propres à l'application raccourcissent d'abord, puis Check for updates et Settings deviennent des icônes), et les fenêtres contextuelles et messages restent dans la fenêtre.
- **Écrans tactiles :** balayez vers la gauche ou la droite pour changer d'onglet.

**Tout est désactivé au départ.** Chaque moteur de recherche et chaque interrupteur dans Paramètres est désactivé la première fois que vous ouvrez l'application, **Internet** (Paramètres → IA/Internet) est désactivé et **Qui répond ✨** est sur **Désactivé**, et l'application ne passe pas en ligne tant que vous n'avez pas activé Internet et lancé une recherche, ou appuyé sur *Vérifier les mises à jour*. Le thème suit le réglage clair / sombre de votre appareil tant que vous n'en avez pas choisi un.

## Paramètres

- **Sur une fenêtre large** Paramètres est un tableau : chaque groupe est une carte, en 2 ou 3 colonnes, **AI/Internet** en premier, une recherche en haut (elle trouve aussi les correspondances proches), et Updates et la Danger zone en bas. **Où se trouve l'application** affiche le .exe (AppImage) avec **Afficher** et **Déplacer…** (Démarrer avec Windows et les raccourcis le suivent).
- **AI/Internet :** **Internet** est désactivé par défaut. Tant qu'il est désactivé, rien dans l'application ne passe en ligne, sauf les vérifications de mises à jour (elles ont leurs propres interrupteurs) : pas de recherche, pas de lien, pas de sauvegarde WebDAV, pas d'IA sauf Sur cet ordinateur (Ollama). Le désactiver liste d'abord ce qui s'arrête. **Qui répond ✨** démarre sur **Désactivé** (aucun bouton ✨ nulle part, rien n'est envoyé à une IA).
- **Sauvegarde (facultatif, désactivé) :** l'icône de sauvegarde à côté de Paramètres. Une copie des paramètres de l'application (vos clés uniquement dans une copie verrouillée par mot de passe) est envoyée aux emplacements que vous choisissez : **un dossier** (les dossiers OneDrive, Google Drive ou Dropbox fonctionnent aussi), **une clé USB** (copiée lorsqu'elle est branchée) ou **WebDAV / Nextcloud** (uniquement lorsque Internet est activé), à chaque modification, une fois par jour ou uniquement lorsque vous appuyez. **Verrouiller avec un mot de passe** chiffre la copie (AES-256-GCM, clé dérivée de votre mot de passe avec scrypt) ; **Comparer** montre ce qu'une copie modifierait et **Restaurer** la restaure (seuls les noms de paramètres de l'application sont écrits). Les copies sont conservées dans `C:\Users\<you>\aGolden\aGoldenFinder\Backups` (Linux `~/aGolden/aGoldenFinder/Backups`) et dans les emplacements que vous avez choisis.
- **Journaux :** l'application conserve une liste courte de ses propres erreurs sur cet ordinateur uniquement (`Settings\logs\errors.txt`, au maximum 512 Ko, un fichier plus ancien conservé ; Réinitialiser le vide). Rien n'est envoyé. **Exporter mes journaux** enregistre une copie après avoir retiré d'abord les détails personnels (votre nom d'utilisateur, le nom de cet ordinateur, votre dossier personnel, adresses e-mail et internet, clés) et l'affiche avant que vous ne l'enregistriez.

## Télécharger et lancer

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenFinder.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Lancez-le. Rien à installer.
3. Le fichier n'est pas signé numériquement (ce qui coûte de l'argent chaque année), il est donc possible que Windows affiche *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est bien généré à partir de ce code, consultez [Vérification par vos soins](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenFinder.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l'exécution du fichier comme programme*, ou `chmod +x aGoldenFinder.AppImage`.
3. Ouvrez-le. Rien à installer, aucun droit d'administrateur requis. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes ont besoin de FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

Pas encore de version Android. Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) dès qu'il y sera répertorié.

Le .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve se trouve dans
son propre dossier (voir [Où elle conserve les données](#where-it-keeps-things)), jamais à côté.

## Où elle range ses fichiers

- **Windows :** tout ce que l'app conserve se trouve dans un seul dossier de votre propre compte Windows, `C:\Users\<you>\aGolden\aGoldenFinder` :
  `Settings` (ses paramètres, la liste de la Bibliothèque avec un petit aperçu de chaque image, vos clés IA si vous en ajoutez, chiffrées, `logs` avec ses propres erreurs ; votre historique de recherche uniquement si vous l'activez), `Files` (les copies que vous sauvegardez ou conservez dans la Bibliothèque, sauf si vous choisissez un autre dossier), `Backups` (uniquement si vous utilisez Sauvegarde) et, si l'app a besoin d'un programme d'assistance, `bin` (vérifié par rapport à son
  SHA-256 avant chaque démarrage ; rien n'est exécuté depuis un dossier temporaire). Seul votre compte peut l'ouvrir, donc chaque compte
  sur un PC partagé a le sien.
- **Linux :** idem, dans `~/aGolden/aGoldenFinder`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se
  déplace jamais tout seul.
- **En provenance d'une version antérieure :** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`) ;
  l'ancien dossier est supprimé uniquement après vérification de la copie. Un dossier de fichiers utilisé par une version antérieure qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).
- **Les clés et mots de passe (vos clés IA, ainsi que les mots de passe WebDAV et Sauvegarde) sont conservés chiffrés :** sur Windows avec la protection propre à Windows pour votre compte (DPAPI), sur Linux dans le
  trousseau de clés système (sans trousseau : uniquement pendant l'exécution de l'app, vous devez donc le saisir à nouveau la prochaine fois).

**Paramètres → Modifier…** choisit un autre dossier ; **Utiliser le dossier par défaut** revient en arrière. Lorsque vous le modifiez, l'app demande si vous souhaitez déplacer ce qui est déjà enregistré : rien ne se déplace depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre, rien n'est demandé. Paramètres → **Dossier de cette app** → **Ouvrir** affiche le dossier propre à l'app, et **Emplacement de l'app** → **Afficher** affiche le .exe (AppImage) lui-même ; **Déplacer…** le copie dans un dossier que vous choisissez et redémarre depuis là-bas (Démarrer avec Windows et vos raccourcis vers celui-ci le suivent ; l'ancien fichier est supprimé une fois que le nouveau fonctionne ; ses paramètres et fichiers restent à leur place).

## Ce qu'elle touche sur votre PC

### Windows
| | |
|---|---|
| **Reads** | Les images que vous lui fournissez (également une image transmise via l'entrée du menu contextuel ou déposée sur le fichier de l'application). Le presse-papiers uniquement lorsque vous appuyez sur Coller, ou lorsque vous ramenez l'application au premier plan avec *Proposer une recherche lorsque je copie une image* activé. Lors de la configuration initiale, le `Settings\look.json` des autres applications aGolden sur cet ordinateur (thème, langue, barre aGoldenHub, bascules de fenêtre), uniquement pour proposer **Importer les paramètres d'une autre application aGolden**. Rien d'autre de vous. |
| **Notes from aGoldenHub** | Pendant que l'application s'exécute, elle vérifie environ deux fois par seconde la présence de deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, de désinstaller ou de fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez sa **Fermeture forcée** (la copie ouverte quitte alors de manière normale), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application là-bas alors qu'elle est déjà ouverte (elle passe au premier plan). L'application supprime la note et n'en lit rien ; elle supprime également une note résiduelle au démarrage. Rien n'est envoyé en ligne. |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (paramètres, la liste de la Bibliothèque, vos clés IA chiffrées, `logs\errors.txt`, et `look.json` avec le thème, la langue, la barre aGoldenHub et les bascules de fenêtre de cette application pour que la configuration initiale d'une autre application aGolden puisse les proposer ; votre historique uniquement si vous l'activez), les copies que vous enregistrez ou conservez dans `C:\Users\<you>\aGolden\aGoldenFinder\Files` (ou le dossier de votre choix), et les copies de Sauvegarde dans `Backups` et les emplacements que vous avez choisis (uniquement si vous activez Sauvegarde). Pendant l'installation d'une mise à jour que vous avez choisie : le nouveau `.exe` à côté de l'ancien, remplacé sur place. |
| **Changes to Windows** | Uniquement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications de démarrage), supprimée lorsque vous la désactivez. Uniquement si vous activez l'entrée du menu contextuel : une clé dans la partie du registre correspondant à votre propre utilisateur (`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`), écrite avec le `reg.exe` de Windows et supprimée lorsque vous la désactivez, réinitialisez ou désinstallez ; si vous déplacez le .exe, l'entrée le suit. |
| **Administrator rights** | Jamais demandées. |

### Linux
| | |
|---|---|
| **Reads** | Les images que vous lui fournissez (ainsi qu'une image déposée sur le fichier de l'application). Le presse-papiers uniquement lorsque vous appuyez sur Coller, ou lorsque vous ramenez l'application au premier plan avec *Proposer une recherche lorsque je copie une image* activé. Lors de la configuration initiale, le fichier `Settings/look.json` des autres applications aGolden sur cet ordinateur, uniquement pour proposer **Importer les paramètres d'une autre application aGolden**. Rien d'autre de vous. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (paramètres, la liste de la Bibliothèque, vos clés IA dans le trousseau de clés système, `logs/errors.txt`, `look.json` ; votre historique uniquement si vous l'activez), les copies que vous enregistrez ou conservez dans `~/aGolden/aGoldenFinder/Files` (ou le dossier de votre choix), et les copies de Sauvegarde dans `Backups` et les emplacements que vous avez choisis (uniquement si vous activez Sauvegarde). Pendant l'installation d'une mise à jour que vous avez choisie : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et renommé par-dessus. |
| **Changes to your system** | Uniquement si vous activez *Démarrer lorsque je me connecte* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandées. |

## Ce qu'il envoie sur Internet

**De lui-même :** rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Il ne vérifie les mises à jour que lorsque vous appuyez sur *Vérifier les mises à jour*, ou à chaque ouverture si vous activez *Vérifier les mises à jour à l'ouverture de l'application*. Il ne s'installe jamais tout seul : vous appuyez sur Mettre à jour, sauf si vous activez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous lancez installe ce qu'elle trouve).

**Paramètres → AI/Internet → Internet est désactivé par défaut.** Tant qu'il est désactivé, rien dans l'application ne passe en ligne, à l'exception des vérifications de mises à jour (elles ont leurs propres interrupteurs) : une recherche, un lien que vous collez, une sauvegarde WebDAV et toutes les IA sauf *Sur cet ordinateur (Ollama)* sont refusées avec un message expliquant pourquoi. Le désactiver d'abord liste ce qui s'arrête.

**Jamais votre propre PC ou votre réseau domestique :** avant que l'application ne récupère une image ou une page, chaque adresse vers laquelle son nom pointe est vérifiée, y compris après chaque redirection, et les adresses sur cet ordinateur ou votre réseau domestique sont refusées.

Tout le reste ne se produit que lorsque Internet est activé et que vous utilisez la fonctionnalité :

- **Une recherche** (uniquement lorsque vous en lancez une, avec les moteurs que vous avez activés) : **votre image** (ou son lien, si elle provenait d'un lien) est envoyée à ces moteurs : `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (son adresse de résultats, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Avec *Rechercher à partir de ceci*, c'est cette copie qui est utilisée au lieu de votre image ; avec *Rechercher plus en profondeur* activé, également une copie inversée et la partie centrale de votre image. Chacun s'ouvre dans sa propre fenêtre cachée à l'intérieur de l'application et s'exécute comme dans un navigateur, avec ses propres scripts et cookies ; **les cookies sont conservés uniquement en mémoire et oubliés lorsque l'application se ferme**. Les moteurs voient votre adresse IP, comme pour toute recherche.
- **Comparaison :** les images de leurs résultats sont téléchargées pour être comparées à la vôtre ; avec *Rechercher à l'intérieur des pages qui l'affichent* activé, les pages auxquelles elles renvoient sont également ouvertes. Pour les images sur certains sites bien connus (Twitter/X, Reddit, Imgur, Pinterest, liens d'images Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniatures YouTube, ArtStation, 9GAG), il essaie également l'adresse en taille complète du même site.
- **Vérifications robot :** si un moteur vous demande de prouver que vous n'êtes pas un robot, l'application l'indique et vous pouvez ouvrir sa fenêtre pour y répondre vous-même.
- **Enregistrer / Copier / Conserver dans la Bibliothèque :** télécharge la copie que vous avez choisie, depuis son emplacement. Appuyer sur l'aperçu d'une copie la charge en taille complète depuis cet emplacement également. **Rechercher une plus grande** dans la Bibliothèque est une nouvelle recherche, avec les moteurs que vous avez activés.
- **✨ Estimation de l'IA** (uniquement lorsque vous avez choisi une IA et activé l'estimation) : une petite copie de votre image est envoyée à l'IA que vous avez choisie, avec votre propre clé : **Claude** `api.anthropic.com`, **OpenRouter** `openrouter.ai`, **Autre service** l'adresse que vous avez saisie ; avec **Sur cet ordinateur (Ollama)** (`127.0.0.1:11434`), elle ne quitte jamais votre ordinateur. Les mots avec lesquels elle répond sont ensuite recherchés sur Bing Images (`www.bing.com`), même si Bing n'est pas l'un de vos moteurs.
- **Sauvegarde vers WebDAV / Nextcloud** (uniquement si vous ajoutez cet emplacement et que Internet est activé) : la copie des paramètres est envoyée à l'adresse que vous avez saisie, avec le nom d'utilisateur et le mot de passe d'application que vous avez fournis.
- **Vérifications de mise à jour :** `github.com` : l'adresse de la « dernière version » de ce dépôt (c'est-à-dire la version la plus récente), et le lien de téléchargement direct du fichier lorsque vous appuyez sur Mettre à jour. GitHub ne compte aucune de ces deux opérations contre sa limite horaire ; s'il indique un jour « trop de requêtes », l'application vous indique l'heure à laquelle réessayer.
- **Ouvrir la page :** l'ouvre dans votre navigateur, uniquement lorsque vous cliquez dessus.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications publiques aGolden, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui permet de naviguer entre elles. Les deux sont
  de simples liens : rien n'est chargé ni envoyé tant que vous ne cliquez pas sur l'un d'eux.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyse et pas de serveur de journalisation.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre style. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle de l'application l'indique d'abord, en précisant ce qu'elle fait : pendant l'installation d'une mise à jour (**Mettre à jour vers v…**, **Mise à jour forcée**, ou **Installer immédiatement quand j'appuie sur Rechercher les mises à jour** : l'invite de commandes propre à Windows attend que l'application se ferme, remplace l'ancien .exe par la nouvelle version, rouvre l'application puis se ferme elle-même), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application est fermée).

**Sans fenêtre (Windows) :** le `reg.exe` propre à Windows, une fois au démarrage de l'application, pour lire si l'entrée du menu contextuel est présente (et, si vous avez déplacé le .exe, pour la pointer vers le nouvel emplacement), et quand vous activez ou désactivez cette entrée. Rien d'autre n'est exécuté.

**Forcer la fermeture** (proposé quand vous ouvrez une deuxième copie alors qu'une est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande d'abord. Seulement après **Oui**, l'application démarre Windows PowerShell une fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout en l'état.

La question **Quitter … ?** (affichée quand **Demander avant de quitter** est activé) a une case **Ne plus demander** : en la cochant et en appuyant sur **Quitter**, **Demander avant de quitter** est désactivé, et Paramètres le réactive. Aucune autre fenêtre contextuelle n'a une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demande à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce que l'app exécute se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est générée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les machines de GitHub (Windows et Linux) ; rien n'est téléversé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement indiquant quelle construction a généré chaque fichier. Avec la [GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 and VirusTotal :** chaque version liste le SHA-256 de chaque fichier et lie son analyse VirusTotal (environ 70 moteurs antivirus).
- **Aucun serveur de journaux :** l'application n'a pas d'adresse pour envoyer des journaux ou des rapports. Sa propre liste d'erreurs reste sur cet ordinateur (Paramètres → Journaux).
- **Construisez-le vous-même :** forkez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Suppression

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment ses paramètres, la liste de la Bibliothèque, vos clés IA, son journal d'erreurs et votre historique de recherche si vous l'aviez activé. **Les fichiers que vous avez enregistrés restent** (ainsi que les images conservées dans la Bibliothèque) à moins de cocher la case ci-dessous, et il en va de même pour les copies de Sauvegarde (`Backups`, et les emplacements que vous avez choisis) : supprimez-les vous-même si vous souhaitez les éliminer.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
demande une dernière confirmation et affiche exactement ce qui sera supprimé et ce qui restera ; rien ne se passe à moins que vous ne disiez Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et le rouvre. Elle retire également l'entrée du menu contextuel et désactive le démarrage avec Windows.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis, l'entrée du menu contextuel et le démarrage avec Windows (Linux : à la connexion), puis vous indique
  où se trouve le .exe (il est également supprimé uniquement s'il se trouve dans le dossier de l'application ; sinon, supprimez-le vous-même).
  **Les copies que vous avez enregistrées restent**, à moins de cocher **Supprimer également mes fichiers enregistrés (N fichiers, X Mo)** (non cochée par défaut). Un dossier que
  vous avez choisi vous-même reste toujours. Le dossier de l'application est supprimé uniquement s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenFinder.exe` où que vous l'ayez placé, puis `C:\Users\<vous>\aGolden\aGoldenFinder`
(son dossier `Files` contient ce que vous avez enregistré et `Backups` les copies de Sauvegarde : conservez-les si vous le souhaitez). Si vous avez activé *Démarrer avec Windows* ou l'entrée du menu contextuel, désactivez-les d'abord.

**Linux :** Fermez-le (également depuis la zone de notification) et supprimez `aGoldenFinder.AppImage`, puis `~/aGolden/aGoldenFinder`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`).

## Remarques

- Windows 10 / 11 (64 bits) et Linux (64 bits). Pas encore de version Android.
- Les moteurs de recherche ont leurs propres conditions d'utilisation ; l'application ouvre leurs pages web normales, de la même manière que vous le feriez. Leurs pages peuvent changer, ce qui peut empêcher l'un d'entre eux de fonctionner jusqu'à ce que l'application soit mise à jour ; l'application l'indique alors.
- Un projet de loisir, fourni en l'état, sans garantie.
- Vous avez trouvé un bug ? [Ouvrir un problème](../../issues/new/choose) (ne pas y inclure de détails personnels). Un problème de sécurité ? Voir [SECURITY.md](.github/SECURITY.md). Dans l'app : **Paramètres → Proposer une idée ou signaler un bug** (ouvre cette page ; l'app elle-même n'envoie rien).

## Ce qui a changé

Voir [CHANGELOG.md](CHANGELOG.md). Chaque version liste également les fichiers modifiés depuis la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## À propos

Trouver la plus grande et la plus nette copie d'une image sur le web, avec les moteurs de recherche d'images inversées de votre choix. Windows et Linux. Pas de compte, pas de suivi.
