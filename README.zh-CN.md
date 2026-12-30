<!-- source-sha256: 4cd035b524799c4bc7bc8850a3f9ac08f5374ed52092bd68cc030ec2794b3a93 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenFinder" width="100%"></p>

# aGoldenFinder

给它一张图片（转发、截图、裁剪或编辑后的副本），它就能在网络上找到最大、最清晰的版本。适用于 Windows 和 Linux。

免费且开源。下载文件由 GitHub 基于本仓库中的代码构建，您可以自行验证（参见 [自行验证](#checking-it-yourself)）。

## 语言

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 和 繁體中文。除 English 外，其余语言均由本地 AI 模型翻译并经过人工校对：部分行可能仍保留英文或读起来略显生硬。欢迎提出更正（请提交 issue）。

应用启动时会使用设备语言（如果支持），否则使用英语。**设置 → 语言**可随时更改：这是一个可折叠的菜单，带有搜索框，每种语言都用其自身名称显示。所有文本都包含在应用内部（`web/lang/`）：没有在线翻译，也没有下载内容。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人类大脑，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人类大脑，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人类大脑，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人类大脑，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="查找"></a><br><b>查找</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="设置 （全部关闭）"></a><br><b>设置 （全部关闭）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="历史记录 （初始为关闭状态）"></a><br><b>历史记录 （初始为关闭状态）</b></td><td></td></tr>
</table>

<sub>这些截图是该应用基于此代码生成的自身界面（其名称旁边的小 *Web* 标签表示它们是在预览模式下截取的）。故意没有搜索结果截图：因为那会显示其他人的图片。</sub>

## 首次启动

首次打开时（以及更新后一次），简短的**开始设置**会引导您完成所有设置：这是一条可跳转的步骤路径，每一步的设置都以大卡片形式展示，显示您所做的更改以及**撤销**，返回和下一步始终可见；中途关闭后，再次打开时会从相同的步骤继续。除非您主动更改，否则不会有任何变化；**保留所有设置并开始**将保持所有设置不变，而设置 → 开始设置 → **再次运行开始设置**会再次显示它。**从另一个 aGolden 应用导入设置**（默认关闭，仅当此计算机上的另一个 aGolden 应用已保存其选择时显示）会复制该应用的主题、语言、aGoldenHub 栏和窗口开关。**退出前询问**（设置，默认关闭）会让 X 和退出操作先进行询问。

要进行搜索，需要开启两项：**设置 → AI/互联网 → 互联网**（初始为关闭）以及**设置 → 搜索位置**中的至少一个引擎（初始无）。

## 功能

- **给它一张图片：** 可以是转发、截图、裁剪或编辑过的副本（选择文件、粘贴、拖放，或粘贴链接）。它会在网上寻找**最大、最清晰的副本**，并按匹配度列出结果，最大的排在最前，同时显示每个副本比你的图片多出的像素数。**多张图片或整个文件夹**会进入队列，依次进行搜索。点击你的图片预览，或某个副本的预览，可以放大查看。
- **查找屏幕：** 在宽窗口中，搜索引擎和*如何搜索*开关位于左侧，中间是带有工作原理说明的拖放区域，右侧是你最近的搜索记录（仅在开启历史记录时显示）。
- **对比：** 将你的图片与找到的副本叠加显示，通过拖动手柄进行分割；鼠标滚轮同时缩放两者。在最佳副本上点击**对比，全屏窗口**，或在每个副本下方点击**对比**。
- **来源：** 开启*查看包含该图片的页面*后，最佳副本会显示**最早帖子**（提供日期的最早页面）和**可能的作者**（该页面提供的名称）。这些信息来自页面本身：找到的最早页面并不总是第一个帖子。
- **优先选择无水印或无边框的副本（可选，默认关闭）：** 副本之间会相互比较；与其他副本在所有位置都匹配的副本会被标记为**干净**并优先选择，带有标志、添加文字或边框的副本会被标记为**有标记？**（永远不会被隐藏）。这需要至少三个副本，且可能会出错。
- **图库：** **保存在图库中**会将副本保存到你的文件夹，并在图库选项卡中列出其来源，仅限此设备（最多 400 张图片）。图库内的文件夹（标签：文件仍保留在保存位置）、搜索框和排序功能；每张图片上都有：重命名、打开源页面、**查找更大的**、移动到文件夹、移除（文件保留）。*搜索结束时将最佳副本保存在图库中*（设置 → 正在保存）是可选的（默认关闭）。
- **剪贴板和右键菜单（可选，均默认关闭）：** **当我复制图片时提供搜索**：当你将应用置于前台且剪贴板中包含图片时，会显示一行提示进行查找（仅在此时读取剪贴板，且在你按下之前不会进行搜索）。**在 Windows 右键菜单中“用 aGoldenFinder 查找最大图片”**（Windows）会在图片文件的菜单中添加一行，位于说明其功能的弹出窗口之后。通过这种方式传递或拖放到应用文件上的图片会被查找。
- **✨ AI 猜测（可选，默认关闭；设置 → AI/互联网 默认为关闭）：** 你选择的 AI 会查看你图片的小副本，说明它是什么以及来源，并将其描述在 Bing 图片中搜索：这通常能找到原始图片。由谁回答由你选择：**Claude**（你自己的密钥，`api.anthropic.com`）、**OpenRouter**（你自己的密钥，`openrouter.ai`；免费模型由可能保留你发送内容的提供商运行，卡片上会有说明）、**其他服务**（你输入的任何 OpenAI 兼容地址和密钥）或**本机（Ollama）**（`127.0.0.1:11434`：没有任何数据离开你的电脑）。可以勾选多个：每个 ✨ 随后会询问由哪一个回答。每个卡片都会说明数据去向和发送内容。
- **你选择的搜索引擎：** Yandex、Google Lens、Bing、TinEye、SauceNAO、IQDB、Baidu 和 Sogou（Baidu 和 Sogou 有自己的索引：其他引擎从未列出的壁纸网站和转发）。**默认均未开启**：在*设置 → 搜索位置*中选择。
- **搜索期间，引擎结果旁边的“也尝试 + <引擎>”** 会为仅该次搜索运行一个你未开启的引擎。
- **找到的副本上方的过滤器：** *显示*（全部、相同图片、更宽（未裁剪）、编辑过的副本）、*大小*（任意、比你的大、2 倍或更多、4 倍或更多）、*类型*（JPG、PNG、WEBP… 来自找到的内容）和*排序*（最大优先、最接近匹配、按网站）。过滤器仅隐藏内容：标题显示显示的数量，**清除过滤器**会恢复所有显示。过滤器在应用关闭前保持有效；排序在此设备上会被记住。
- **隐藏网站：** 在每个副本下方，**隐藏 <网站>** 会隐藏来自该网站的所有副本，包括现在和以后的搜索（列表保存在此设备的应用设置中）。*设置 → 隐藏网站* 列出它们；点击其中一个可再次显示。
- **深度搜索：** **从这一个重新搜索**（在最大副本上）和**从这一个搜索**（在每个副本下方）会使用你开启的引擎查找该副本，而不是你的图片。*设置 → 深度搜索 → 也搜索镜像副本* 和 *也搜索其中间部分*（均默认关闭）会要求每个引擎再次使用翻转后的图片，以及其中间 70% 进行搜索：每个引擎各多一次搜索，因此耗时更长，机器人检查来得更早。
- **如何搜索（可选，默认关闭）：** 查看包含该图片的页面、包括裁剪和编辑过的匹配项、也显示较小的副本、图片拖放后立即开始搜索；*搜索范围*：快速、正常或深度。
- **然后：** **保存**副本（在 Windows 上保存到 `C:\Users\<you>\aGolden\aGoldenFinder\Files`，在 Linux 上保存到 `~/aGolden/aGoldenFinder/Files`）、保存在图库中、复制、复制链接或打开其来源页面。*搜索结束时单独保存最佳副本* 是可选的（默认关闭）。
- **诚实的回答：** 如果引擎拒绝搜索、要求机器人检查或无法连接，应用会说明情况（例如 *“TinEye 拒绝了搜索（错误 405）”*），而不会说“未找到”。
- **历史记录（可选，默认关闭）：** *保持搜索历史记录*：你查找过的最近 25 张图片，附带找到的最大副本，仅限此设备。关闭：搜索后不保留任何内容。关闭时会询问是否删除已保留的内容。
- **更新：** *检查更新*（顶部的按钮）会打开一个显示每个步骤的屏幕；当前正在发生的事情保持在顶部。被中断、不是程序或磁盘已满无法容纳的更新下载会被拒绝并说明原因。*应用启动时检查更新* 和 *当我按下检查更新时立即安装*（设置 → 更新）是可选的（默认关闭）。
- **你的外观：** 浅色、深色和 AMOLED 主题、文字大小、动效、托盘选项和*随 Windows 启动*（Linux：*当我登录时启动*），均默认关闭。在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，需要扩展）。选项卡（查找、图库、历史记录）位于顶部行，紧邻名称，设置在右侧。文字大小是窗口的实际缩放：在 150% 或 200% 时，顶部行保持为一行（应用自身的内容先缩短，然后检查更新和设置变为图标），弹出窗口和消息保持在窗口内。
- **触摸屏：** 向左或向右滑动以切换选项卡。

**所有功能初始均为关闭状态。** 首次打开应用时，所有搜索引擎和设置中的每个开关都处于关闭状态，**Internet**（设置 → AI/Internet）为关闭，**Who answers ✨** 设为 **Off**，且在你开启 Internet 并开始搜索，或按 *Check for updates* 之前，应用不会联网。主题将跟随设备的浅色 / 深色设置，直到你手动选择。

## 设置

- **在宽窗口中**，**设置** 是一个面板：每个分组都是一张卡片，排成 2 或 3 列，**AI/Internet** 排在最前，顶部有一个搜索框（也能找到近似匹配项），底部横跨 **Updates** 和 **Danger zone**。 **应用所在位置** 显示 .exe (AppImage)，并提供 **Show** 和 **Move…** 按钮（若以 Windows 启动，快捷方式会随之移动）。
- **AI/Internet：** 默认开启 **Internet**。 关闭时，除更新检查（有独立开关）外，应用内任何功能均不联网：无搜索、无链接、无 WebDAV 备份、无 AI（本机 Ollama 除外）。关闭时会先列出将停止的功能。 **Who answers ✨** 默认为 **Off**（任何地方都没有 ✨ 按钮，任何内容都不会发送给 AI）。
- **Backup (optional, off)：** **设置** 旁边的保存图标。 应用设置的一份副本（您的密钥仅存在于用密码锁定的副本中）会发送到您选择的位置：**a folder**（OneDrive、Google Drive 或 Dropbox 文件夹也可用）、**a USB key**（插入时自动复制）或 **WebDAV / Nextcloud**（仅在 Internet 开启时可用），每次更改、每天一次或仅当您手动触发时执行。 **Lock with a password** 会对副本进行加密（AES-256-GCM，密钥由您的密码通过 scrypt 生成）； **Compare** 显示副本将带来的更改， **Bring back** 用于恢复（仅写入应用自身的设置名称）。副本保存在 `C:\Users\<you>\aGolden\aGoldenFinder\Backups`（Linux 为 `~/aGolden/aGoldenFinder/Backups`）以及您选择的位置。
- **Logs：** 应用仅在本机保留一份简短的错误列表（`Settings\logs\errors.txt`，最大 512 KB，保留一个较早的文件；Reset 会清空它）。 不会发送任何数据。 **Export my logs** 会先移除个人详细信息（您的用户名、此计算机的名称、您的主文件夹、电子邮件和互联网地址、密钥），保存一份副本并在保存前显示。

## 下载并运行

### Windows 10 / 11 (64位)
1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest)下载 **`aGoldenFinder.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（每年都需要付费），因此 Windows 可能会提示 *"Windows 已保护你的电脑"*：点击 **更多信息 → 仍要运行**。若要确认该文件确实由本代码构建，请参阅[自行检查](#checking-it-yourself)。

### Linux (64-bit)
1. 从[最新发行版](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest)下载 **`aGoldenFinder.AppImage`**。
2. 使其可执行：右键 → 属性 → *允许作为程序执行*，或运行 `chmod +x aGoldenFinder.AppImage`。
3. 打开它。无需安装，无需管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 才能运行 AppImage（Ubuntu 24.04 或更高版本：`sudo apt install libfuse2t64`）。

目前还没有 Android 版本。或者等 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 上架后从那里安装。

.exe 和 AppImage 可以从您放置它们的任何文件夹中运行，并且您可以随时移动它们：应用保存的内容位于其自己的文件夹中（参见[它在哪里保存内容](#where-it-keeps-things)），而不是保存在旁边。

## 数据存放位置

- **Windows:** 应用保存的所有内容都位于您 Windows 账户下的一个文件夹中：`C:\Users\<you>\aGolden\aGoldenFinder`：
  `Settings`（其设置、包含每张图片小预览的 Library 列表、如果您添加了任何 AI 密钥则加密存储、包含其自身错误的 `logs`；仅当您开启时才保存您的搜索历史）、`Files`（您保存或保留在 Library 中的副本，除非您选择了其他文件夹）、`Backups`（仅当您使用 Backup 时）以及，如果应用需要辅助程序，`bin`（每次启动前都会根据其
  SHA-256 进行校验；不会从临时文件夹运行任何内容）。只有您的账户可以打开它，因此共享 PC 上的每个账户都有自己独立的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenFinder`。
