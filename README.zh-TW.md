<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

提供一張圖片（轉發、截圖、裁剪或編輯過的版本），它就能在網路上找到最大、最清晰的副本。適用於 Windows 和 Linux。

免費且開源。下載版本由 GitHub 從本儲存庫中的程式碼建置而成，您可以自行驗證（請參閱 [自行驗證](#checking-it-yourself)）。

## 語言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 種語言：English、Français、Español、Deutsch、Português (Brasil)、Italiano、Nederlands、Polski、Русский、Українська、Türkçe、日本語、한국어、簡體中文 和 繁體中文。除 English 外，其餘語言均由本地 AI 模型翻譯並經過檢查：少數行可能仍保留為 English 或讀起來略顯生硬。歡迎提出修正建議（開啟一個 issue）。

應用程式會以您裝置的語言開啟（若該語言受支援），否則則以英文開啟。**設定 → 語言** 隨時可變更：這是一個可摺疊的選單，內含搜尋框，每種語言皆以其自身名稱顯示。所有文字皆位於應用程式內部（`web/lang/`）：不會進行線上翻譯，也不會下載任何內容。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley))：人類大腦，測試與點子
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto))：人類大腦，測試與點子
- **licorecoil** ([@licorecoil](https://github.com/licorecoil))：人類大腦，測試與點子
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo))：人類大腦，測試與點子

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="尋找"></a><br><b>尋找</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="設定 （全部關閉）"></a><br><b>設定 （全部關閉）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="歷史記錄 （初始為關閉）"></a><br><b>歷史記錄 （初始為關閉）</b></td><td></td></tr>
</table>

<sub>這些截圖是應用程式自身的介面，由這段程式碼生成（名稱旁邊的小 *Web* 標籤表示它們是在預覽模式下拍攝的）。刻意沒有搜尋結果的截圖：因為那會顯示其他人的圖片。</sub>

## 首次啟動

第一次開啟時（以及更新後一次），簡短的 **Start setup** 會帶您走過所有設定：一條可跳轉的步驟路徑，每個步驟的設定以大型卡片呈現，顯示您所做的變更以及 **Undo**，Back 和 Next 始終可見；若中途關閉，再次開啟時會從同一個步驟繼續。除非您進行變更，否則不會有任何改變；**Keep everything and start** 會保持所有設定不變，而 Settings → Start setup → **Run the start setup again** 會再次顯示它。**Bring settings from another aGolden app**（預設關閉，僅當此電腦上的另一個 aGolden app 已儲存其選擇時才會顯示）會複製該 app 的主題、語言、aGoldenHub 列和視窗開關。**Ask before quitting**（Settings，預設關閉）會讓 X 和 Quit 先詢問。

要進行搜尋，需要開啟兩項：**Settings → AI/Internet → Internet**（預設關閉）以及 **Settings → 搜尋位置** 中至少一個引擎（預設無）。

## 功能

