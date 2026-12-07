<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

# aGoldenFinder

提供一張圖片（重新發布、螢幕截圖、裁剪、編輯副本），它會在網路上找到最大、最清晰的副本。適用於 Windows 和 Linux。

免費且開源。下載內容由 GitHub 根據此儲存庫中的程式碼建立，您可以自行驗證（請參閱[自行驗證](#checking-it-yourself)）。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. 除了英文以外，所有語言都是使用本地 AI 模型翻譯，然後再進行檢查：可能會有幾行文字仍然是英文，或讀起來略顯生硬。歡迎提供更正（開立 issue）。

應用程式會以您裝置的語言開啟（如果有的話），否則則以英文開啟。**Settings → Language** 可以隨時更改語言：這是一個可以摺疊的選單，包含搜尋框，每種語言都以其名稱顯示。所有文字都位於應用程式本身 (`web/lang/`)：沒有任何文字是在網路上翻譯或下載的。

## 特别感謝

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智慧、測試與想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智慧、測試與想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智慧、測試與想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智慧、測試與想法

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>尋找</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>設定（全部關閉）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>歷史記錄（一開始關閉）</b></td><td></td></tr>
</table>

<sub>這些螢幕截圖是使用此程式碼製作的應用程式介面（名稱旁邊的小 *Web* 標籤是截圖時的預覽模式）。故意沒有截取搜尋結果的螢幕截圖：它們會顯示其他人的圖片。</sub>

## 初次啟動

您第一次開啟 (以及更新後的一次)，一個簡短的 **開始設定** 會逐一瀏覽每個設定。除非您更改它，否則不會有任何變更；**略過開始設定** 會保持所有設定不變，而「設定」→「開始設定」→ **重新執行開始設定** 會再次顯示它。**退出前詢問** (設定，關閉) 會先詢問關閉和退出。

## 它能做什麼

- **提供一張圖片：** 一個轉發、螢幕截圖、裁剪或編輯副本（選擇檔案、貼上、拖放，或貼上連結）。它會尋找網路上**最大、最清晰的副本**，並列出相符的結果，從最大的開始，並顯示每個結果比您的圖片多出多少像素。
- **您選擇的搜尋引擎：** Yandex、Google Lens、Bing、TinEye、SauceNAO、IQDB、Baidu 和 Sogou（Baidu 和 Sogou 有自己的索引：壁紙網站和轉發，其他引擎無法列出）。**一開始沒有啟用任何引擎**：在 *Settings → Where to look* 中選擇。
- **搜尋期間，在引擎的結果旁邊，嘗試 + <引擎>** 會針對該次搜尋執行您未啟用的其中一個引擎。
- **找到的副本上方的篩選器：** *Show*（全部、相同圖片、更寬（未裁剪）、編輯副本）、*Size*（任何、大於您的圖片、2 倍或更多、4 倍或更多）、*Type*（從找到的結果中選擇 JPG、PNG、WEBP…）和 *Sort*（從最大開始、最接近匹配、按網站）。篩選器僅會隱藏：標題會顯示顯示的數量，而 **Clear the filters** 會將它們全部還原。篩選器會持續到應用程式關閉；排序會在該裝置上記住。
- **隱藏一個網站：** 在每個副本下方，**Hide <site>** 會隱藏來自該網站的所有副本，現在和後續搜尋（列表保存在應用程式的設定中，僅限於此裝置）。*Settings → Hidden sites* 會列出它們；按下一個以再次顯示它。
- **更深入地搜尋：** **Search again from this one**（在最大的副本上）和 **Search from this**（在每個副本下方）會使用您啟用的引擎，搜尋該副本而不是您的圖片。*Settings → Search deeper → Also search a mirrored copy* 和 *Also search its middle part*（兩者都關閉）會要求每個引擎再次使用翻轉後的圖片，以及其中間 70% 的圖片：每個引擎會執行一次額外的搜尋，因此需要更長的時間，並且可能會更快觸發機器人檢查。
- **如何搜尋（可選，關閉）：** 搜尋顯示它的頁面內部，包括裁剪和編輯的匹配項，顯示較小的副本，以及在拖放圖片後立即開始搜尋；*How far to look*：快速、正常或深入。
- **然後：** **Save** 一個副本（在 Windows 上儲存到 `C:\Users\<you>\aGolden\aGoldenFinder\Files`，在 Linux 上儲存到 `~/aGolden/aGoldenFinder/Files`），複製它，複製它的連結或開啟它來源的頁面。*Save the best one by itself when the search ends* 是可選的（關閉）。
- **誠實的回覆：** 如果引擎拒絕搜尋、要求機器人檢查或無法連線，應用程式會告知您（例如 *"TinEye refused the search (error 405)"*），而不會顯示“未找到任何內容”。
- **歷史記錄（可選，關閉）：** *Keep a history of my searches*：您搜尋的最後 25 張圖片，以及找到的最大副本，僅限於此裝置。關閉：搜尋後不會保留任何內容。關閉它會詢問是否要刪除已保留的內容。
- **更新：** *Check for updates*（頂部的按鈕）。*Check for updates when the app opens* 和 *Install right away when I press Check for updates*（Settings → Updates）是可選的（關閉）。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小、托盤選項以及 *Start with Windows*（Linux：*Start when I sign in*），全部關閉。在 Linux 上，托盤圖示需要 AppIndicator 支援（在 GNOME 上，需要一個擴充功能）。

**一切從開始。** 每次您第一次開啟應用程式時，所有搜尋引擎和設定中的開關都會關閉，且應用程式在您開始搜尋或按下 *檢查更新* 之前不會連線到網路。主題會遵循您裝置的淺色/深色設定，直到您選擇一個為止。

## 下載並執行

### Windows 10 / 11 (64 位)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) 下載 **`aGoldenFinder.exe`**。
2. 執行它。無需安裝。
3. 檔案未進行程式碼簽署（每年都需要花錢），因此 Windows 可能會顯示 *"Windows 保護了您的電腦"*：點擊 **更多資訊 → 仍然執行**。 若要確認檔案確實是由此程式碼建構而成，請參閱 [自行驗證](#checking-it-yourself)。

### Linux (64-bit)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) 下載 **`aGoldenFinder.AppImage`**。
2. 讓它可執行：右鍵點擊 → 屬性 → 勾選 *允許將檔案作為程式執行*，或 `chmod +x aGoldenFinder.AppImage`。
3. 打開它。無需安裝，不需要管理員權限。如果無法打開，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能執行 AppImages (Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`)。

目前尚無 Android 版本。或者，一旦 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 列出它，就可以從那裡安裝。

.exe 和 AppImage 可以在您放置它們的任何資料夾中執行，並且您可以隨時移動它們：應用程式保存的內容在其自己的資料夾中 (請參閱 [它儲存位置](#where-it-keeps-things))，永遠不會與其放在一起。

## 儲存位置

- **Windows:** 應用程式的所有資料都儲存在您 Windows 帳戶中的一個資料夾中，`C:\Users\<you>\aGolden\aGoldenFinder`：
  `Settings`（其設定；如果您開啟此功能，則為您的搜尋記錄）、`Files`（您儲存的副本，除非您選擇另一個資料夾），以及如果應用程式需要輔助程式，`bin`（每次啟動前都會檢查其 SHA-256；沒有任何程式從臨時資料夾執行）。只有您的帳戶可以開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenFinder`。
- **.exe（或 AppImage）可以位於任何資料夾中**，您可以隨時移動它：沒有任何東西依賴它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenFinder`（Linux `~/.config/aGoldenFinder`）一次性移動到這裡；
  只有在複製完成後才會移除舊資料夾。舊版本使用的仍然包含檔案的檔案資料夾會繼續使用（沒有任何東西自行移動）。

**Settings → 變更…** 選擇另一個資料夾；**使用預設值** 返回。當您變更時，應用程式會詢問是否要移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自己的 Files 資料夾移動）；該資料夾中的任何其他內容都會保留，如果它沒有自己的內容，則不會詢問任何問題。Settings → **此應用程式的資料夾** → **開啟** 會顯示應用程式本身的位置。

## 它在您的電腦上觸及的部分

### Windows
| | |
|---|---|
| **讀取** | 您提供的圖片。僅此而已，不會讀取您的任何其他資料。 |
| **來自 aGoldenHub 的備註** | 在應用程式執行期間，它大約每秒檢查其 `Settings` 資料夾中的兩個小備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式之前留下，或當您選擇其 **強制關閉** 時（開啟的副本會以正常方式退出），以及 `raise.txt`，由 aGoldenHub 在應用程式已經開啟時，您點擊該處留下（它會移到前景）。應用程式會刪除備註且不從中讀取任何內容；它也會在啟動時刪除剩餘的備註。任何資料都不會上傳到網路。 |
| **寫入** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings`（設定；僅在您開啟時儲存您的歷史記錄）以及您儲存在 `C:\Users\<you>\aGolden\aGoldenFinder\Files`（或您選擇的資料夾）中的副本。在您選擇的更新安裝時：新的 `.exe` 檔案會放在舊檔案旁邊，並替換它。 |
| **對 Windows 的更改** | 僅在您開啟 *開機時啟動* 時：在您使用者帳戶的啟動列表中新增一個項目（工作管理員 → 開啟時啟動的應用程式），在您關閉時移除。 |
| **管理員權限** | 從未要求。 |

### Linux
| | |
|---|---|
| **讀取** | 您提供的圖片。除此之外，不會讀取您的任何其他資料。 |
| **寫入** | `~/aGolden/aGoldenFinder/Settings`（設定；只有在您啟用時才會儲存您的歷史記錄）以及您儲存在 `~/aGolden/aGoldenFinder/Files`（或您選擇的資料夾）中的副本。在您選擇更新時：新的 `.AppImage` 會下載到您正在執行的檔案旁邊並覆蓋它。 |
| **對您系統的更改** | 只有在您開啟 *登入時自動啟動* 時：在 `~/.config/autostart` 中建立一個檔案，停用時會移除。 |
| **管理員權限** | 從未要求。 |

## 它透過網路傳送什麼

**本身而言：** 什麼都不傳送。它開啟時不會從網路載入任何內容（拼寫檢查器已關閉）。只有在您按下 *檢查更新*，或如果您開啟 *應用程式開啟時檢查更新*，它才會檢查更新。它永遠不會自行安裝：您按下更新，除非您開啟 *按下檢查更新時立即安裝*（然後您啟動的檢查會安裝找到的內容）。

所有其他操作僅在您使用功能時發生：

- **搜尋**（僅在您啟動搜尋時，使用您開啟的引擎）：**您的圖片**（或來自連結的連結）會傳送到這些引擎：`yandex.com`、`lens.google.com`、`www.bing.com`、`tineye.com`（其結果位址，`tineye.com/api/v1/result_json/`）、`saucenao.com`、`iqdb.org`、`graph.baidu.com`、`pic.sogou.com`。使用 *從這個搜尋* 時，會傳送該副本而不是您的圖片；使用 *更深入搜尋* 時，也會傳送翻轉後的副本和您圖片的中間部分。每個引擎都會在其應用程式內的隱藏視窗中開啟，並像在瀏覽器中一樣執行，具有自己的指令碼和 Cookie；**Cookie 僅保存在記憶體中，並在關閉應用程式時遺忘**。引擎會看到您的 IP 位址，就像任何搜尋一樣。
- **比較：** 為了與您的圖片進行比較，會下載其結果中的圖片；如果開啟 *開啟顯示圖片的頁面*，也會開啟指向這些頁面的頁面。對於一些知名網站（Twitter/X、Reddit、Imgur、Pinterest、Discord 的圖片連結、Wikimedia、Tumblr、Google/Blogger、Flickr、YouTube 縮圖、ArtStation、9GAG），它也會嘗試該網站的完整大小位址。
- **機器人驗證：** 如果引擎要求您證明您不是機器人，應用程式會告知，您可以開啟其視窗自行回答。
- **儲存/複製：** 從其所在位置下載您選擇的副本。
- **更新檢查：** `github.com`：此倉庫的“最新版本”位址指向的位置（即最新版本），以及您按下更新時的檔案純下載連結。GitHub 不會將這兩個請求計入每小時限制；如果它曾經顯示“太多”，應用程式會告訴您再次嘗試的時間。
- **開啟頁面：** 僅在您點擊它時在您的瀏覽器中開啟。

- **aGoldenHub 卡片和欄位** (設定 → aGoldenHub)：卡片會顯示其他公開的 aGolden 應用程式，並提供連結至 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在應用程式底部顯示 aGoldenHub 欄位** (預設關閉) 會新增一個貫穿所有應用程式的欄位。兩者都是
  純粹的連結：在您點擊其中一個連結之前，不會載入或傳送任何內容。

這是程式碼中所有位址的完整列表。沒有帳戶、廣告、分析或日誌伺服器。

## 彈出視窗和命令視窗

每一個問題和訊息都是應用程式自己的彈出視窗，具有其獨特的外觀。 命令視窗僅在兩種情況下顯示，並且應用程式內部的彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自己的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe 檔案，重新開啟應用程式並自行關閉），以及在「危險區域」中執行 **重置應用程式** / **解除安裝**（在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會出現一個彈出視窗告知您並先詢問。 只有在按下 **是** 之後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示其自己的問題）並關閉該副本；不會執行任何其他操作。 **否** 會保持所有內容不變。

**確認退出 …？** 提示（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」會將其重新開啟。 沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的操作都會每次詢問。

## 親自驗證

- **程式碼：** 應用程式執行的所有內容都位於此儲存庫中 (`desktop/` 和 `web/`)。
- **由 GitHub 建構：** 每個版本都是由 GitHub Actions 從此程式碼 ([`.github/workflows/build.yml`](.github/workflows/build.yml)) 建構而成，在 GitHub 自己的機器上 (Windows 和 Linux)；沒有任何手動上傳。每個版本都會命名提交並連結到確切的建構。
- **簽署證明：** GitHub 會簽署記錄，說明哪個建構產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 與 VirusTotal：** 每次發布都會列出每個檔案的 SHA-256，並連結到其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **沒有日誌伺服器：** 此應用程式沒有傳送日誌或報告的位址。
- **自行構建：** 分支儲存庫並執行 *Build apps* 工作流程，或在您的電腦上 (Node.js 22)：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **重置應用程式**和**解除安裝**無法撤銷：它們會刪除其設定和您的搜尋記錄（如果您已啟用）。**您保存的文件會保留**，除非您勾選下方方塊。

**從應用程式中：** 設定 → **危險區域**（深紅色，摺疊直到您展開它）。按下按鈕 3 次，然後應用程式會再次詢問並顯示將刪除和保留的內容；除非您說“是”，否則不會發生任何情況。

- **重置應用程式**會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝**會移除其 `Settings` 和 `bin`、其捷徑以及與 Windows 一起啟動（Linux：登入時），然後會告訴您
  `.exe` 檔案的位置（它也只會在位於應用程式資料夾內時被刪除；否則請自行刪除）。
  **您保存的副本會保留**，除非您勾選 **同時刪除我的保存文件（N 個文件，X MB）**（預設未勾選）。您自己選擇的資料夾始終會保留。應用程式的資料夾只有在其中沒有任何內容時才會被刪除。

**手動移除：**

**Windows：** 關閉它（包括從工作列通知區域），然後刪除您放置的 `aGoldenFinder.exe`，然後刪除 `C:\Users\<you>\aGolden\aGoldenFinder`
（其 `Files` 資料夾包含您保存的內容：如果您想要保留，請保留它）。如果您已啟用 *開機時自動啟動*，請先關閉它。

**Linux：** 關閉它（包括從工作列通知區域），然後刪除 `aGoldenFinder.AppImage`，然後刪除 `~/aGolden/aGoldenFinder`。如果您已啟用 *登入時自動啟動*，
請先關閉它（或刪除其在 `~/.config/autostart` 中的檔案）。

## Notes

- Windows 10 / 11 (64 位元) 和 Linux (64 位元)。目前尚無 Android 版本。
- 搜尋引擎有其自身的服務條款；應用程式會開啟其正常的網頁，就像您一樣。其頁面可能會變更，這可能會導致其中一個停止工作，直到應用程式更新為止；應用程式會告知您。
- 這是一個愛好專案，按原樣提供，不提供任何保證。
- 發現錯誤？[開啟 issue](../../issues/new/choose)（請勿包含個人詳細資訊）。安全問題？請參閱 [SECURITY.md](.github/SECURITY.md)。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每次發布也會列出自前一個版本以來已變更的檔案，並提供連結至逐行比較。

## Licence

[MIT](LICENSE)。

## About

使用您選擇的反向圖片搜尋引擎，在網路上找到圖片的最大、最清晰的副本。Windows 和 Linux。無需帳戶，無需追蹤。