- **.exe（或 AppImage）可以放在任何文件夹中**，并且您可以随时移动它：没有任何内容依赖于它的位置。它永远不会自行移动。
- **来自早期版本：** 其设置会一次性从 `%APPDATA%\aGoldenFinder`（Linux `~/.config/aGoldenFinder`）迁移到这里；
  只有在副本经过校验后，旧文件夹才会被删除。早期版本使用且仍包含文件的文件夹将继续使用（没有任何内容会自行移动）。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和 Backup 密码）以加密方式保存：** 在 Windows 上使用 Windows 自身针对您账户的保护机制（DPAPI），在 Linux 上使用系统密钥环（如果没有密钥环：仅在应用运行期间保存，因此下次您需要重新输入）。

**Settings → Change…** 选择另一个文件夹；**Use the default** 恢复默认。当您更改时，应用会询问是否移动已保存的内容：不会从您选择的文件夹移动任何内容（仅从其自身的 Files 文件夹移动）；该文件夹中的其他内容保持不变，如果其中没有属于应用自身的内容，则不会询问。Settings → **This app's folder** → **Open** 显示应用自身的文件夹，而 **Where the app is** → **Show** 显示 .exe（AppImage）本身；**Move…** 将其复制到您选择的文件夹并从此处重新启动（Start with Windows 以及指向它的快捷方式会随之移动；新文件运行后，旧文件将被删除；其设置和文件保持原位）。