- **給它一張圖片：** 可以是轉貼、截圖、裁切或編輯過的副本（選擇檔案、貼上、拖放，或貼上連結）。它會在網路上尋找**最大、最清晰的副本**，並列出符合的結果，最大的排在最前面，同時顯示每個副本比你的圖片多多少像素。**多張圖片或整個資料夾**會進入佇列，並依序搜尋。按下你的圖片預覽圖，或某個副本的預覽圖，即可放大查看。
- **尋找畫面：** 在寬視窗中，搜尋引擎和*搜尋方式*開關位於左側，中間是拖放區並說明運作方式，右側則是您最近的搜尋記錄（僅在開啟歷史記錄時顯示）。
- **比較：** 將您的圖片疊加在找到的副本上，透過可拖曳的手柄進行分割；滑鼠滾輪會同時縮放兩者。在最佳副本上選擇**比較，全視窗**，或在每個副本下方選擇**比較**。
- **來源：** 開啟*查看包含它的網頁*後，最佳副本會顯示**最早的貼文**（提供日期的最早頁面）和**可能的作者**（該頁面提供的名稱）。這些資訊來自頁面本身：找到的最早頁面不一定是第一則貼文。
- **優先選擇無浮水印或邊框的副本（選填，預設關閉）：** 副本之間會進行比較；在所有地方都與其他副本匹配的會被標記為**乾淨**並優先選擇，帶有標誌、新增文字或邊框的會被標記為**有標記？**（絕不會被隱藏）。這至少需要三個副本，且可能會出錯。
- **圖庫：** **儲存在圖庫**會將副本儲存到您的資料夾，並在圖庫分頁中列出其來源，僅限於此裝置（最多 400 張圖片）。圖庫內的資料夾（標籤：檔案仍保留在原本儲存的資料夾中）、搜尋框和排序功能；每張圖片上可進行：重新命名、開啟來源頁面、**尋找更大的**、移至資料夾、移除（檔案仍保留）。*搜尋結束時將最佳副本儲存在圖庫*（設定 → 儲存中）為選填（預設關閉）。
- **剪貼簿和右鍵（選填，兩者預設關閉）：** **當我複製圖片時提供搜尋**：當您將應用程式置前且剪貼簿中包含圖片時，會顯示一行提示進行搜尋（僅在此時讀取剪貼簿，且在您按下前不會進行搜尋）。**在 Windows 的右鍵選單中「使用 aGoldenFinder 尋找最大尺寸」**（Windows）會在圖片檔案的選單中新增一行，並彈出說明其功能的視窗。透過此方式傳入或拖放到應用程式檔案上的圖片，都會被搜尋。
- **✨ AI 推測（選填，預設關閉；設定 → AI/網路 預設為關閉）：** 您選擇的 AI 會查看您圖片的小副本，說明其內容和來源，並將其描述在 Bing 圖片中搜尋：這通常能找到原始圖片。由誰回答由您決定：**Claude**（使用您自己的金鑰，`api.anthropic.com`）、**OpenRouter**（使用您自己的金鑰，`openrouter.ai`；免費模型由可能保留您發送內容的供應商執行，卡片上會說明）、**其他服務**（您輸入的任何 OpenAI 相容位址和金鑰）或**在此電腦上（Ollama）**（`127.0.0.1:11434`：任何內容都不會離開您的電腦）。可以勾選多個：每個 ✨ 然後會詢問由哪個服務回答。每個卡片都會說明資料去向和發送內容。
- **您選擇的搜尋引擎：** Yandex、Google Lens、Bing、TinEye、SauceNAO、IQDB、Baidu 和 Sogou（Baidu 和 Sogou 擁有自己的索引：其他引擎從未列出的壁紙網站和轉貼）。**預設全數關閉**：在*設定 → 搜尋位置*中選擇。
- **搜尋期間，引擎結果旁的「也嘗試 + <engine>」**會針對該次搜尋執行一個您關閉的引擎。
- **找到的副本上方的篩選器：** *顯示*（全部、相同圖片、更寬（未裁切）、編輯過的副本）、*尺寸*（任意、比您的大、2 倍或更多、4 倍或更多）、*類型*（JPG、PNG、WEBP… 來自找到的結果）和*排序*（最大優先、最接近匹配、依網站）。篩選器僅隱藏項目：標題會顯示顯示了多少個，**清除篩選器**會恢復顯示所有項目。篩選器持續有效直到應用程式關閉；排序會在此裝置上記住。
- **隱藏網站：** 在每個副本下方，**隱藏 <site>** 會隱藏來自該網站的所有副本，包括現在和後續搜尋（清單儲存在此裝置的應用程式設定中）。*設定 → 隱藏網站*會列出它們；按下其中一個即可再次顯示。
- **更深入搜尋：** **從此處再次搜尋**（在最大副本上）和**從此處搜尋**（在每個副本下方）會搜尋該副本而非您的圖片，使用您開啟的引擎。*設定 → 更深入搜尋 → 也搜尋鏡像副本*和*也搜尋其中間部分*（兩者預設關閉）會要求每個引擎再次搜尋您的圖片翻轉版本，以及其中間 70% 的部分：每個引擎各多一次搜尋，因此耗時較長且機器人檢查會更早出現。
- **搜尋方式（選填，預設關閉）：** 查看包含它的網頁、包含裁切和編輯的匹配、也顯示較小的副本、圖片拖放後立即開始搜尋；*搜尋範圍*：快速、普通或深度。
- **然後：** **儲存**副本（在 Windows 上為 `C:\Users\<you>\aGolden\aGoldenFinder\Files`，在 Linux 上為 `~/aGolden/aGoldenFinder/Files`）、儲存在圖庫、複製、複製其連結或開啟其來源頁面。*搜尋結束時自動儲存最佳的一個*為選填（預設關閉）。
- **誠實的回應：** 如果引擎拒絕搜尋、要求機器人檢查或無法連線，應用程式會說明（例如 *"TinEye 拒絕了搜尋（錯誤 405）"*），絕不會說「未找到」。
- **歷史記錄（選填，預設關閉）：** *儲存我的搜尋歷史記錄*：您最近搜尋的 25 張圖片，包含找到的最大副本，僅限於此裝置。關閉：搜尋後不會保留任何內容。關閉時會詢問是否刪除已保留的內容。
- **更新：** *檢查更新*（頂部的按鈕）會開啟一個顯示每個步驟的畫面；目前發生的事情會保持在頂部。被中斷、不是程式或磁碟空間不足的更新下載會被拒絕並說明原因。*應用程式開啟時檢查更新*和*按下檢查更新時立即安裝*（設定 → 更新）為選填（預設關閉）。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小、動態效果、系統匣選項和*隨 Windows 啟動*（Linux：*登入時啟動*），全部預設關閉。在 Linux 上，系統匣圖示需要 AppIndicator 支援（在 GNOME 上為擴充功能）。分頁（尋找、圖庫、歷史記錄）位於頂部列的名稱旁邊，設定在右側。文字大小是視窗的實際縮放：在 150% 或 200% 時，頂部列保持為一行（應用程式自身的項目會先縮短，然後檢查更新和設定變成圖示），彈出視窗和訊息保持在視窗內。
- **觸控螢幕：** 向左或向右滑動以切換分頁。

