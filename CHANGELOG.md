# What changed in aGoldenFinder

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.9

- **Languages:** the app now shows itself in 15 languages. It opens in your device's language when it has it, in English otherwise; Settings → Language changes it. Translated with a local AI model and checked; nothing is translated online.
- **Force close asks first:** if you open a second copy and choose Force close while the open copy runs as administrator, a pop-up now says Windows PowerShell would be started once, without a window, to ask Windows for administrator rights, and does it only after **Yes**. Since version 1.8 this step ran without that pop-up (Windows' own administrator prompt still asked first), and the page didn't mention it; the page now does.
- **Top row:** a thin line now sits after the platform name (Windows, Linux…), so the platform isn't taken for a tab. It stays halfway between the name and the first tab, also with bigger text.
- **Fixed: Settings could flicker.** Settings kept redrawing itself: the app rewrote its name and version in the top-left corner after every change on the page, and the rolling aGoldenHub line woke the Settings sections every few seconds. Both now happen only when something really changes, so Settings stays still.

No new internet connections, and every setting stays off.

## 1.8

- **New search engines: Baidu and Sogou** (`graph.baidu.com`, `pic.sogou.com`), off until you choose them in *Settings → Where to look*. They have their own index: wallpaper sites and reposts the others never list.
- **Also try + <engine>:** during a search, runs one engine you left off, for that search only.
- **Filters above the copies found:** *Show*, *Size*, *Type* and *Sort*. A filter only hides (Sort only changes the order): nothing is searched again.
- **Hide <site>:** hides every copy from that site, now and in later searches; *Settings → Hidden sites* lists them, and pressing one shows it again.
- **Search deeper:** **Search again from this one** and **Search from this** look a copy up instead of your picture, with the engines you switched on. *Settings → Search deeper → Also search a mirrored copy* and *Also search its middle part* are both off at first.
- **New layout: nothing folds any more.** Every group of Settings and every card with a title is always open: no fold arrows, no Expand all / Collapse all. Two things stay folded on purpose: the Danger zone and the language list. Cards sit in columns, as many as fit (one on a narrow window, up to four on a wide one, never more columns than cards), and Settings uses the same columns, with its search box. Text and search boxes now have the app's own look instead of the system's.
- **The app can be asked to close itself.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) updates, uninstalls or closes this app while it is open, it leaves a small note file (`quit.txt`) in this app's own `Settings` folder; the app sees it within half a second, deletes it and quits the normal way. **Force close**, when you open a second copy, uses the same note first, so it also works when the open copy runs as administrator. Nothing is read from the note and nothing goes online.
- **Update checks no longer count against GitHub's hourly limit.** The newest version is read from where this repo's plain "newest release" address on `github.com` points, and the download uses the file's plain link (before: `api.github.com`). If GitHub ever answers "too many", the app tells you the time to try again.
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

The only new internet addresses are the two new engines (used only once you choose them) and the update check's `github.com` (instead of `api.github.com`). Every setting stays off, and no engine is ticked at first.

## 1.7

- **Settings: search, Expand all, Collapse all.** Under the Settings title, a search box keeps only the groups of settings that hold the words you type (what you type stays in the app: nothing is saved or sent), and two buttons open or fold every group at once. While you search, a matching group is shown open even if it was folded.
- **Fixed: the aGoldenHub bar sat over the start setup.** With the bar turned on, it covered the setup's own buttons at the bottom. The bar now stays hidden until the start setup is closed.
- **Fixed: on a wide window, a start-setup step could squeeze into a narrow column,** with a second "Settings" title above it. In the start setup there is one column now, and no extra title or search row.
- **Fixed: on a wide window, Settings could leave a column almost empty.** A group of cards that the page keeps together counted as one block, so it all went to one column. Each card is placed by itself now.
- **(Windows) The open app can be asked to come to the front.** When [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) is used and you click this app there while it is already open, and Windows won't let the Hub bring the window up itself (the app sits in the tray, for example), the Hub leaves a small note file, `raise.txt`, in this app's own settings folder; the app sees it within half a second, deletes it, and brings its window up. No second copy is started for it. Nothing is read from the note and nothing goes online.

No new internet connections, and every setting stays off.

## 1.6

- **The app uses the window's whole width** and adapts when you resize it, on every tab. Settings shows its cards in two or three columns on a wide window and in one on a narrow one.
- **Pop-ups are easier to read:** a line under the app's name, a bigger title and bigger buttons; files and folders are shown in their own boxes; a short text no longer gets a scroll bar.
- **Fixed: an empty tick box in pop-ups** that have no tick box.
- **The Quit question has a tick box: Don't ask again.** Ticking it and pressing Quit turns **Ask before quitting** off; Settings turns it back on. No other pop-up has it.
- **Fixed: Settings could show a group meant for another device** (a phone-only group on the PC).

