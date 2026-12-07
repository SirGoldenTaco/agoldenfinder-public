<!-- source-sha256: 127d244c63aa2c83c6b7088f6a79265fa988350d1cf404c0ff3b1e8188f1e834 -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

# aGoldenFinder

给它一张图片（转发图、截图、裁剪图、编辑过的副本），它会在网上找到最大、最清晰的副本。适用于 Windows 和 Linux。

免费且开源。下载内容由 GitHub 基于此仓库中的代码构建，您可以自行验证（请参阅[自行验证](#checking-it-yourself)）。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。除了英语之外，所有语言都是使用本地 AI 模型翻译的，然后
进行了检查：少数几行可能仍然是英文，或者读起来可能有些生硬。欢迎提交更正（打开 issue）。

如果您的设备有，应用将以您的设备语言打开，否则将以英语打开。**设置 → 语言** 随时更改它：一个可以折叠的菜单，带有一个搜索框，每种语言都以其自身名称书写。所有文本都在应用本身中 (`web/lang/`)：没有任何内容在线翻译，也没有任何内容下载。

## 特别感谢

- **Leyley** ([@blankedblaze-a11y](https://github.com/blankedblaze-a11y)): 人工智能，测试和想法
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智能，测试和想法
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智能，测试和想法
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智能，测试和想法

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-find-dark.png"><img src="docs/screenshots/finder-find-dark.png" width="420" alt="Find"></a><br><b>查找</b></td><td align="center" valign="top"><a href="docs/screenshots/finder-settings-dark.png"><img src="docs/screenshots/finder-settings-dark.png" width="420" alt="Settings (everything off)"></a><br><b>设置（全部关闭）</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/finder-history-light.png"><img src="docs/screenshots/finder-history-light.png" width="420" alt="History (off at first)"></a><br><b>历史记录（初始关闭）</b></td><td></td></tr>
</table>

<sub>这些截图是使用此代码制作的应用自身界面（名称旁边的 *Web* 标签表示它们是在预览模式下拍摄的）。 故意没有展示搜索结果的截图：那样会显示其他人的图片。</sub>

## 首次启动

首次打开 (以及更新后的一次)，一个简短的 **开始设置** 将逐屏浏览每个设置。除非您更改它，否则没有任何更改；**跳过开始设置** 会保持所有内容不变，而“设置”→“开始设置”→**再次运行开始设置** 将再次显示它。**退出前询问** (设置，关闭) 会先询问关闭和退出按钮。

## 它能做什么

- **提供一张图片：** 一张转发图、截图、裁剪图或编辑过的副本（选择文件、粘贴、拖放或粘贴链接）。它会寻找网络上**最大、最清晰**的副本，并按像素大小降序排列匹配结果，并显示与您图片相比，每个结果有多大的像素优势。
- **您选择的搜索引擎：** Yandex、Google Lens、Bing、TinEye、SauceNAO、IQDB、Baidu 和 Sogou（Baidu 和 Sogou 有自己的索引：壁纸网站和其它搜索引擎未列出的转发图）。**默认情况下未启用任何搜索引擎**：在 *设置 → 搜索位置* 中选择。
- **搜索期间，在引擎结果旁边使用 + <引擎>** 会针对本次搜索运行您未启用的一个搜索引擎。
- **在找到的副本上方有过滤器：** *显示*（全部、相同图片、更宽（未裁剪）、编辑过的副本）、*尺寸*（任意、大于您的图片、2 倍或更多、4 倍或更多）、*类型*（JPG、PNG、WEBP… 从找到的内容中）和 *排序*（最大尺寸优先、最匹配、按网站）。过滤器仅隐藏结果：标题会显示显示的数量，**清除过滤器** 会恢复所有结果。过滤器在应用程序关闭之前有效；排序设置会保存在此设备上。
- **隐藏一个网站：** 在每个副本下方，**隐藏 <网站>** 会隐藏来自该网站的所有副本，现在和以后的搜索结果（列表保存在应用程序的设置中，仅限此设备）。*设置 → 隐藏的网站* 列出了它们；单击一个以再次显示它。
- **更深入地搜索：** **从此图片重新搜索**（在最大尺寸的副本上）和 **从此图片搜索**（在每个副本下方）会使用您启用的搜索引擎查找该副本，而不是您的图片。*设置 → 更深入地搜索 → 搜索镜像副本* 和 *搜索中间部分*（两者默认关闭）会使用翻转后的图片和中间 70% 的图片再次向每个搜索引擎发送请求：每个搜索引擎会多进行一次搜索，因此耗时更长，并且更容易触发机器人检测。
- **如何查找（可选，默认关闭）：** 查找显示该图片的页面内部，包括裁剪和编辑过的匹配项，显示较小的副本，并在拖放图片后立即开始搜索；*查找范围*：快速、正常或深入。
- **然后：** **保存** 副本（在 Windows 上保存到 `C:\Users\<you>\aGolden\aGoldenFinder\Files`，在 Linux 上保存到 `~/aGolden/aGoldenFinder/Files`），复制它，复制其链接或打开来源页面。*搜索结束时单独保存最佳副本* 是可选的（默认关闭）。
- **诚实的回应：** 如果某个搜索引擎拒绝搜索、要求机器人验证或无法访问，应用程序会告知您（例如 *"TinEye 拒绝搜索（错误 405）"*），绝不会显示“未找到任何内容”。
- **历史记录（可选，默认关闭）：** *保存我的搜索历史记录*：您查找的最后 25 张图片，以及找到的最大尺寸的副本，仅保存在此设备上。关闭：搜索后不会保存任何内容。关闭它会询问是否删除已保存的内容。
- **更新：** *检查更新*（顶部按钮）。*应用程序打开时检查更新* 和 *按下检查更新时立即安装*（设置 → 更新）是可选的（默认关闭）。
- **您的外观：** 浅色、深色和 AMOLED 主题、文本大小、托盘选项和 *开机启动*（Linux：*登录时启动*），全部默认关闭。在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，需要一个扩展）。

**一切从开始。** 每次您首次打开它时，每个搜索引擎和设置中的每个开关都是关闭的，并且应用程序在您开始搜索或按下 *检查更新* 之前不会联网。主题会跟随您设备的浅色/深色设置，直到您选择一个主题为止。

## 下载并运行

### Windows 10 / 11 (64 位)
1. 从 [最新发布](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) 下载 **`aGoldenFinder.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（每年都需要为此付费），因此 Windows 可能会显示 *"Windows 保护了您的电脑"*：点击 **更多信息 → 仍然运行**。为了确保该文件确实是由此代码构建的，请参阅 [自行检查](#checking-it-yourself)。

### Linux (64-bit)
1. 从 [最新版本](https://github.com/SirGoldenTaco/agoldenfinder-public/releases/latest) 下载 **`aGoldenFinder.AppImage`**。
2. 使其可执行：右键单击 → 属性 → *允许将文件作为程序执行*，或 `chmod +x aGoldenFinder.AppImage`。
3. 打开它。无需安装，无需管理员权限。如果无法打开，请从终端启动以查看原因；某些系统需要 FUSE 2 才能运行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

目前还没有 Android 版本。或者，一旦 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 上列出，就从那里安装。

.exe 和 AppImage 可以从你放置它们的任何文件夹运行，并且你可以随时移动它们：应用程序保存的内容在其自身的文件夹中（请参阅 [它保存的位置](#where-it-keeps-things)），绝不在其旁边。

## 数据存储位置

- **Windows:** 应用的所有数据都保存在你自己的 Windows 账户下的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenFinder`：
  `Settings`（它的设置；只有在你开启的情况下才会保存你的搜索历史记录），`Files`（你保存的副本，除非你选择了另一个文件夹），以及，如果应用需要一个辅助程序，`bin`（每次启动前都会检查其 SHA-256；没有任何程序从临时文件夹运行）。只有你的账户可以打开它，因此共享电脑上的每个账户都有自己的独立存储。
- **Linux:** 同样，在 `~/aGolden/aGoldenFinder`。
- **.exe (或 AppImage) 可以放在任何文件夹中**，你可以随时移动它：没有任何东西依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移:** 它的设置将从 `%APPDATA%\aGoldenFinder` (Linux `~/.config/aGoldenFinder`) 迁移到这里；
  只有在复制检查通过后才会删除旧文件夹。如果早期版本使用的文件文件夹仍然包含文件，则会继续使用（没有任何东西自行移动）。

**设置 → 更改…** 选择另一个文件夹；**使用默认值** 返回默认设置。当你更改它时，应用会询问是否要移动已保存的内容：不会从你选择的文件夹移动任何内容（仅从它自己的 Files 文件夹移动）；该文件夹中的任何其他内容都保持不变，如果它没有自己的内容，则不会询问。设置 → **此应用的文件夹** → **打开** 显示应用本身的位置。

## 它在您的电脑上涉及的内容

### Windows
| | |
|---|---|
| **读取** | 你提供的图片。仅此而已，不会读取你的任何其他内容。 |
| **来自 aGoldenHub 的说明** | 在应用程序运行时，它大约每两秒钟会检查其自身 `Settings` 文件夹中的两个小注释文件：`quit.txt`，由 [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 在更新、卸载或关闭应用程序之前留下，或者当你选择其 **强制关闭** 时，第二个副本会留下该文件（打开的副本然后正常退出），以及 `raise.txt`，由 aGoldenHub 在应用程序已经打开时点击它时留下（它会显示在最前面）。应用程序会删除注释并不读取任何内容；它也会在启动时删除残留的注释文件。没有任何内容会上传到网络。 |
| **写入** | `C:\Users\<you>\aGolden\aGoldenFinder\Settings`（设置；只有在你开启时才会保存你的历史记录）以及你保存到 `C:\Users\<you>\aGolden\aGoldenFinder\Files`（或你选择的文件夹）的副本。在您选择的更新安装时：新的 `.exe` 文件会放在旧文件旁边，然后替换它。 |
| **对 Windows 的更改** | 仅当你开启 *开机启动* 时：在你的用户启动列表中添加一项（任务管理器 → 启动应用），当你关闭它时会被移除。 |
| **管理员权限** | 从不要求。 |

### Linux
| | |
|---|---|
| **读取** | 您提供的图片。仅此而已，不会读取您的任何其他内容。 |
| **写入** | `~/aGolden/aGoldenFinder/Settings`（设置；仅在您启用时保存您的历史记录）以及您保存到 `~/aGolden/aGoldenFinder/Files`（或您选择的文件夹）的副本。在您选择更新时：新的 `.AppImage` 会下载到您正在运行的 `.AppImage` 旁边并覆盖它。 |
| **对您系统的更改** | 仅在您启用 *开机自启动* 时：在 `~/.config/autostart` 中创建一个文件，禁用后会删除该文件。 |
| **管理员权限** | 从未要求。 |

## 它通过互联网发送什么

**本身：** 什么都不发送。它打开时不会从互联网加载任何内容（拼写检查器已关闭）。只有在您按下 *检查更新* 时，或者如果您打开 *在应用程序打开时检查更新* 时，它才会检查更新。它绝不会自行安装：您按下更新，除非您打开 *当我按下检查更新时立即安装*（然后您启动的检查会安装它找到的内容）。

所有其他操作仅在您使用该功能时发生：

- **搜索**（仅在您启动搜索时，使用您打开的引擎）：**您的图片**（或来自链接的链接）会发送到这些引擎：`yandex.com`、`lens.google.com`、`www.bing.com`、`tineye.com`（其结果地址，`tineye.com/api/v1/result_json/`）、`saucenao.com`、`iqdb.org`、`graph.baidu.com`、`pic.sogou.com`。使用 *从此搜索* 时，发送的是副本而不是您的图片；如果打开 *更深入搜索*，还会发送翻转的副本和您图片的中间部分。每个引擎都在应用程序内部的一个隐藏窗口中打开并运行，就像在浏览器中一样，拥有自己的脚本和 cookie；**cookie 仅保存在内存中，并在应用程序关闭时被忘记**。引擎会看到您的 IP 地址，就像任何搜索一样。
- **比较：** 其结果中的图片会被下载下来与您的图片进行比较；如果打开 *查看显示它的页面*，也会打开指向这些页面的页面。对于一些知名网站（Twitter/X、Reddit、Imgur、Pinterest、Discord 的图片链接、Wikimedia、Tumblr、Google/Blogger、Flickr、YouTube 缩略图、ArtStation、9GAG），它还会尝试该网站的完整尺寸地址。
- **机器人验证：** 如果某个引擎要求您证明您不是机器人，应用程序会告知并允许您打开其窗口自行回答。
- **保存/复制：** 从其所在位置下载您选择的副本。
- **更新检查：** `github.com`：指向此仓库的“最新发布”地址（即最新版本），以及您按下更新时的文件纯下载链接。GitHub 不会将这两者计入其每小时限制；如果它曾经显示“太多”，应用程序会告诉您再次尝试的时间。
- **打开页面：** 仅在您点击它时在您的浏览器中打开。

- **aGoldenHub 卡片和栏** (设置 → aGoldenHub)：该卡片展示了其他公共 aGolden 应用之一，并带有指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的链接；**在应用底部显示 aGoldenHub 栏**（默认关闭）会添加一个贯穿所有应用的栏。两者都是
  纯链接：只有在您点击其中一个链接时，才会加载或发送任何内容。

这是代码中包含的完整地址列表。没有账户、没有广告、没有分析，也没有日志服务器。

## 弹出窗口和命令窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。 命令窗口仅在两种情况下显示，并且应用内的弹出窗口会先说明其作用：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自己的命令提示符等待应用关闭，将新版本替换旧 .exe 文件，再次打开应用并关闭自身），以及在危险区域中执行 **重置应用** / **卸载** 操作（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个已经打开时提供）：如果打开的副本以管理员身份运行，并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。 仅在按下 **是** 后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示其自身的问题）并关闭该副本；不会运行其他任何程序。 **否** 将保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。 没有其他弹出窗口具有此复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 自行检查

- **代码：** 应用运行的所有内容都位于此仓库中 (`desktop/` 和 `web/`)。
- **由 GitHub 构建：** 每个发布版本都是由 GitHub Actions 从此代码构建的 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的机器上（Windows 和 Linux）；没有任何文件是手动上传的。每个发布版本都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录，表明哪个构建生成了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenFinder.exe -R SirGoldenTaco/agoldenfinder-public
  gh attestation verify aGoldenFinder.AppImage -R SirGoldenTaco/agoldenfinder-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都会列出每个文件的 SHA-256 值，并链接到其 VirusTotal 扫描结果（大约 70 个杀毒引擎）。
- **没有日志服务器：** 该应用没有发送日志或报告的地址。
- **自行构建：** 分叉仓库并运行 *构建应用* 工作流，或在您的电脑上（Node.js 22）：

  ```
  cd desktop
  npm install
  npm run dist          (Windows)
  npm run dist:linux    (Linux)
  ```

## 移除它

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除其设置和您的搜索历史记录（如果您已启用）。**您保存的文件会保留**，除非您勾选下面的复选框。

**从应用内：** 设置 → **危险区域**（深红色，折叠状态，直到您打开它）。按按钮 3 次，然后应用会再次询问并显示哪些内容会被删除，哪些内容会被保留；除非您说“是”，否则不会发生任何情况。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及 Windows 启动项（Linux：登录时启动），然后会告诉您
  `.exe` 文件在哪里（它只有在位于应用文件夹内时才会被删除；否则您需要自行删除）。
  **您保存的副本会保留**，除非您勾选 **同时删除我的保存文件 (N 个文件，X MB)**（默认未勾选）。您选择的文件夹始终会保留。应用文件夹只有在其内部没有任何内容时才会删除。

**手动移除：**

**Windows：** 关闭它（包括任务栏托盘中的图标），然后删除您放置的 `aGoldenFinder.exe`，再删除 `C:\Users\<you>\aGolden\aGoldenFinder`
（其 `Files` 文件夹包含您保存的内容：如果您需要，请保留它）。如果您启用了 *开机启动*，请先将其关闭。

**Linux：** 关闭它（包括任务栏托盘中的图标），然后删除 `aGoldenFinder.AppImage`，再删除 `~/aGolden/aGoldenFinder`。如果您启用了 *登录时启动*，
请先将其关闭（或删除其在 `~/.config/autostart` 中的文件）。

## Notes

- Windows 10 / 11 (64 位) 和 Linux (64 位)。目前没有 Android 版本。
- 搜索引擎有其自身的条款；该应用会打开其正常的网页，就像您手动打开一样。它们的页面可能会更改，这可能会导致其中一个停止工作，直到应用更新；应用会提示您。
- 这是一个业余项目，按原样提供，不提供任何保证。
- 发现错误？[打开一个 issue](../../issues/new/choose)（请勿包含个人详细信息）。安全问题？请参阅 [SECURITY.md](.github/SECURITY.md)。

## 更新内容

请参阅 [CHANGELOG.md](CHANGELOG.md)。每个版本还会列出自上一个版本以来更改的文件，并提供逐行比较的链接。

## Licence

[MIT](LICENSE)。

## About

使用您选择的反向图像搜索引擎，在网络上找到最大、最清晰的图片副本。Windows 和 Linux。无需帐户，无需跟踪。
