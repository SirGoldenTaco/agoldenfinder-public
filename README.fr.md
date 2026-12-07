<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> Cette page a été traduite automatiquement et peut contenir des erreurs. La page en anglais fait foi : [README.md](README.md).

# aGoldenFinder

Donnez-lui une image (une publication partagée, une capture d'écran, un recadrage, une copie modifiée) et il trouve la copie la plus grande et la plus nette sur le web. Pour Windows et Linux.

Gratuit et open source. Les téléchargements sont créés à partir du code de ce dépôt par GitHub, et vous pouvez le vérifier vous-même (voir [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 langues : English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 et 繁體中文. Toutes sauf l'anglais ont été traduites avec un modèle d'IA local puis
vérifiées : quelques lignes peuvent rester en anglais ou sembler un peu rigides. Les corrections sont les bienvenues (ouvrez un problème).

L'application s'ouvre dans la langue de votre appareil si elle l'a, en anglais sinon. **Settings → Language** permet de la modifier à
tout moment : un menu que vous pouvez replier, avec une barre de recherche, chaque langue écrite dans son propre nom. Chaque texte est dans l'application elle-même (`web/lang/`) : rien n'est traduit en ligne et rien n'est téléchargé.

## Remerciements spéciaux

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)) : cerveau humain, tests et idées
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)) : cerveau humain, tests et idées
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)) : cerveau humain, tests et idées
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)) : cerveau humain, tests et idées

## Aperçu

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>Recherche</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>Paramètres (tout désactivé)</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>Historique (désactivé au début)</b></td><td></td></tr>
</table>

<sub>Les captures d'écran sont l'interface propre de l'application, créée à partir de ce code (le petit label *Web* à côté de son nom indique le mode prévisualisation dans lequel elles ont été prises). Il n'y a pas de capture d'écran des résultats de recherche intentionnellement : elles montreraient les images d'autres personnes.</sub>

## Premier lancement

La première fois que vous l'ouvrez (et une fois après une mise à jour), un bref **Assistant de configuration initiale** vous guide à travers chaque paramètre, écran par écran. Rien ne change à moins que vous ne le modifiiez ; **Ignorer l'assistant de configuration initiale** laisse tout tel quel, et Paramètres → Assistant de configuration initiale → **Relancer l'assistant de configuration initiale** l'affiche à nouveau. **Demander avant de quitter** (Paramètres, désactivé) fait que les boutons X et Quitter demandent une confirmation.

## Ce que ça fait