No new internet connections, and every setting stays off.

## 1.5

- **Changed: everything the app keeps is in one folder,** `C:\Users\<you>\aGolden\aGoldenFinder` (Linux `~/aGolden/aGoldenFinder`): `Settings`, `Files` and, if it needs one, its helper program in `bin` (checked against its SHA-256 before every start). Your settings are moved there once from `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`); the old folder is removed only after the copy is checked.
- **Changed:** the .exe and the AppImage run from any folder, and you can move them any time; the app never moves itself.
- **Changed: Danger zone.** **Uninstall** now also removes the app's settings, and **keeps your saved files** unless you tick **Also delete my saved files (N files, X MB)** (unticked). **Reset the app** empties only its settings. A folder you picked yourself always stays.
- **Changed:** every pop-up is the app's own, in its look. A command window (while an update installs, or for Reset / Uninstall) is announced first by a pop-up saying what it does.
- **New: Settings → aGoldenHub:** a card showing one of the other public aGolden apps, with a link to [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public), and **Show the aGoldenHub bar at the bottom of the app** (off). Plain links: nothing is loaded or sent.
- **Changed: Settings** is one panel with a card per group; each group's title folds it (remembered on this device).
- **Fixed:** opening the app right after closing it no longer says it's already open: it waits a few seconds and opens.
- **Changed:** moving one saved file to a new folder: the buttons say **Move it** / **Leave it where it is**.

No new internet connections, and every setting stays off (the new aGoldenHub bar too).

## 1.4

- **⚠ Fixed: changing the files folder could move files that weren't the app's.** In 1.3, after you had picked a folder of your own in Settings, changing the folder again offered to move **every** file in that folder, not only this app's. If you pressed **Move them**, those files were moved (never deleted) into the folder you switched to: look there to put them back. Now nothing moves from a folder you picked (everything only from the app's own Files folder); anything else in a folder you picked stays, and if there's nothing of its own, nothing is asked.
- **New:** Settings → **This app's folder** (where the app is installed), with **Open**.
- **Changed: where your saved pictures go** (Windows and Linux): your own `C:\Users\<you>\aGolden\aGoldenFinder\Files` (Linux `~/aGolden/aGoldenFinder/Files`), made when the first one is saved, so each account on a shared PC has its own. A folder an earlier version used that still holds files keeps being used: nothing moves by itself.
- **Changed:** **Check for updates** says why GitHub said no (its hourly limit for your network, no release yet, or a refused request) instead of a general error.
- **Fixed:** the *Saved* message showed only the last part of the folder, and the *Save the best one by itself* hint named an old folder; both show the real folder.

Settings unchanged (all off). No new internet connections.

## 1.3

- **Fixed:** when opened from another app (for example [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)), the app could take that app's file for its own: its Danger zone showed the wrong file, and Uninstall or a self-update could have acted on it. It now always checks and uses its own file.

## 1.2

- **New: Start setup.** The first time you open the app, and once after this update, a short setup goes through every setting, one screen at a time. Nothing changes unless you change it; **Skip the start setup** leaves everything as it is. Settings → Start setup → **Run the start setup again** shows it again.
- **New, off: Ask before quitting.** The X (when it doesn't close to the tray) and **Quit** ask first.
- **New: Settings → Danger zone** (folded until you open it): **Reset the app**, **Uninstall** and **Uninstall and delete its settings**. Each button must be pressed 3 times, then the app asks once more and shows what will be deleted. Uninstall removes the app's own file, its own folder in `%LOCALAPPDATA%\Programs` if it was installed there (in an unzipped copy: only the files on the app's own list, written when it was built, that are still exactly as they were: same name, size and SHA-256), its Start menu shortcuts and starting with Windows. Folders go only if nothing else is left in them. What only works once the app has closed is done by one plain, visible command window; no script file, nothing hidden. Files you saved with the app always stay.
- **Your files go to `Documents\aGoldenFinder`** (Linux: `~/Documents/aGoldenFinder`) unless you pick another folder. A folder used before stays in use while it has files in it.
- **Fixed:** the top bar is readable in the Light theme.

No new internet connections.

## 1.1 — first public release

- **First public release:** find the biggest, sharpest copy of a picture on the web with the reverse image search engines you choose (Google Lens, Bing, Yandex, TinEye, SauceNAO, IQDB: each off until you switch it on). Save, copy, or open where it came from.
- **Everything starts off:** every engine and every setting, and the app doesn't go online until you start a search or press *Check for updates*.
- **History is off** until you turn it on, and stays on your device. The engines' cookies are kept in memory only and forgotten when the app closes.
- **Honest answers:** an engine that refuses a search, asks for a robot check or can't be reached says so, never "nothing found".
- **Windows and Linux** (64-bit). No Android version yet.
