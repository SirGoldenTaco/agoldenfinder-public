## What changed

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
