# Acid industrial theme

An acid-industrial dark theme for the DeepSeek Harness Web UI: obsidian base, sharp 1px grid borders, acid-green primary, telemetry cyan, hazard yellow, signal red, hard edges, and machine-like display/mono typography.

[GitHub repository](https://github.com/helisz/dsh-acid-theme) · [npm package](https://www.npmjs.com/package/dsh-acid-theme): `dsh-acid-theme`

## Install

Requires DeepSeek Harness `0.3.0-rc.4` through `0.3.x`.

**From the DSH Plugins page (Discover):** enable the experimental **Custom plugin indexes** bundle under **Experimental plugins**, open **Plugins → Discover**, add an index source that lists this package, then choose **Install** for this theme.

**From the CLI:**

```sh
dsh plugin --profile <profile> add dsh-acid-theme
```

If pnpm skips a release less than 24 hours old, pin the version: `dsh-acid-theme@1.0.0`. Enable **Acid industrial theme** in **Plugins** after installation. The package ships its built client bundle, so no local build step is required for users.

## Development

```sh
node scripts/build-client.mjs
node --check client.js
npm pack --dry-run
```

The source template lives in `src/client.template.js`; `scripts/build-client.mjs` inlines the CSS, fonts, banner and icon assets into `client.js`.

## What it changes

## What it changes

- Palette, typography and geometry across the whole Web UI. The theme token layer covers conversation, sidebar, composer, plugin management, settings, menus, dialogs, diffs and code blocks.
- A 52px status top bar: `// DSH` route, hazard band, running status, active panel, a live/idle trace badge (acid green while live, muted grey while idle), session/live counters, local clock and a decorative barcode.
- The signed-in account entry in the sidebar footer uses a pale green success-tag fill with green text and a solid person icon; when signed out it keeps the host's original neutral styling.
- A 27px acid-green bottom bar. In the conversation panel its left side carries the composer's context and activity/usage parameter row as compact transparent readouts with dark text and icons; the shortcut hints are hidden there. Outside the conversation the shortcut hints still use the live catalog and keycap treatment. The left section keeps the same 14px inner padding on both sides. The serial code remains at the right, followed immediately by a separate model-provider block separated from the left bar by a 1px black border matching the chat background (no gap): DeepSeek Account and DeepSeek API fill it light blue, third-party provider display names fill it acid green, and the bold uppercase label stays black on either fill, preceded by the supplied whale artwork in its original colors. The real composer above remains the input.
- When the current session uses an official DeepSeek route (DeepSeek Account or DeepSeek API), the bottom-right model-provider block also shows the signed-in DeepSeek Account wallet balance: for each currency, topped-up plus granted funds, truncated to cents. A zero-currency amount is hidden together with its separating slash. The compact readout is solid black with blue text and no label; hovering shows the topped-up/granted breakdown. It is hidden on third-party routes and when signed out, when every currency is zero, or when the wallet read fails. It refreshes on account changes, after a running turn ends, when the page becomes visible again, and every 30 seconds while shown.
- The expanded sidebar shows a full-bleed 5:2 banner from the supplied artwork; the existing brand-maimai contributions remain in the collapsed rail and the blank-session hero. The old collapse button is hidden; clicking the banner toggles the sidebar. The hidden-sidebar opener uses a right chevron.
- New Session is bold, acid-filled and chamfered, with a 3px 3px 0 / 20% hard hover shadow. Workspace session rows are indented 20px further and have no internal right padding. Every workspace session row replaces its left status indicator with a 2px acid tree-branch L. Only running rows add an 8px scrolling acid hazard strip, with a 10px left margin and no right margin (flush with the row edge); non-running rows show no strip and reserve no space for it. Pinned rows show a solid acid-green tag on the right for both the resting mark and the Unpin action.
- The conversation composer shows a bright-green square-cornered dashed border (5px dashes with 2px gaps) while it contains text, fading in over 0.2s.
- Composer keys: plain Enter inserts a line break through the composer's own Shift+Enter path, while Ctrl+Enter and Cmd+Enter still send. Tab and Shift+Tab indent or outdent the selected lines by two spaces, and a full-width `＠` is rewritten to ASCII `@` so the picker opens. These keys are left to the host during IME composition, while a trigger menu is open, or in a `/` command draft; Tab on an empty draft keeps normal focus navigation.
- Trajectory, Context and Fleet open in a themed dock inside the main chat column, with a title bar carrying `bottom`, `top` and `full` placement buttons. `bottom` (default) keeps Chat and its composer in the upper part of the column, `top` puts the dock above Chat, and `full` fills the chat column. In the half placements, drag the acid-green divider (or focus it and use ↑/↓; double-click resets to 50%) to resize the dock between 20% and 85% of the chat column; the height is remembered in browser storage. The same placement can be set as `viewDock` in the acid-industrial entry's Configuration form on the Plugins page. Sidebars are not touched, and the Fleet summary's `AGENT NETWORK / TIME` column has a fixed 300px width on wide layouts.
- User-authored conversation bubbles use acid-green text and a 1px acid-green chamfered border, including the two diagonal cut edges.
- All 81 current standard DSH icon glyphs (`dsw-icon-*`) are replaced by the free Pixelarticons set (MIT), matched by semantic name to the closest pixel-art equivalent. The sidebar collapse/reopen chevrons use Pixelarticons too. Brand artwork (sidebar banner, plugin icon), model/tool marks, status dots and other plugins' icons remain as supplied.
- Subtle corner brackets inside the active conversation window (session header, transcript and composer) plus a restrained scanline overlay.

## Live data

The chrome reads the client's own state: running state from the session-status store, session count from the session list, the active panel from the layout store, the local clock from the browser, and, outside the conversation, the shortcut keys from the live shortcut catalog. The conversation bottom parameter row is the composer's own Host-projection context and activity/usage readout, and the model-provider column reads the current session's model directory. The official-route balance chip is the signed-in DeepSeek Account wallet read through the existing account Remote (`ctx.remote.account.getBalance`); it is not an estimate or a locally computed charge. There are no invented latency or token-rate numbers.

## Behavior and limitations

- **Dark only.** While enabled it forces the dark appearance; the light preference can be changed in Settings but snaps back. Turning the plugin off restores the preference it replaced in the running client.
- **Fonts.** Chakra Petch and JetBrains Mono are bundled. Chinese text falls back through Noto Sans SC (when installed) to the system CJK face (PingFang SC on macOS). Interface and code font preferences are overridden while the plugin is active.
- **Windows title bar.** Windows keeps its native caption strip with the window controls and drag region at the top. The 52px status top bar is shown directly beneath it, and the app frame, scanlines and overlays are offset below both.
- **Brand placement.** The top bar keeps `// DSH`. The expanded sidebar brand row is replaced by the supplied banner; existing brand contributions such as brand-maimai remain in the collapsed rail and blank-session hero. The sidebar's macOS top strip is collapsed and the old collapse button is hidden; clicking the banner toggles the sidebar. The hidden-sidebar opener uses a right chevron.
- **Sidebar artwork.** The supplied 3200×1280 transparent banner is embedded as a 1280×512 WebP; its transparent margins are kept and it is displayed at its native 5:2 aspect ratio. The original attachment remains untouched.
- **Icons.** The 81 current standard DSH icons are mapped through the host's `svg[data-icon^="dsw-icon-"]` hooks to the free Pixelarticons set (npm `pixelarticons@2.4.2`, MIT). Pixelarticons has no exact counterpart for a few concepts, so these are approximations: pin → bookmark, layers → files, paperclip → attachment, skill → tools, plugin pinwheel → blocks, panel-left → layout, think → lightbulb, new chat → comment, gauge → speed-medium, warning triangle/diamond → warning-diamond. Pinned rows' resting mark and Unpin action instead use the solid `label-solid` tag glyph. Outline and filled host variants share one pixel silhouette. Brand artwork, custom status dots, plugin icons and icons drawn by other plugins are not replaced. New or renamed host icons fall back to the original glyph until mapped in `src/icons-map.json`; the mapping covers every one of the 81 current names.
- **Muted text.** The brief's `#6B778C` muted tone is lifted slightly to `#7A879C` so 10–11px metadata and the new chrome clear AA contrast on the dark surfaces.
- **Chamfer scope.** Host cards are squared by the radius reset; the 45° chamfer treatment is applied to the new top/footer chrome, the New Session button and user-message bubbles rather than every host card, so host content is not clipped. Border-only chips and user bubbles also draw the diagonal corner segment so the cut edge stays visible. A few direct, non-token shadows drawn by third-party or custom UI may remain.
- **Fallbacks.** On narrow windows some status and shortcut metadata is hidden; outside the conversation the shortcut hints keep the first three and drop the rest, while the top bar drops secondary status items. The bottom parameter chips and model-provider label truncate when space runs out. The balance chip is omitted rather than showing a zero on a signed-out or failed wallet read; it needs the official account UI services (`accountUi`, `remote.account`) supplied by the Desktop Web composition.
- **View dock.** The Trajectory, Context and Fleet tabs are intercepted: Chat remains the host's active view and the requested view is rendered through the conversation view slot into a portal with a title bar and placement options. Direct view switches from other controls, such as the views menu or a programmatic `openView`, are converted to the same dock. The `full` placement is the dock filling the whole chat column, so its title bar and placement buttons stay available. This feature relies on the DSH 0.4 slot renderer's `conversation.view`, `conversation.input.dock` and `conversation.session.header` surfaces; if that surface is unavailable, it falls back to the original host view switching. A view request's focus target is not forwarded.
- **Compatibility.** Targets DeepSeek Harness `0.3.0-rc.4` through `0.3.x` (`engines.dsh: >=0.3.0-rc.4 <0.4.0`) and was checked on the installed `0.3.0-rc.4` desktop build. Host styling relies on current CSS-module local class suffixes (for example `_sidebarCol`, `_tabActive`) plus stable data attributes and slots. Icon replacement additionally relies on the current `data-icon="dsw-icon-*"` hooks of the host icon primitives. A DSH upgrade can rename classes, restructure those surfaces or add icons; re-check `src/acid.css` and `src/icons-map.json` after upgrading.
- **Reversible.** Disable or uninstall the bundle in **Plugins** to remove the theme, top bar, bottom bar and overrides. A page refresh picks up the change if the live client has not reloaded yet.

## Licenses

The theme code is MIT licensed; see [LICENSE](LICENSE). The bundled Chakra Petch and JetBrains Mono files are licensed under the SIL Open Font License, with texts in `licenses/`. The icon mapping uses the free Pixelarticons set (MIT, Copyright (c) 2019 Gerrit Halfmann, npm `pixelarticons@2.4.2`); its license text is in `licenses/Pixelarticons-MIT.txt`. The Pro Pixelarticons set is not bundled.

---

# 酸蚀工业主题

DeepSeek Harness Web UI 的酸蚀工业暗色主题：曜石底色、1px 锐利网格边框、酸性荧光绿主色、遥测青蓝、硫磺黄、信号红，以及硬边和机械感排印。

[GitHub 仓库](https://github.com/helisz/dsh-acid-theme) · [npm 包](https://www.npmjs.com/package/dsh-acid-theme)：`dsh-acid-theme`

## 安装

需要 DeepSeek Harness `0.3.0-rc.4` 至 `0.3.x`。

**在 DSH 插件页安装（Discover）：** 在 **实验性插件** 中开启 **自定义插件索引**，进入 **插件 → Discover**，添加一个列出该包的索引源，然后点击该主题的 **安装**。

**命令行安装：**

```sh
dsh plugin --profile <profile> add dsh-acid-theme
```

如果 pnpm 跳过发布未满 24 小时的版本，请指定版本：`dsh-acid-theme@1.0.0`。安装后在 **插件** 页启用 **酸蚀工业主题**。发布包内已包含构建好的客户端 bundle，用户不需要本地构建。

## 开发

```sh
node scripts/build-client.mjs
node --check client.js
npm pack --dry-run
```

源码模板在 `src/client.template.js`；`scripts/build-client.mjs` 会把 CSS、字体、横幅和图标资源内联进 `client.js`。

## 改动内容

## 改动内容

- 覆盖整个 Web UI 的配色、字体与几何：会话、侧栏、输入区、插件管理、设置、菜单、弹窗、Diff 与代码块。
- 52px 状态顶栏：`// DSH` 路标、警戒条纹、运行状态、当前面板、LIVE TRACE / TRACE IDLE 徽章（运行中亮绿、空闲灰色）、会话/运行计数、本地时钟和装饰条形码。
- 侧栏底部已登录的账户入口使用浅绿底 + 绿字的 success 标签样式，并把图标换成实心人像；未登录时保持原有中性配色。
- 27px 酸性绿底栏：会话面板中，左侧改为输入框的上下文与活动/用量参数行，显示为透明底、黑色文字/图标的紧凑读数，快捷键提示在该面板隐藏。会话面板之外仍显示实时快捷键目录的键帽提示。左侧区域左右内边距一致，均为 14px。右侧保留序列号，并在其右边紧接一列模型提供方信息，与左侧之间不留空隙、改用与聊天区域背景一致的 1px 黑色边框分隔：DeepSeek Account / DeepSeek API 为浅蓝底，第三方 Provider Display Name 为酸性绿底，文字统一为加粗大写的黑色，并在文字前显示随附鲸鱼图标原色。真正输入仍使用上方输入区。
- 使用 DeepSeek 官方路线（DeepSeek Account 或 DeepSeek API）时，右下角模型提供方一栏额外显示已登录 DeepSeek 账号的钱包余额：按币种把充值余额与赠金余额相加，并按分截断。金额为 0 的币种连同中间的分隔斜线一起隐藏。紧凑读数使用纯黑背景和蓝色文字，不带标签；悬停可查看充值/赠金拆分。第三方路线、未登录、所有币种均为 0 或余额读取失败时不显示；账号状态变化、运行中的轮次结束、页面重新可见时以及显示期间每 30 秒刷新。
- 展开的侧栏顶部显示附图生成的 5:2 全宽横幅；已有 brand-maimai 品牌贡献保留在折叠细栏与空白会话 Hero。旧的折叠按钮隐藏；点击横幅可折叠/展开侧栏。隐藏侧栏时的重开按钮使用右 chevron。
- New Session 为加粗的酸性绿倒角按钮，hover 带 3px 3px 0 / 20% 硬阴影；Workspace 会话行左侧缩进增加 20px，内部右侧不留 padding。所有 Workspace 会话行左侧状态图标都换成同风格的 2px 酸性绿树状 L 线。只有运行中的会话行才在右侧加入 8px 滚动警戒线，左侧增加 10px margin、右侧没有 margin（贴齐行边）；未运行的行不显示也不为警戒线预留空间。已置顶会话右侧的固定标记与 unpin 按钮都换成实心酸绿色 tag 图标。
- 底部会话输入框在含文字时显示亮绿色直角虚线边框（线段 5px、间隔 2px），带 0.2s 淡入过渡。
- 输入框：普通 Enter 通过输入框自身的 Shift+Enter 路径插入换行，Ctrl+Enter 与 Cmd+Enter 仍然发送。Tab / Shift+Tab 给选中行加/减两个空格缩进；全角 `＠` 自动转成半角 `@` 以打开候选。输入法组合期间、触发菜单打开时或 `/` 命令草稿中，这些按键仍交给宿主；空草稿上的 Tab 保持焦点导航。
- Trajectory、Context、Fleet 改为在主聊天栏内以带标题栏的 dock 打开，标题栏提供 `bottom`、`top`、`full` 三个位置按钮：`bottom`（默认）把 Chat 和输入框留在聊天栏上部，`top` 把 dock 放在 Chat 上方，`full` 铺满聊天栏。半屏位置下可拖动酸绿色分隔线（或聚焦后用 ↑/↓；双击恢复 50%）在聊天栏高度的 20%–85% 之间调节 dock 高度，高度保存在浏览器存储中。在 **插件** 页的 acid-industrial 条目 Configuration 表单中也可以用 `viewDock` 设置同一个位置。两侧侧栏不受影响；Fleet 汇总区的 `AGENT NETWORK / TIME` 列在宽布局下固定为 300px。
- 用户对话气泡使用酸绿色文字和 1px 酸绿色倒角边框，并补画两道倒角斜边。
- 当前 81 个 DSH 标准图标（`dsw-icon-*`）全部替换为 Pixelarticons 免费集（MIT），按语义名匹配最接近的像素图标；侧栏折叠/重开 chevron 也使用 Pixelarticons。品牌图（侧栏 banner、插件图标）、模型/工具标识、状态点和其他插件的图标保持原样。
- 仅在当前会话窗口（会话名/信息、聊天内容和输入框）内显示四角支架，并保留克制的扫描线叠层。

## 实时数据

顶栏与底栏读取客户端自身状态：运行状态来自会话状态存储，会话数来自会话列表，当前面板来自布局存储，本地时钟来自浏览器；会话面板之外的键帽提示来自实时快捷键目录。会话面板底部的参数行直接使用输入框自身的 Host projection 上下文与活动/用量读数，模型提供方列读取当前会话的模型目录。官方路线的余额读数通过宿主现有的账号 Remote（`ctx.remote.account.getBalance`）读取当前已登录 DeepSeek 账号的钱包，不是估算值，也不由本地计算扣费。不展示虚构的延迟或 Token 速率。

## 行为与限制

- **仅暗色。** 启用期间强制暗色外观；在设置中切换到浅色会立即回到暗色。关闭插件时会恢复运行中客户端原先的主题偏好。
- **字体。** 已打包 Chakra Petch 与 JetBrains Mono。中文会先回退到已安装的 Noto Sans SC，再回退到系统 CJK 字体（macOS 为苹方）。启用期间界面与代码字体设置会被覆盖。
- **Windows 标题栏。** Windows 顶部仍保留原生标题栏（窗口按钮与拖动区）；52px 状态顶栏显示在它正下方，应用主体、扫描线与浮层都会再向下让出顶栏高度。
- **品牌位置。** 顶栏保留 `// DSH`。展开侧栏的品牌行换成附图；已有 brand-maimai 贡献保留在折叠细栏与空白会话 Hero。macOS 下侧栏旧顶部条被收起，旧的折叠按钮隐藏；点击横幅可折叠/展开侧栏。隐藏侧栏时的重开按钮使用右 chevron。
- **侧栏素材。** 随附的 3200×1280 透明横幅被压缩为 1280×512 WebP 内嵌，保留透明边距并按原图 5:2 比例展示；原始附件保持不变。
- **图标。** 通过宿主 `svg[data-icon^="dsw-icon-"]` 钩子，把当前 81 个标准 DSH 图标映射到 Pixelarticons 免费集（npm `pixelarticons@2.4.2`，MIT）。免费集中少量概念没有精确对应，使用近似图标：pin → bookmark，layers → files，paperclip → attachment，skill → tools，plugin pinwheel → blocks，panel-left → layout，think → lightbulb，new chat → comment，gauge → speed-medium，warning triangle/diamond → warning-diamond。已置顶会话的右侧固定标记与 unpin 行动按钮改用 `label-solid` 实心 tag 图标。宿主的描边与填充变体会共用同一像素轮廓。品牌图、自定义状态点、插件图标和其他插件绘制的图标不替换。新增或改名的宿主图标在 `src/icons-map.json` 中补映射前会回退到原图标；当前 81 个名称已全部覆盖。
- **次级文本。** 规范中的 `#6B778C` 被略微提亮为 `#7A879C`，使 10–11px 元数据与新增界面条在深色表面达到 AA 对比度。
- **切角范围。** 宿主卡片通过圆角重置变为直角；45° 切角用于新增的顶栏/底栏部件、New Session 按钮与用户对话气泡，而不是所有宿主卡片，以免裁剪宿主内容；仅有边框的 chip 与用户气泡还会补画切角斜边。第三方或自定义 UI 直接绘制、未走 Token 的少量阴影可能仍然存在。
- **回退行为。** 窗口较窄时部分状态与快捷键信息会被隐藏；会话面板之外，快捷键栏保留前三条提示，其余隐藏，顶栏隐藏次要状态项。底部参数 chip 与模型提供方标签空间不足时会截断。未登录或余额读取失败时不显示余额（不会显示成零）；该读数依赖 Desktop Web 组合提供的官方账号 UI 服务（`accountUi`、`remote.account`）。
- **视图 dock。** Trajectory、Context、Fleet 标签页会被接管：宿主的活动视图保持为 Chat，所选视图通过 conversation view 插槽渲染到带标题栏和位置选项的 portal 中。由其他控件（如视图菜单或程序化 `openView`）直接发起的视图切换也会转换为同一个 dock。`full` 位置就是让 dock 铺满整个聊天栏，因此标题栏和位置按钮始终可用。此功能依赖 DSH 0.4 插槽渲染器的 `conversation.view`、`conversation.input.dock` 与 `conversation.session.header` 界面；该界面不可用时会退回宿主原有的视图切换行为。view request 的焦点目标不会转发。
- **兼容性。** 支持 DeepSeek Harness `0.3.0-rc.4` 至 `0.3.x`（`engines.dsh: >=0.3.0-rc.4 <0.4.0`），并在当前安装的 `0.3.0-rc.4` 桌面版上检查。宿主样式依赖当前 CSS Modules 局部类名后缀（例如 `_sidebarCol`、`_tabActive`）以及稳定的 data 属性与插槽；图标替换还依赖宿主图标原语当前的 `data-icon="dsw-icon-*"` 钩子。DSH 升级可能重命名类名、调整结构或新增图标，升级后请复查 `src/acid.css` 与 `src/icons-map.json`。
- **可逆。** 在 **插件** 页停用或卸载即可移除主题、顶栏、底栏与覆盖。若实时客户端尚未刷新，刷新页面即可。

## 许可

主题代码采用 MIT 许可，见 [LICENSE](LICENSE)。随附的 Chakra Petch 与 JetBrains Mono 采用 SIL Open Font License，许可文本位于 `licenses/`。图标映射使用 Pixelarticons 免费集（MIT，Copyright (c) 2019 Gerrit Halfmann，npm `pixelarticons@2.4.2`），许可文本位于 `licenses/Pixelarticons-MIT.txt`。未打包 Pixelarticons Pro 图标。
