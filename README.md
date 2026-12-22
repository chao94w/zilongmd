# ZiLongMD（紫龙 MD 编辑器）

[![Platform](https://img.shields.io/badge/Platform-macOS%2014%2B%20(Apple%20Silicon)%20%7C%20Web-1f6feb)](./downloads/ZiLongMD-macOS-arm64.zip)
[![Version](https://img.shields.io/badge/macOS%20App-v1.0.0-38b2ac)](./downloads/ZiLongMD-macOS-arm64.zip)
[![Offline](https://img.shields.io/badge/Mode-100%25%20%E6%9C%AC%E5%9C%B0%E7%A6%BB%E7%BA%BF-2ea44f)](#%E6%A0%B8%E5%BF%83%E7%89%B9%E6%80%A7)
[![License](https://img.shields.io/badge/License-PolyForm--Noncommercial--1.0.0-orange)](./LICENSE)

**ZiLongMD（紫龙 MD 编辑器）** 是一款克制、纯粹、100% 本地离线的轻量级 Markdown 与纯文本编辑器，同时提供 **单文件 Web 版** 与 **macOS 原生桌面客户端**。

打开 `.md` 文档即可直接进入所见即所得富文本排版，按下 `⌘ /` 无损切换至带语法高亮的纯文本源码视图；内置 Markdown 表格对齐与 SQL / HTML / JSON / CSS / JS 格式优化引擎、斜杠快捷插入菜单、可视化表格编辑、一键复制微信纯文本及自定义快捷键等功能。

---

## 核心特性

### 1. 所见即所得与源码双视图无损切换
- **富文本 ↔ 纯文本（`⌘ /`）**：默认以富文本方式呈现标题、列表、任务清单、引用、表格与高亮代码块，随时一键切换为源码编辑视图（带行号、折行与语法高亮），仅浏览未编辑时不破坏原文格式。
- **多语言自动识别**：纯文本模式支持 `Markdown`、`SQL`、`HTML`、`JSON`、`XML`、`CSS`、`JS / TS`、`YAML`、`Plain Text` 语法高亮与手动切换。

### 2. 顺手的富文本排版工具
- **选中文本浮动工具栏**：支持加粗、斜体、下划线、删除线、行内代码、H1–H3 标题、7 色文字颜色、5 色荧光背景高亮、插入/编辑链接与清除格式。
- **斜杠快捷菜单（`/`）**：输入 `/` 唤起快捷插入列表，支持中英文关键词筛选，快速插入各级标题、有序/无序列表、待办清单、引用块、表格、代码块、分隔线与重点高亮样式。
- **可视化表格编辑**：光标移入表格时自动显示顶部悬浮操作栏，支持一键增删上下行、增删左右列与删除整表。
- **图片粘贴**：支持直接粘贴剪贴板图片（Web 端以内联图片插入；macOS 客户端自动保存至相对 `./assets/` 目录）。

### 3. 内置格式优化引擎（`⌘ ⇧ F`）
- **Markdown 整体美化**：自动对齐 Markdown 表格列宽，并格式化文档内嵌的代码块；富文本代码块右上角也提供单独的「格式化」按钮。
- **多语言代码格式化**：支持 **SQL**（关键字自动大写、多查询排版，兼容 SQL / MySQL / PostgreSQL / SQLite）、**HTML / XML**、**JSON**、**CSS**、**JavaScript / TypeScript**。
- **局部选中美化**：纯文本模式下选中任意代码片段按 `⌘ ⇧ F`，会自动识别片段类型（如 JSON / HTML / SQL）或按当前语言仅美化选中区域。

### 4. 大纲目录、纯文本复制与个性化设置
- **大纲目录（`⌘ ⇧ L`）**：左侧自动生成 1–6 级 Markdown 标题导航，点击即跳转至对应章节或源码行。
- **一键复制纯文本（`⌘ ⇧ C`）**：自动剥离 Markdown / 富文本标记并优化换行与表格结构，方便直接粘贴到微信等纯文本聊天场景（有选区时仅复制选区内容）。
- **可视化快捷键定制**：内置快捷键录制面板，支持自定义核心功能组合键、自动检测按键冲突并支持一键恢复默认。
- **浅色 / 暗黑主题与字数统计**：默认跟随系统深浅色外观，支持手动切换（`⌘ ⇧ D`），状态栏实时显示字数与行数，并内置文档内查找（`⌘ F`）。

### 5. Web 工作台与原生 macOS 客户端
- **Web 在线体验工作台（`index.html`）**：内置 Markdown 报告、SQL 美化、HTML 美化三套示例，支持导入本地文件、导出当前文件与网页全屏体验。
- **macOS 原生桌面端（`ZiLongMD.app`）**：基于 Swift AppKit + WKWebView 打造，整包压缩后仅约 2.3 MB，支持系统文件关联、标签页、拖拽打开、外部修改提醒及导出 PDF / HTML。

---

## 默认快捷键

以下 7 项核心操作均可在编辑器底部状态栏点击 **「自定义快捷键」** 进行个性化修改：

| 功能 | 默认快捷键 | 说明 |
| :--- | :---: | :--- |
| 富文本 ↔ 纯文本 | `⌘ /` | 在所见即所得与源码视图之间无损切换 |
| 格式优化 | `⌘ ⇧ F` | 对齐 Markdown 表格，美化 SQL / HTML / JSON / CSS / JS |
| 复制纯文本（发微信） | `⌘ ⇧ C` | 去除富文本标记并复制纯文本（有选区时仅复制选区） |
| 大纲目录 | `⌘ ⇧ L` | 展开或收起左侧标题目录 |
| 切换浅色 / 暗黑主题 | `⌘ ⇧ D` | 在浅色与暗黑主题之间切换 |
| 插入表格 | `⌘ ⌥ T` | 在富文本模式插入 3×3 表格 |
| 导出 PDF | `⌘ ⇧ E` | 将当前文档导出为排版后的 PDF（macOS 客户端） |

> 编辑器同时支持 `⌘ F` 文档内查找，以及常规富文本排版快捷键（如 `⌘ B` 加粗、`⌘ I` 斜体、`⌘ U` 下划线、`⌘ E` 行内代码、`⌘ K` 链接、`⌘ 1`–`⌘ 3` 标题等）。

---

## 快速使用

### 方式一：浏览器直接使用（Web 版）

本仓库无需安装依赖或构建步骤，提供两种打开方式：

1. **纯净单文件编辑器（推荐直接离线打开）**  
   直接用现代浏览器双击打开根目录下的 `editor.html`，即可获得完整的离线编辑器界面。

2. **完整体验工作台（推荐通过本地静态服务访问）**  
   `index.html` 通过 `iframe` 与 `editor.html` 进行脚本通信（实现示例切换、打开本地文件与导出文件）。为避免部分浏览器在 `file://` 协议下的同源限制，建议使用本地静态服务器启动：

   ```bash
   # 克隆仓库
   git clone https://github.com/chao94w/zilongmd.git
   cd zilongmd

   # 任选其一启动本地静态服务
   python3 -m http.server 8080
   # 或使用 Node.js
   npx serve .
   ```

   启动后在浏览器访问：
   - 体验工作台：`http://localhost:8080/`
   - 纯净全屏编辑器：`http://localhost:8080/editor.html`

### 方式二：安装 macOS 桌面客户端

- **安装包路径**：[`downloads/ZiLongMD-macOS-arm64.zip`](./downloads/ZiLongMD-macOS-arm64.zip)
- **版本与环境**：`v1.0.0` · Apple Silicon (`arm64`) · `macOS 14.0+` · 约 2.3 MB

**安装步骤**：
1. 下载并解压 `ZiLongMD-macOS-arm64.zip`，得到 `ZiLongMD.app`。
2. 将 `ZiLongMD.app` 拖入「应用程序（`/Applications`）」文件夹即可使用。

**首次打开安全提示处理**：  
由于应用未经过 Apple 官方公证，首次启动时若 macOS 提示“无法验证开发者”或阻止打开，可通过以下任一方式放行：
- **图形界面**：打开「系统设置 → 隐私与安全性」，在页面底部找到 `ZiLongMD` 的拦截提示，点击 **「仍要打开」**；
- **终端命令**：移除应用的隔离属性后重新打开：
  ```bash
  xattr -cr /Applications/ZiLongMD.app
  ```

---

## 目录结构

```text
zilongmd/
├── index.html                       # 产品展示与在线体验工作台（示例切换、本地文件导入/导出、客户端下载）
├── editor.html                      # 独立单文件编辑器核心（内嵌完整样式与脚本，支持 100% 离线运行）
├── zilongmd.css                     # 在线体验工作台样式表
├── zilongmd.js                      # 工作台交互脚本（iframe 桥接、示例加载、本地文件读写、全屏切换）
├── downloads/
│   └── ZiLongMD-macOS-arm64.zip     # macOS 原生客户端安装包（v1.0.0，Apple Silicon，macOS 14.0+）
├── .gitignore
├── LICENSE                          # PolyForm Noncommercial License 1.0.0 许可协议
├── NOTICE                           # 版权归属、署名与非商用声明
└── README.md                        # 项目说明文档
```

---

## GitHub Pages 部署指引（可选）

仓库为纯静态资源，可直接启用 GitHub Pages 托管在线体验版：

1. 打开仓库页面的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 中选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待部署完成后即可访问：
   - 工作台入口：`https://chao94w.github.io/zilongmd/`
   - 纯净编辑器：`https://chao94w.github.io/zilongmd/editor.html`

---

## 版权与许可协议

- **版权归属**：`Copyright © 2026 紫龙 (chao94w)` · 原始仓库：[https://github.com/chao94w/zilongmd](https://github.com/chao94w/zilongmd)
- **许可协议**：本项目采用 [**PolyForm Noncommercial License 1.0.0**](./LICENSE) 开源许可协议，详细版权与署名要求请参阅 [`LICENSE`](./LICENSE) 与 [`NOTICE`](./NOTICE)。
- **允许**：个人学习、日常使用、非商业性质的二次开发与分享（须保留原作者署名及本仓库出处链接，且完整保留 [`LICENSE`](./LICENSE) 与 [`NOTICE`](./NOTICE) 文件）。
- **禁止**：未经书面授权，不得将本项目或基于本项目的二次开发成果用于任何商业盈利目的（包括但不限于商业售卖、付费托管服务、嵌入收费产品等）。
- **商业授权**：如需商业使用或定制合作，请通过 [GitHub Issues](https://github.com/chao94w/zilongmd/issues) 或联系作者获取书面授权。