**一切皆為關閉狀態。** 首次開啟時，所有搜尋引擎與「設定」中的所有開關均為關閉狀態，**網路**（設定 → AI/網路）為關閉，且**誰來回答 ✨** 設為**關閉**，直到您開啟網路並開始搜尋，或按下*檢查更新*，應用程式才會連線。主題會遵循裝置的淺色／深色設定，直到您手動選擇為止。

## 設定

- **在寬視窗中**，設定 是一個面板：每個群組都是一張卡片，排列為 2 或 3 欄，**AI/Internet** 置於最前，頂部有一個搜尋框（也能找到近似匹配），Updates 和 Danger zone 橫跨底部。**應用程式位置** 顯示 .exe (AppImage)，並提供 **Show** 和 **Move…** 按鈕（在 Windows 上啟動時，捷徑會跟著移動）。
- **AI/Internet:** **Internet** 預設為關閉。當它關閉時，應用程式內除更新檢查（它們有獨立的開關）外，不會有任何內容連線到網際網路：沒有搜尋、沒有連結、沒有 WebDAV 備份、沒有 AI（除了 On this PC (Ollama)）。關閉時會先列出哪些功能會停止。**Who answers ✨** 預設為 **Off**（任何地方都沒有 ✨ 按鈕，也不會將任何內容傳送至 AI）。
- **Backup (optional, off):** 設定 旁邊的儲存圖示。應用程式設定的一份副本（您的金鑰僅存在於用密碼鎖定的副本中）會傳送至您選擇的位置：**a folder**（OneDrive、Google Drive 或 Dropbox 資料夾也可用）、**a USB key**（插入時複製）或 **WebDAV / Nextcloud**（僅在 Internet 開啟時），每次變更、每天一次或僅在您按下時執行。**Lock with a password** 會加密副本（AES-256-GCM，金鑰由您的密碼透過 scrypt 生成）；**Compare** 顯示副本會變更哪些內容，**Bring back** 則還原它（僅寫入應用程式自身的設定名稱）。副本儲存在 `C:\Users\<you>\aGolden\aGoldenFinder\Backups`（Linux 為 `~/aGolden/aGoldenFinder/Backups`）以及您選擇的位置。
- **Logs:** 應用程式僅在本機電腦上保留一份簡短的自身錯誤清單（`Settings\logs\errors.txt`，最多 512 KB，保留一份較舊的檔案；Reset 會清空它）。不會傳送任何內容。**Export my logs** 會先移除個人詳細資訊（您的使用者名稱、此電腦的名稱、您的主資料夾、電子郵件和網際網路位址、金鑰）後儲存一份副本，並在您儲存前顯示它。

## 下載並執行