- **Donnez-lui une image :** un repost, une capture d'écran, un recadrage ou une copie modifiée (choisissez un fichier, collez-le, déposez-le ou collez un lien). Il recherche la **copie la plus grande et la plus nette** sur le web et liste les correspondances, de la plus grande à la plus petite, avec le nombre de pixels supplémentaires par rapport à la vôtre.
- **Moteurs de recherche que vous choisissez :** Yandex, Google Lens, Bing, TinEye, SauceNAO, IQDB, Baidu et Sogou (Baidu et Sogou ont leur propre index : sites de fonds d'écran et reposts que les autres ne listent pas). **Aucun n'est activé au départ** : sélectionnez-les dans *Paramètres → Où chercher*.
- **Pendant une recherche, Essayez aussi + <moteur>** à côté des résultats des moteurs lance un moteur que vous avez laissé de côté, pour cette recherche uniquement.
- **Filtres au-dessus des copies trouvées :** *Afficher* (Tout, Même image, Plus large (non rogné), Copies modifiées), *Taille* (N'importe quelle, Plus grande que la vôtre, 2× ou plus, 4× ou plus), *Type* (JPG, PNG, WEBP… parmi ce qui a été trouvé) et *Trier* (La plus grande en premier, Correspondance la plus proche, Par site). Un filtre ne fait que masquer : le titre indique combien sont affichés, et **Effacer les filtres** les fait tous réapparaître. Les filtres restent actifs jusqu'à la fermeture de l'application ; le tri est mémorisé sur cet appareil.
- **Masquer un site :** sous chaque copie, **Masquer <site>** masque toutes les copies de ce site, maintenant et lors des recherches ultérieures (la liste est conservée dans les paramètres de l'application sur cet appareil). *Paramètres → Sites masqués* les liste ; appuyez sur l'un d'eux pour le réafficher.
- **Rechercher plus en profondeur :** **Rechercher à nouveau à partir de celle-ci** (sur la plus grande copie) et **Rechercher à partir de celle-ci** (sous chaque copie) recherchent cette copie au lieu de votre image, avec les moteurs que vous avez activés. *Paramètres → Recherche approfondie → Rechercher également une copie inversée* et *Rechercher également sa partie centrale* (les deux désactivés) demandent à chaque moteur de rechercher à nouveau avec votre image inversée, et avec ses 70 % centraux : une recherche supplémentaire par moteur, ce qui prend plus de temps et déclenche plus rapidement les contrôles anti-robots.
- **Comment chercher (facultatif, désactivé) :** rechercher à l'intérieur des pages qui l'affichent, inclure les correspondances rognées et modifiées, afficher également les copies plus petites, commencer la recherche dès qu'une image est déposée ; *Dans quelle mesure chercher* : Rapide, Normal ou Profond.
- **Ensuite :** **Enregistrer** une copie (dans `C:\Users\<you>\aGolden\aGoldenFinder\Files` sur Windows, `~/aGolden/aGoldenFinder/Files` sur Linux), copier, copier son lien ou ouvrir la page d'origine. *Enregistrer la meilleure seule lorsque la recherche se termine* est facultatif (désactivé).
- **Réponses honnêtes :** si un moteur refuse la recherche, demande une vérification anti-robot ou est inaccessible, l'application le signale (par exemple *"TinEye a refusé la recherche (erreur 405)"*), jamais "rien trouvé".
- **Historique (facultatif, désactivé) :** *Conserver un historique de mes recherches* : les 25 dernières images que vous avez recherchées, avec la plus grande copie trouvée, sur cet appareil uniquement. Désactivé : rien n'est conservé après une recherche. La désactivation demande si vous souhaitez supprimer ce qui a déjà été conservé.
- **Mises à jour :** *Vérifier les mises à jour* (le bouton en haut). *Vérifier les mises à jour à l'ouverture de l'application* et *Installer immédiatement lorsque je clique sur Vérifier les mises à jour* (Paramètres → Mises à jour) sont facultatifs (désactivés).
- **Votre apparence :** Thèmes clair, sombre et AMOLED, taille du texte, options de la barre d'état système et *Démarrer avec Windows* (Linux : *Démarrer lorsque je me connecte*), tout désactivé. Sur Linux, l'icône de la barre d'état système nécessite la prise en charge d'AppIndicator (sur GNOME, une extension).

**Tout commence à partir de zéro.** Chaque moteur de recherche et chaque option dans les Paramètres sont désactivés la première fois que vous ouvrez l'application, et l'application ne se connecte pas à Internet tant que vous ne lancez pas une recherche ou que vous n'appuyez pas sur *Vérifier les mises à jour*. Le thème suit le paramètre clair / sombre de votre appareil jusqu'à ce que vous en choisissiez un.

## Télécharger et exécuter

### Windows 10 / 11 (64-bit)
1. Téléchargez **`aGoldenFinder.exe`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Exécutez-le. Aucune installation nécessaire.
3. Le fichier n'est pas signé numériquement (cela coûte de l'argent chaque année), donc Windows peut afficher *"Windows a protégé votre PC"* : cliquez sur **Plus d'informations → Exécuter quand même**. Pour vous assurer que le fichier est bien construit à partir de ce code, consultez [Vérification par vous-même](#checking-it-yourself).

### Linux (64-bit)
1. Téléchargez **`aGoldenFinder.AppImage`** depuis la [dernière version](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest).
2. Rendez-le exécutable : clic droit → Propriétés → *Autoriser l'exécution du fichier en tant que programme*, ou `chmod +x aGoldenFinder.AppImage`.
3. Ouvrez-le. Pas besoin d'installer, pas de droits administrateur. S'il ne s'ouvre pas, lancez-le depuis un terminal pour voir pourquoi ; certains systèmes ont besoin de FUSE 2 pour les AppImages (Ubuntu 24.04 ou plus récent : `sudo apt install libfuse2t64`).

Pas de version Android pour le moment. Ou installez-le depuis [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) dès qu'il sera listé.

Le fichier .exe et l'AppImage s'exécutent depuis n'importe quel dossier où vous les placez, et vous pouvez les déplacer à tout moment : ce que l'application conserve est dans
son propre dossier (voir [Where it keeps things](#where-it-keeps-things)), jamais à côté.

## Où il stocke les données

- **Windows:** tout ce que l'application conserve se trouve dans un dossier de votre compte Windows, `C:\Users\<you>\aGolden\aGoldenFinder` :
  `Settings` (ses paramètres ; votre historique de recherche uniquement si vous l'activez), `Files` (les copies que vous enregistrez, sauf si vous choisissez un autre dossier) et, si l'application a besoin d'un programme d'assistance, `bin` (vérifié à l'aide de son
  SHA-256 avant chaque démarrage ; rien n'est exécuté à partir d'un dossier temporaire). Seul votre compte peut y accéder, de sorte que chaque compte
  sur un PC partagé a le sien.
- **Linux:** c'est le même, dans `~/aGolden/aGoldenFinder`.
- **Le .exe (ou AppImage) peut se trouver dans n'importe quel dossier** et vous pouvez le déplacer à tout moment : rien ne dépend de son emplacement. Il ne se déplace jamais
  tout seul.
- **En provenance d'une version antérieure:** ses paramètres sont déplacés ici une fois depuis `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`);
  l'ancien dossier n'est supprimé qu'après vérification de la copie. Un dossier de fichiers qu'une version antérieure utilisait et qui contient encore
  des fichiers continue d'être utilisé (rien ne se déplace tout seul).

**Settings → Change…** permet de choisir un autre dossier ; **Use the default** permet de revenir en arrière. Lorsque vous le modifiez, l'application vous demande si vous souhaitez déplacer ce qui est déjà enregistré : rien n'est déplacé depuis un dossier que vous avez choisi (uniquement depuis son propre dossier Files) ; tout le reste dans ce dossier reste en place, et s'il n'y a rien de son propre chef, rien n'est demandé. Settings → **This app's folder** → **Open** affiche l'emplacement de l'application elle-même.

## Ce que cela touche sur votre PC

### Windows
| | |
|---|---|
| **Lit** | L'image que vous lui donnez. Rien d'autre de votre part. |
| **Notes de aGoldenHub** | Pendant l'exécution de l'application, elle recherche environ deux fois par seconde deux petits fichiers de notes dans son propre dossier `Settings` : `quit.txt`, laissé par [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) avant de mettre à jour, désinstaller ou fermer l'application, ou par une seconde copie de cette application lorsque vous choisissez **Forcer la fermeture** (la copie ouverte quitte alors normalement), et `raise.txt`, laissé par aGoldenHub lorsque vous cliquez sur l'application alors qu'elle est déjà ouverte (elle se place au premier plan). L'application supprime la note et ne lit rien à partir de celle-ci ; elle supprime également une note restante au démarrage. Rien n'est envoyé en ligne. |
| **Écrit** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings` (paramètres ; votre historique uniquement si vous l'activez) et les copies que vous enregistrez dans `C:\Users\<you>\aGolden\aGoldenFinder\Files` (ou le dossier que vous choisissez). Pendant une mise à jour que vous choisissez : le nouveau `.exe` à côté de l'ancien, échangé en place. |
| **Modifications de Windows** | Uniquement si vous activez *Démarrer avec Windows* : une entrée dans la liste de démarrage de votre utilisateur (Gestionnaire des tâches → Applications au démarrage), supprimée lorsque vous la désactivez. |
| **Droits administrateur** | Jamais demandés. |

### Linux
| | |
|---|---|
| **Reads** | L'image que vous lui fournissez. Rien d'autre de votre part. |
| **Writes** | `~/aGolden/aGoldenFinder/Settings` (paramètres ; votre historique uniquement si vous l'activez) et les copies que vous enregistrez dans `~/aGolden/aGoldenFinder/Files` (ou le dossier que vous choisissez). Lors d'une mise à jour que vous choisissez : le nouveau `.AppImage` est téléchargé à côté de celui que vous exécutez et le remplace. |
| **Changes to your system** | Uniquement si vous activez *Démarrer à la connexion* : un fichier dans `~/.config/autostart`, supprimé lorsque vous le désactivez. |
| **Administrator rights** | Jamais demandé. |

## Ce qu'elle envoie sur Internet

**Par elle-même :** rien. Rien n'est chargé depuis Internet à l'ouverture (le correcteur orthographique est désactivé). Elle vérifie uniquement les mises à jour lorsque vous appuyez sur *Vérifier les mises à jour*, ou à chaque ouverture si vous activez *Vérifier les mises à jour à l'ouverture de l'application*. Elle ne s'installe jamais d'elle-même : vous appuyez sur Mettre à jour, à moins que vous n'activiez *Installer immédiatement lorsque j'appuie sur Vérifier les mises à jour* (dans ce cas, une vérification que vous démarrez installe ce qu'elle trouve).

Tout le reste ne se produit que lorsque vous utilisez la fonctionnalité :

- **Une recherche** (uniquement lorsque vous en lancez une, avec les moteurs que vous avez activés) : **votre image** (ou son lien, si elle provient d'un lien) est envoyée à ces moteurs : `yandex.com`, `lens.google.com`, `www.bing.com`, `tineye.com` (son adresse de résultats, `tineye.com/api/v1/result_json/`), `saucenao.com`, `iqdb.org`, `graph.baidu.com`, `pic.sogou.com`. Avec *Rechercher à partir de ceci*, c'est cette copie qui est utilisée au lieu de votre image ; avec *Rechercher plus en profondeur* activé, également une copie retournée et la partie centrale de votre image. Chacun s'ouvre dans sa propre fenêtre cachée à l'intérieur de l'application et fonctionne comme il le ferait dans un navigateur, avec ses propres scripts et cookies ; **les cookies sont conservés en mémoire uniquement et oubliés lorsque l'application se ferme**. Les moteurs voient votre adresse IP, comme pour toute recherche.
- **Comparaison :** les images de leurs résultats sont téléchargées pour être comparées à la vôtre ; avec *Examiner l'intérieur des pages qui l'affichent* activé, les pages vers lesquelles elles pointent sont également ouvertes. Pour les images sur certains sites bien connus (Twitter/X, Reddit, Imgur, Pinterest, liens d'images Discord, Wikimedia, Tumblr, Google/Blogger, Flickr, miniatures YouTube, ArtStation, 9GAG), elle essaie également l'adresse complète de ce même site.
- **Vérifications robot :** si un moteur vous demande de prouver que vous n'êtes pas un robot, l'application le signale et vous pouvez ouvrir sa fenêtre pour y répondre vous-même.
- **Enregistrer / Copier :** télécharge la copie que vous avez choisie, à partir de son emplacement d'origine.
- **Vérifications de mise à jour :** `github.com` : où pointe l'adresse du "dernier lancement" de ce dépôt (c'est-à-dire la dernière version), et le lien de téléchargement direct du fichier lorsque vous appuyez sur Mettre à jour. GitHub ne compte ni l'un ni l'autre par rapport à sa limite horaire ; s'il indique un jour "trop de requêtes", l'application vous indique le moment de réessayer.
- **Ouvrir la page :** l'ouvre dans votre navigateur, uniquement lorsque vous cliquez dessus.

- **La carte et la barre aGoldenHub** (Paramètres → aGoldenHub) : la carte affiche l'une des autres applications aGolden publiques, avec un lien vers
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) ; **Afficher la barre aGoldenHub en bas de l'application** (désactivée par défaut) ajoute une barre qui parcourt les applications. Les deux sont
  de simples liens : rien n'est chargé ou envoyé tant que vous n'en cliquez pas sur un.

C'est la liste complète des adresses dans le code. Il n'y a pas de compte, pas de publicités, pas d'analyses et pas de serveur de journaux.

## Fenêtres contextuelles et fenêtres de commande

Chaque question et message est une fenêtre contextuelle propre à l'application, avec son propre aspect. Une fenêtre de commande n'apparaît que dans deux cas, et une fenêtre contextuelle intégrée l'indique d'abord, avec ce qu'elle fait : lors de l'installation d'une mise à jour (**Mise à jour vers v…**, **Forcer la mise à jour**, ou **Installer immédiatement lorsque je clique sur Vérifier les mises à jour** : l'invite de commande de Windows attend que l'application se ferme, place la nouvelle version à la place de l'ancien .exe, rouvre l'application et se ferme ensuite), et pour **Réinitialiser l'application** / **Désinstaller** dans la Zone de danger (elle termine le travail une fois que l'application a fermé).

**Forcer la fermeture** (proposée lorsque vous ouvrez une deuxième copie alors qu'une autre est déjà ouverte) : si la copie ouverte s'exécute en tant qu'administrateur et que Windows refuse de la fermer, une fenêtre contextuelle l'indique et demande confirmation. Ce n'est qu'après avoir cliqué sur **Oui** que l'application démarre Windows PowerShell une seule fois, sans fenêtre, pour demander à Windows les droits d'administrateur (Windows affiche sa propre question) et fermer cette copie ; rien d'autre n'est exécuté. **Non** laisse tout tel quel.

La question **Quitter … ?** (affichée lorsque **Demander avant de quitter** est activée) comporte une case à cocher **Ne plus demander** : la cocher et cliquer sur **Quitter** désactive **Demander avant de quitter**, et les Paramètres permettent de le réactiver. Aucune autre fenêtre contextuelle ne comporte une telle case ; la Zone de danger et tout ce qui déplace ou supprime des fichiers demandent confirmation à chaque fois.

## Vérifier par vous-même

- **Le code :** tout ce sur quoi l'application fonctionne se trouve dans ce dépôt (`desktop/` et `web/`).
- **Construit par GitHub :** chaque version est créée par GitHub Actions à partir de ce code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sur les propres machines de GitHub (Windows et Linux) ; rien n'est téléchargé manuellement. Chaque version indique le commit et renvoie vers la construction exacte.
- **Attestations signées :** GitHub signe un enregistrement de la construction qui a créé chaque fichier. Avec l'[GitHub CLI](https://cli.github.com) :

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 et VirusTotal :** chaque version liste le SHA-256 de chaque fichier et renvoie vers l'analyse VirusTotal (environ 70 moteurs antivirus).
- **Pas de serveur de logs :** l'application n'a aucune adresse vers laquelle envoyer des logs ou des rapports.
- **Compilez-la vous-même :** bifurquez le dépôt et exécutez le workflow *Build apps*, ou sur votre PC (Node.js 22) :

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## Removing it

> ⚠️ **Réinitialiser l'application** et **Désinstaller** sont irréversibles : ils suppriment ses paramètres et votre historique de recherche si vous l'aviez activé. **Les fichiers que vous avez sauvegardés restent** à moins que vous ne cochiez la case ci-dessous.

**Depuis l'application :** Paramètres → **Zone de danger** (rouge foncé, repliée jusqu'à ce que vous l'ouvriez). Appuyez sur un bouton 3 fois, puis l'application
vous le demande une nouvelle fois et affiche exactement ce qui sera supprimé et ce qui restera ; rien ne se passe tant que vous ne dites pas Oui.

- **Réinitialiser l'application** vide son dossier `Settings` et l'ouvre à nouveau.
- **Désinstaller** supprime ses dossiers `Settings` et `bin`, ses raccourcis et au démarrage de Windows (Linux : à la connexion), puis vous indique
  où se trouve le fichier .exe (il est également supprimé uniquement s'il se trouve à l'intérieur du dossier de l'application ; sinon, supprimez-le vous-même).
  **Les copies que vous avez sauvegardées restent**, à moins que vous ne cochiez **Supprimer également mes fichiers sauvegardés (N fichiers, X Mo)** (non coché par défaut). Un dossier que
  vous avez choisi vous-même reste toujours intact. Le dossier de l'application ne disparaît que s'il ne contient plus rien.

**Manuellement :**

**Windows :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenFinder.exe` où vous l'avez placé, puis `C:\Users\<you>\aGolden\aGoldenFinder`
(son dossier `Files` contient ce que vous avez sauvegardé : conservez-le si vous le souhaitez). Si vous avez activé *Démarrer avec Windows*, désactivez-le d'abord.

**Linux :** Fermez-le (également depuis la barre d'état système) et supprimez `aGoldenFinder.AppImage`, puis `~/aGolden/aGoldenFinder`. Si vous avez activé *Démarrer à la connexion*,
désactivez-le d'abord (ou supprimez son fichier dans `~/.config/autostart`).

## Notes

- Windows 10 / 11 (64-bit) et Linux (64-bit). Pas de version Android pour le moment.
- Les moteurs de recherche ont leurs propres conditions d'utilisation ; l'application ouvre leurs pages web normales, de la même manière que vous le feriez. Leurs pages peuvent changer, ce qui peut empêcher l'un d'eux de fonctionner jusqu'à ce que l'application soit mise à jour ; l'application vous en informe alors.
- Projet personnel, fourni tel quel, sans garantie.
- Vous avez trouvé un bug ? [Ouvrez un problème](../../issues/new/choose) (évitez d'y inclure des informations personnelles). Un problème de sécurité ? Consultez [SECURITY.md](.github/SECURITY.md).

## Ce qui a changé

See [CHANGELOG.md](CHANGELOG.md). Chaque version liste également les fichiers modifiés depuis la précédente, avec un lien vers la comparaison ligne par ligne.

## Licence

[MIT](LICENSE).

## About

Trouvez la plus grande et la plus nette copie d'une image sur le web, avec les moteurs de recherche d'images inversées que vous choisissez. Windows et Linux. Pas de compte, pas de suivi.
