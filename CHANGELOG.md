# What changed in aGoldenFinder

Newest first. Each release on GitHub also lists the files changed since the one before.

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