### Windows 10 / 11 (64-bit)
1. 從 [latest release](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) 下載 **`aGoldenFinder.exe`**。
2. 執行它。無需安裝。
3. 該檔案未進行程式碼簽章（這每年都需要費用），因此 Windows 可能會顯示 *"Windows protected your PC"*：請點擊 **More info → Run anyway**。若要確認該檔案確實是由此程式碼建置而成，請參閱 [Checking it yourself](#checking-it-yourself)。

### Linux (64-bit)
1. 從[最新發布版本](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest)下載 **`aGoldenFinder.AppImage`**。
2. 使其可執行：右鍵 → 屬性 → *允許將檔案執行為程式*，或執行 `chmod +x aGoldenFinder.AppImage`。
3. 開啟它。無需安裝，也不需要管理員權限。如果無法開啟，請從終端機啟動以查看原因；某些系統需要 FUSE 2 才能運行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

目前還沒有 Android 版本。或者等它在 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 上列出後再從那裡安裝。

.exe 和 AppImage 可以放在任何資料夾中運行，並隨時移動：應用程式保留的資料位於其自身的資料夾中（請參閱[資料儲存位置](#where-it-keeps-things)），絕不會儲存在其旁邊。

## 資料存放位置

- **Windows:** 應用程式儲存的所有內容都位於您 Windows 帳戶中的單一資料夾：`C:\Users\<you>\aGolden\aGoldenFinder`：
  `Settings`（其設定、包含每張圖片小型預覽的 Library 清單、如果您新增任何 AI 金鑰則會加密儲存、包含其自身錯誤的 `logs`；僅當您開啟時才儲存搜尋歷史記錄）、`Files`（您儲存或保留在 Library 中的副本，除非您選擇其他資料夾）、`Backups`（僅當您使用備份功能時）以及，如果應用程式需要輔助程式，則為 `bin`（每次啟動前都會針對其 SHA-256 進行檢查；不會從暫存資料夾執行任何內容）。只有您的帳戶可以開啟它，因此共用電腦上的每個帳戶都有各自的資料夾。
- **Linux:** 相同，位於 `~/aGolden/aGoldenFinder`。
- **.exe（或 AppImage）可以放在任何資料夾**，您可以隨時移動它：沒有任何內容依賴其位置。它不會自行移動。
- **來自較早版本：** 其設定會從 `%APPDATA%\aGoldenFinder`（Linux `~/.config/aGoldenFinder`）一次性移動到此處；舊資料夾僅在副本檢查通過後才會被刪除。較早版本使用且仍包含檔案的檔案資料夾會繼續使用（沒有任何內容會自行移動）。
- **金鑰和密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）會加密儲存：** 在 Windows 上使用 Windows 針對您帳戶的自身保護（DPAPI），在 Linux 上使用系統金鑰環（沒有金鑰環時：僅在應用程式運行期間，因此您下次需要重新輸入）。

**設定 → Change…** 選擇另一個資料夾；**Use the default** 返回預設值。當您更改時，應用程式會詢問是否移動已儲存的內容：不會從您選擇的資料夾移動任何內容（僅從其自身的 Files 資料夾移動）；該資料夾中的其他內容會保留，如果沒有其自身的內容，則不會詢問。設定 → **This app's folder** → **Open** 顯示應用程式自身的資料夾，而 **Where the app is** → **Show** 顯示 .exe（AppImage）本身；**Move…** 將其複製到您選擇的資料夾並從那裡重新啟動（隨 Windows 啟動和指向它的快捷方式會跟隨它；舊檔案會在新檔案運行後刪除；其設定和檔案保留在原處）。

## 它在你的電腦上會動什麼

### Windows
| | |
|---|---|
| **Reads** | 您提供的圖片（也包含透過右鍵選單項目傳入或拖放到應用程式檔案上的圖片）。只有在您按下「貼上」，或當您開啟「複製圖片時提供搜尋」並將應用程式切換到前景時，才會讀取剪貼簿。在初始設定中，會讀取此電腦上其他 aGolden 應用程式的 `Settings\look.json`（主題、語言、aGoldenHub 列、視窗開關），僅為了提供「從另一個 aGolden 應用程式導入設定」。不會讀取您的其他任何內容。 |
| **Notes from aGoldenHub** | 在應用程式執行期間，它大約每秒檢查兩次其自身 `Settings` 資料夾中的兩個小型備註檔案：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、解除安裝或關閉應用程式前留下，或由您選擇其「強制關閉」時的第二份此應用程式副本留下（已開啟的副本則會以正常方式結束），以及 `raise.txt`，由 aGoldenHub 在您點擊該應用程式（當它已開啟時）留下（它會切換到前景）。應用程式會刪除該備註且不從中讀取任何內容；啟動時也會刪除殘留的備註。沒有任何內容會上傳至網路。 |
| **Writes** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings`（設定、Library 清單、加密的 AI 金鑰、`logs\errors.txt`，以及包含此應用程式主題、語言、aGoldenHub 列和視窗開關的 `look.json`，以便另一個 aGolden 應用程式的初始設定可以提供這些選項；僅當您開啟時才包含您的歷史記錄），您儲存或保留在 `C:\Users\<you>\aGolden\aGoldenFinder\Files`（或您選擇的資料夾）中的副本，以及 Backup 在 `Backups` 和您選擇的位置中的副本（僅當您開啟 Backup 時）。在您選擇的更新安裝期間：新的 `.exe` 會放在舊的旁邊，並就地替換。 |
| **Changes to Windows** | 僅當您開啟「隨 Windows 啟動」時：在您的使用者啟動清單中新增一個項目（工作管理員 → 啟動應用程式），關閉時會移除。僅當您開啟右鍵選單項目時：在您自己的使用者註冊表部分中新增一個金鑰（`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`），使用 Windows 自帶的 `reg.exe` 寫入，並在您關閉、重設或解除安裝時移除；如果您移動 .exe，該項目會跟著移動。 |
| **Administrator rights** | 永遠不會要求。 |

### Linux
| | |
|---|---|
| **Reads** | 您提供的圖片（也包括拖放到應用程式檔案上的圖片）。剪貼簿僅在您按下「貼上」，或當 *我複製圖片時提供搜尋* 開啟且您將應用程式帶到前景時讀取。在初始設定中，會讀取此電腦上其他 aGolden 應用程式的 `Settings/look.json`，僅為了提供 **從另一個 aGolden 應用程式導入設定**。不會讀取您的其他任何內容。 |
| **Writes** | `~/aGolden/aGoldenFinder/Settings`（設定、Library 清單、系統金鑰環中的 AI 金鑰、`logs/errors.txt`、`look.json`；僅在您開啟時寫入您的歷史記錄）、您儲存或保留在 `~/aGolden/aGoldenFinder/Files`（或您選擇的資料夾）中的副本，以及 Backup 的副本在 `Backups` 和您選擇的位置（僅在您開啟 Backup 時）。在您選擇的更新安裝期間：新的 `.AppImage` 會下載到您正在執行的檔案旁邊並覆蓋重命名。 |
| **Changes to your system** | 僅在您開啟 *登入時啟動* 時：在 `~/.config/autostart` 中建立一個檔案，關閉時會移除。 |
| **Administrator rights** | 永遠不會要求。 |

## 它透過網路傳送什麼

**本身：** 什麼都沒有。開啟時不會從網路載入任何內容（拼字檢查已關閉）。它只會在您按下 *Check for updates* 時檢查更新，或者如果您開啟 *應用程式開啟時檢查更新*，則每次開啟時都會檢查。它絕不會自行安裝：您需要按下 更新，除非您開啟 *按下 Check for updates 時立即安裝*（這樣您啟動的檢查就會安裝它找到的內容）。

**設定 → AI/Internet → Internet 預設為關閉。** 當它關閉時，除了更新檢查（它們有自己的開關）之外，應用程式中的任何功能都不會連線到網路：搜尋、您貼上的連結、WebDAV 備份以及除了 *On this PC (Ollama)* 以外的所有 AI 功能都會被拒絕，並顯示說明原因的訊息。先關閉它會列出哪些功能會停止。

**絕不會涉及您自己的電腦或家庭網路：** 在應用程式取得圖片或頁面之前，其名稱指向的每個位址都會被檢查，包括每次重定向之後，指向此電腦或您家庭網路的位址會被拒絕。

其他所有操作僅在 Internet 開啟且您使用該功能時發生：

- **搜尋**（僅在您啟動搜尋時，使用您已開啟的引擎）：**您的圖片**（若來自連結，則為該連結）會傳送至這些引擎：`yandex.com`、`lens.google.com`、`www.bing.com`、`tineye.com`（其結果位址為 `tineye.com/api/v1/result_json/`）、`saucenao.com`、`iqdb.org`、`graph.baidu.com`、`pic.sogou.com`。若開啟 *從此處搜尋*，則傳送的是該副本而非您的圖片；若開啟 *更深入搜尋*，則也會傳送翻轉後的副本以及您圖片的中間部分。每個引擎都會在應用程式內各自的隱藏視窗中開啟，並像在瀏覽器中一樣執行，擁有各自的腳本和 Cookie；**Cookie 僅保存在記憶體中，應用程式關閉時即被遺忘**。引擎會看到您的 IP 位址，如同任何搜尋一樣。
- **比對：** 結果中的圖片會被下載，以與您的圖片進行比對；若開啟 *查看包含它的網頁*，則它們指向的網頁也會被開啟。對於某些知名網站（Twitter/X、Reddit、Imgur、Pinterest、Discord 圖片連結、Wikimedia、Tumblr、Google/Blogger、Flickr、YouTube 縮圖、ArtStation、9GAG）上的圖片，它也會嘗試該網站的全尺寸位址。
- **機器人驗證：** 如果引擎要求您證明自己不是機器人，應用程式會提示您，您可以開啟其視窗自行回答。
- **儲存 / 複製 / 保留在圖庫中：** 從其來源下載您選擇的副本。按下副本的預覽圖也會從該處以全尺寸載入。圖庫中的 **尋找更大的** 是一項新的搜尋，使用您已開啟的引擎。
- **✨ AI 猜測**（僅在您選擇了 AI 並開啟猜測時）：您圖片的一個小副本會傳送至您選擇的 AI，並使用您自己的金鑰：**Claude** `api.anthropic.com`、**OpenRouter** `openrouter.ai`、**其他服務** 為您輸入的位址；若選擇 **在本機電腦上 (Ollama)**（`127.0.0.1:11434`），則永遠不會離開您的電腦。它回答的文字隨後會在 Bing 圖片（`www.bing.com`）上進行搜尋，即使 Bing 不是您的引擎之一。
- **備份到 WebDAV / Nextcloud**（僅在您添加該位置且網路開啟時）：設定副本會傳送至您輸入的位址，並使用您提供的使用者名稱和應用程式密碼。
- **更新檢查：** `github.com`：指向此儲存庫「最新發布」位址的地方（即最新版本），以及按下 更新 時檔案的直接下載連結。GitHub 不會將這兩者計入其每小時限制；如果它顯示「過多」，應用程式會告訴您何時可以重試。
- **開啟網頁：** 在您的瀏覽器中開啟，僅在您點擊時。

- **aGoldenHub 卡片與列**（設定 → aGoldenHub）：卡片會顯示其中一個其他公開的 aGolden 應用程式，並附有
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的連結；**在應用程式底部顯示 aGoldenHub 列**（預設關閉）會新增一個可切換這些應用程式的列。兩者皆為
  純連結：在您點擊其中一個之前，不會載入或傳送任何內容。

以上就是程式碼中所有位址的完整清單。沒有帳戶、沒有廣告、沒有分析功能，也沒有日誌伺服器。

## 彈出視窗與命令視窗

每個問題與訊息都是應用程式自身的彈出視窗，具有其獨特外觀。命令視窗僅在兩種情況下顯示，且應用程式內的彈出視窗會先說明其用途：當更新正在安裝時（**Update to v…**、**Force update**，或 **Install right away when I press Check for updates**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe，重新開啟應用程式並自行關閉），以及在危險區域執行 **Reset the app** / **Uninstall** 時（在應用程式關閉後完成作業）。

**無視窗（Windows）：** Windows 自身的 `reg.exe`，在應用程式啟動時執行一次，以讀取右鍵選單項目是否存在（若你移動了 .exe，則指向新位置），以及當你開啟或關閉該項目時。不會執行任何其他內容。

**強制關閉**（當已開啟一份副本時再開啟第二份副本會提供此選項）：若開啟的副本以管理員身分執行且 Windows 拒絕關閉它，彈出視窗會說明此情況並先詢問。只有在按下 **Yes** 後，應用程式才會啟動一次 Windows PowerShell（無視窗），向 Windows 請求管理員權限（Windows 會顯示其自身的詢問）並關閉該副本；不會執行任何其他內容。按下 **No** 則保持一切不變。

**Quit …?** 詢問（在 **Ask before quitting** 開啟時顯示）有一個 **Don't ask again** 方框：勾選它並按下 **Quit** 會關閉 **Ask before quitting**，而設定會將其重新開啟。其他彈出視窗沒有此方框；危險區域以及任何移動或刪除檔案的操作都會每次詢問。

## 自行驗證

- **程式碼：** 應用程式執行的所有內容都在此儲存庫中（`desktop/` 和 `web/`）。
- **由 GitHub 建置：** 每個版本都由 GitHub Actions 根據此程式碼（[`​.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的機器上（Windows 和 Linux）建置；沒有手動上傳任何內容。每個版本都會標註 commit 並連結到確切的建置。
- **簽署的證明：** GitHub 會簽署記錄，說明哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 與 VirusTotal：** 每個版本都會列出每個檔案的 SHA-256，並連結其 VirusTotal 掃描結果（約 70 個防毒引擎）。
- **無日誌伺服器：** 此應用程式沒有用於傳送日誌或報告的位址。其自身的錯誤清單會保留在此電腦上（設定 → Logs）。
- **自行建置：** fork 此儲存庫並執行 *Build apps* 工作流，或在您的 PC 上執行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **Reset the app** 和 **Uninstall** 無法復原：它們會刪除其設定、Library 的清單、您的 AI 金鑰、其錯誤記錄，以及您若開啟了搜尋歷史記錄。除非您勾選下方的方框，否則**您儲存的檔案會保留**（包括您保留在 Library 中的圖片），Backup 的副本（`Backups`，以及您選擇的位置）也會保留：如果您希望它們消失，請自行刪除。

**從應用程式：** Settings → **Danger zone**（深紅色，摺疊狀態直到您開啟它）。按下一個按鈕 3 次，然後應用程式
會再次詢問並顯示精確地說明哪些會被移除、哪些會保留；除非您說 Yes，否則不會發生任何事。

- **Reset the app** 會清空其 `Settings` 資料夾並重新開啟它。它也會移除右鍵選單項目並關閉隨 Windows 啟動。
- **Uninstall** 會移除其 `Settings` 和 `bin`、其捷徑、右鍵選單項目以及隨 Windows 啟動（Linux：登入時），然後告訴您
  .exe 的位置（只有當它位於應用程式資料夾內時才會被刪除；否則請自行刪除）。
  **您儲存的副本會保留**，除非您勾選 **Also delete my saved files (N files, X MB)**（預設未勾選）。您自行選擇的資料夾
  永遠會保留。只有當應用程式資料夾內沒有剩餘內容時，該資料夾才會被移除。

**手動操作：**

**Windows：** 關閉它（包括從系統匣），然後刪除您放置 `aGoldenFinder.exe` 的任何位置，接著刪除 `C:\Users\<you>\aGolden\aGoldenFinder`
（其 `Files` 資料夾包含您儲存的內容，`Backups` 包含 Backup 的副本：如果您希望保留它們，請保留）。如果您開啟了 *Start with Windows* 或右鍵選單項目，請先關閉它們。

**Linux：** 關閉它（包括從系統匣），然後刪除 `aGoldenFinder.AppImage`，接著刪除 `~/aGolden/aGoldenFinder`。如果您開啟了 *Start when I sign in*，
請先關閉它（或刪除 `~/.config/autostart` 中的檔案）。

## 備註

- Windows 10 / 11 (64-bit) 和 Linux (64-bit)。目前尚無 Android 版本。
- 搜尋引擎各有其使用條款；本應用程式會開啟它們的標準網頁，與您自行開啟的方式相同。這些網頁可能會變更，導致其中一個搜尋引擎暫時無法使用，直到應用程式更新為止；屆時應用程式會顯示相關訊息。
- 這是一個業餘專案，按原樣提供，不附帶任何保證。
- 發現錯誤？[開啟一個 issue](../../issues/new/choose)（請勿在 issue 中包含個人資訊）。遇到安全性問題？請參閱 [SECURITY.md](.github/SECURITY.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 更新內容

請參閱 [CHANGELOG.md](CHANGELOG.md)。每個版本也會列出自上一個版本以來變更的檔案，並附上逐行比較的連結。

## 授權

[MIT](LICENSE).

## 關於

使用您選擇的反向圖片搜尋引擎，在網路上尋找最大、最清晰的圖片副本。支援 Windows 和 Linux。無需帳號，無追蹤。