## 它在你的电脑上会动什么

### Windows
| | |
|---|---|
| **读取** | 您提供的图片（也包括通过右键菜单项传递或拖放到应用文件上的图片）。仅在您按下“粘贴”时，或在开启*复制图片时提供搜索*并将应用置于前台时，才会读取剪贴板。在初始设置中，会读取此计算机上其他 aGolden 应用的 `Settings\look.json`（主题、语言、aGoldenHub 栏、窗口开关），仅用于提供**从另一个 aGolden 应用导入设置**。不会读取您的其他任何内容。 |
| **来自 aGoldenHub 的备注** | 在应用运行期间，它大约每秒两次检查其自身 `Settings` 文件夹中的两个小型备注文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用前留下，或由本应用的第二个副本在您选择其**强制关闭**时留下（此时已打开的副本将以正常方式退出）；以及 `raise.txt`，由 aGoldenHub 在应用已打开时您点击该应用留下（应用会置于前台）。应用会删除该备注且不从中读取任何内容；启动时也会删除遗留的备注。没有任何内容会上传到网络。 |
| **写入** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings`（设置、Library 列表、加密的 AI 密钥、`logs\errors.txt`，以及包含本应用主题、语言、aGoldenHub 栏和窗口开关的 `look.json`，以便其他 aGolden 应用的初始设置可以提供这些选项；仅当您开启历史记录时才包含您的历史记录），您保存或保留在 `C:\Users\<you>\aGolden\aGoldenFinder\Files`（或您选择的文件夹）中的副本，以及 Backup 在 `Backups` 和您选择的位置中的副本（仅当您开启 Backup 时）。在您选择的更新安装期间：新的 `.exe` 位于旧文件旁边，并就地替换。 |
| **对 Windows 的更改** | 仅当您开启*随 Windows 启动*时：在您的用户启动列表中创建一个条目（任务管理器 → 启动应用），关闭时移除。仅当您开启右键菜单项时：在您自己的用户注册表部分创建一个键（`HKCU\Software\Classes\SystemFileAssociations\image\shell\aGoldenFinder`），使用 Windows 自带的 `reg.exe` 写入，并在您关闭、重置或卸载时移除；如果您移动 .exe，该条目会随之移动。 |
| **管理员权限** | 从不请求。 |

### Linux
| | |
|---|---|
| **读取** | 您提供的图片（以及拖放到应用程序文件上的图片）。仅在按下粘贴时，或在启用*复制图片时提供搜索*并将应用程序置于前台时读取剪贴板。在初始设置中，读取此计算机上其他 aGolden 应用的 `Settings/look.json`，仅用于提供**从另一个 aGolden 应用导入设置**。不读取您的其他任何内容。 |
| **写入** | `~/aGolden/aGoldenFinder/Settings`（设置、库列表、系统密钥环中的 AI 密钥、`logs/errors.txt`、`look.json`；仅当您启用时写入历史记录）、您保存或保留在 `~/aGolden/aGoldenFinder/Files`（或您选择的文件夹）中的副本，以及备份的副本（位于 `Backups` 和您选择的位置，仅当您启用备份时）。在您选择的更新安装期间：新的 `.AppImage` 会下载到正在运行的文件旁边并覆盖重命名。 |
| **对系统的更改** | 仅当您启用*登录时启动*时：在 `~/.config/autostart` 中创建一个文件，关闭时删除。 |
| **管理员权限** | 从不请求。 |

## 应用通过互联网发送的内容

**默认情况下：** 无。应用启动时不会从互联网加载任何内容（拼写检查已关闭）。它仅在你点击 *检查更新* 时检查更新，或者如果你开启了 *应用启动时检查更新*，则每次启动时都会检查。它绝不会自动安装：你需要点击 更新，除非你开启了 *点击检查更新后立即安装*（在这种情况下，你发起的检查会安装其发现的内容）。

**设置 → AI/互联网 → 互联网 默认关闭。** 在关闭状态下，除了更新检查（它们有独立的开关）外，应用中的任何功能都不会联网：搜索、你粘贴的链接、WebDAV 备份以及除 *本机 (Ollama)* 之外的所有 AI 功能都会被拒绝，并显示说明原因的提示。先关闭该选项会列出哪些功能将停止工作。

**绝不涉及你自己的电脑或家庭网络：** 在应用获取图片或页面之前，其名称指向的每个地址都会经过检查，每次重定向后也会再次检查，指向本机或家庭网络的地址会被拒绝。

其他所有内容仅在 互联网 开启且你使用该功能时发生：

- **搜索**（仅当您发起搜索时，使用您已启用的引擎）：**您的图片**（如果来自链接，则是该链接）会被发送到这些引擎：`yandex.com`、`lens.google.com`、`www.bing.com`、`tineye.com`（其结果地址为 `tineye.com/api/v1/result_json/`）、`saucenao.com`、`iqdb.org`、`graph.baidu.com`、`pic.sogou.com`。如果启用 *Search from this*，则发送的是该副本而非您的图片；如果启用 *深度搜索*，还会发送翻转后的副本以及您图片的中间部分。每个引擎都在应用内的独立隐藏窗口中打开，并像在浏览器中一样运行，拥有各自的脚本和 Cookie；**Cookie 仅保存在内存中，应用关闭后即被遗忘**。引擎会看到您的 IP 地址，这与任何搜索一样。
- **比较：** 结果中的图片会被下载并与您的图片进行比较；如果启用 *查看包含该图片的页面*，它们指向的页面也会被打开。对于某些知名网站（Twitter/X、Reddit、Imgur、Pinterest、Discord 的图片链接、Wikimedia、Tumblr、Google/Blogger、Flickr、YouTube 缩略图、ArtStation、9GAG）上的图片，还会尝试该网站的原始尺寸地址。
- **机器人验证：** 如果引擎要求您证明不是机器人，应用会提示您，您可以打开其窗口自行回答。
- **保存 / 复制 / 存入库：** 从来源下载您选择的副本。点击副本的预览也会从该来源加载全尺寸图片。在库中 **查找更大的** 是一项新搜索，使用您已启用的引擎。
- **✨ AI 猜测**（仅当您选择了 AI 并开启猜测功能时）：您图片的小副本会发送给您选择的 AI，使用您自己的密钥：**Claude** `api.anthropic.com`、**OpenRouter** `openrouter.ai`、**其他服务** 您输入的地址；如果使用 **本机（Ollama）**（`127.0.0.1:11434`），它永远不会离开您的电脑。它回答的词语随后会在 Bing 图片（`www.bing.com`）上进行搜索，即使 Bing 不是您的引擎之一。
- **备份到 WebDAV / Nextcloud**（仅当您添加该位置且互联网连接正常时）：设置副本会发送到您输入的地址，使用您提供的用户名和应用密码。
- **更新检查：** `github.com`：指向此仓库“最新发行版”地址的地方（即最新版本），以及当您按下 **更新** 时文件的直接下载链接。GitHub 不会将这两者计入其每小时限制；如果它显示“太多”，应用会告诉您重试的时间。
- **打开页面：** 在您的浏览器中打开，仅当您点击时。

- **aGoldenHub 卡片和栏**（设置 → aGoldenHub）：该卡片展示其他公开的 aGolden 应用之一，并包含指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（初始为关闭状态）会添加一个用于浏览这些应用的栏。两者均为
  普通链接：在您点击之前，不会加载或发送任何内容。

以上是代码中地址的完整列表。没有账户、没有广告、没有分析功能，也没有日志服务器。

## 弹窗与命令窗口

每个问题和消息都是应用自身的弹窗，拥有独立的外观。命令窗口仅在两种情况下显示，并且应用内的弹窗会先说明这一点及其作用：当更新正在安装时（**Update to v…**、**Force update**，或 **Install right away when I press Check for updates**：Windows 自带的命令提示符会等待应用关闭，将新版本替换旧的 .exe，重新打开应用并自行关闭），以及在危险区域执行 **Reset the app** / **Uninstall** 时（应用关闭后完成操作）。

**无窗口（Windows）：** Windows 自带的 `reg.exe`，仅在应用启动时运行一次，用于读取右键菜单项是否存在（如果您移动了 .exe，则将其指向新位置），以及当您开启或关闭该菜单项时运行。除此之外不会运行任何其他内容。

**强制关闭**（当已有一个实例在运行时，您打开第二个副本时提供）：如果正在运行的副本以管理员身份运行且 Windows 拒绝关闭它，弹窗会说明这一点并先询问。只有在点击 **Yes** 后，应用才会启动一次 Windows PowerShell（无窗口），向 Windows 请求管理员权限（Windows 会显示其自身的询问）并关闭该副本；除此之外不会运行任何其他内容。点击 **No** 则保持现状。

**Quit …?** 询问（在 **Ask before quitting** 开启时显示）包含一个 **Don't ask again** 复选框：勾选它并点击 **Quit** 会关闭 **Ask before quitting**，而 设置 会将其重新开启。其他弹窗没有此类复选框；危险区域以及任何移动或删除文件的操作每次都会询问。

## 自行验证

- **代码：** 应用运行的所有内容都在此仓库中（`desktop/` 和 `web/`）。
- **由 GitHub 构建：** 每个版本均由 GitHub Actions 从此代码（[`.github/workflows/build.yml`](.github/workflows/build.yml)）在 GitHub 自己的机器上（Windows 和 Linux）构建；没有任何内容是通过手动上传的。每个版本都会注明提交并链接到确切的构建。
- **签名证明：** GitHub 会对生成每个文件的构建进行签名记录。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256，并链接其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **无日志服务器：** 该应用没有用于发送日志或报告的地址。其自身的错误列表保留在此计算机上（设置 → Logs）。
- **自行构建：** fork 该仓库并运行 *Build apps* 工作流，或在您的 PC 上运行（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置、Library 的列表、您的 AI 密钥、其错误日志以及您如果开启了的搜索历史。**您保存的文件会保留**（包括您保留在 Library 中的图片），除非您勾选下方的复选框，Backup 的副本（`Backups`，以及您选择的位置）也会保留：如果您希望它们消失，请自行删除。

**从应用内：** 设置 → **危险区域**（深红色，默认折叠，需展开）。按 3 次按钮，然后应用
会再次询问并准确显示哪些内容会被删除、哪些会保留；除非您点击“是”，否则不会发生任何操作。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。它还会移除右键菜单项并关闭随 Windows 启动。
- **卸载** 会移除其 `Settings` 和 `bin`、其快捷方式、右键菜单项以及随 Windows 启动（Linux：登录时启动），然后告诉您
  .exe 的位置（仅当它位于应用文件夹内时才会被删除；否则请自行删除）。
  **您保存的副本会保留**，除非您勾选 **同时删除我保存的文件（N 个文件，X MB）**（初始未勾选）。您自行选择的文件夹
  始终会保留。仅当应用文件夹内没有其他内容时，该文件夹才会被删除。

**手动操作：**

**Windows：** 关闭它（包括从托盘关闭），删除您放置的 `aGoldenFinder.exe`，然后删除 `C:\Users\<you>\aGolden\aGoldenFinder`
（其 `Files` 文件夹包含您保存的内容，`Backups` 包含 Backup 的副本：如果您希望保留它们，请保留）。如果您开启了 *随 Windows 启动* 或右键菜单项，请先关闭它们。

**Linux：** 关闭它（包括从托盘关闭），删除 `aGoldenFinder.AppImage`，然后删除 `~/aGolden/aGoldenFinder`。如果您开启了 *登录时启动*，
请先关闭它（或删除 `~/.config/autostart` 中的相应文件）。

## 备注

- Windows 10 / 11（64 位）和 Linux（64 位）。暂无 Android 版本。
- 搜索引擎有各自的使用条款；该应用会打开它们的常规网页，方式与您手动访问相同。这些网页可能会发生变化，这可能导致某个搜索引擎暂时无法使用，直到应用更新为止；届时应用会给出相应提示。
- 这是一个业余项目，按原样提供，不提供任何保修。
- 发现 bug？[提交 issue](../../issues/new/choose)（请勿在其中包含个人详细信息）。存在安全问题？请参阅 [SECURITY.md](.github/SECURITY.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 更新内容

参见 [CHANGELOG.md](CHANGELOG.md)。每个版本还会列出自上一版本以来更改的文件，并提供逐行比较的链接。

## 许可证

[MIT](LICENSE).

## 关于

使用您选择的反向图片搜索引擎，在网络上查找最大、最清晰的图片副本。支持 Windows 和 Linux。无需账号，无追踪。
