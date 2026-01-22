# Page Pins 架构文档

## 项目结构

```
page-pins/
├── dist/                      # 构建输出（Chrome 扩展加载目录）
│   ├── manifest.json          # Chrome 扩展清单
│   ├── content.js             # 编译后的 Content Script
│   ├── background.js          # 编译后的 Service Worker
│   └── icons/                 # 扩展图标
├── src/                       # 源代码
│   ├── content.ts             # Content Script 入口
│   ├── background.ts          # Service Worker
│   └── ui/                    # UI 组件
│       ├── topbar.ts          # TopBar 组件
│       └── styles.ts          # 样式定义
├── package.json               # 项目配置
├── tsconfig.json              # TypeScript 配置
└── build.js                   # esbuild 构建脚本
```

---

## 核心文件说明

### dist/manifest.json
Chrome 扩展清单文件（Manifest V3）。
- `content_scripts`：配置 Content Script 注入规则，`matches: ["<all_urls>"]` 覆盖所有网页
- `background.service_worker`：指定 Service Worker 文件
- `commands`：定义键盘快捷键（Ctrl/Cmd+Shift+P 创建 Pin）
- `permissions`：声明所需权限（storage）

### src/content.ts
Content Script 入口文件，在每个网页中执行。
- 创建 `TopBar` 实例并挂载到页面
- 监听来自 Background Script 的消息（快捷键事件）

### src/background.ts
Service Worker，处理扩展级别的事件。
- 监听键盘快捷键命令
- 将命令转发给当前活动页面的 Content Script

### src/ui/topbar.ts
TopBar 组件类，管理顶部固定栏 UI。
- 使用 Shadow DOM（`mode: 'closed'`）隔离样式
- 包含「+ Pin」按钮、搜索输入框、Pin 列表区域
- 支持折叠/展开
- 处理用户交互事件

### src/ui/styles.ts
TopBar 的 CSS 样式字符串。
- 支持亮色/暗色主题（`@media prefers-color-scheme`）
- 完全在 Shadow DOM 内部，不污染宿主页面

### build.js
esbuild 构建脚本。
- 将 TypeScript 编译为 JavaScript
- 支持 `--watch` 模式进行开发
- 输出到 `dist/` 目录

---

## 架构设计决策

### 1. Shadow DOM 隔离
**原因**：需求明确要求避免污染宿主页面样式。
**实现**：使用 `attachShadow({ mode: 'closed' })` 创建封闭的 Shadow DOM。

### 2. 系统主题跟随
**原因**：提升用户体验，适应不同系统设置。
**实现**：使用 CSS `@media (prefers-color-scheme: dark)` 媒体查询。

### 3. Content Script + Service Worker 分离
**原因**：Manifest V3 要求使用 Service Worker 替代 Background Page。
**实现**：
- Service Worker 处理全局事件（快捷键）
- Content Script 处理页面内 UI 和交互
- 通过 `chrome.runtime.sendMessage` 和 `chrome.tabs.sendMessage` 通信

### 4. esbuild 构建
**原因**：简单、快速、原生支持 TypeScript。
**优势**：相比 Webpack 配置更简单，构建速度更快。

---

## 数据流

```
用户操作
    │
    ├──[点击 + Pin 按钮]──► TopBar.handleAddPin() ──► Console 日志（Step 1）
    │                                               └► 创建 Pin（Step 2 实现）
    │
    └──[键盘快捷键]──► background.ts ──► chrome.tabs.sendMessage
                                              │
                                              ▼
                                     content.ts 接收消息
                                              │
                                              ▼
                                     TopBar.createPagePin()
```

---

## 后续扩展点

| 步骤 | 将添加的模块 |
|-----|------------|
| Step 2 | `src/lib/pin-manager.ts` - Pin CRUD 和存储 |
| Step 3 | `src/lib/anchor.ts` - 元素锚定（Apache Annotator） |
| Step 5 | `src/lib/chunker.ts` - 页面分块 |
| Step 5 | `src/lib/search.ts` - 搜索逻辑 |
| Step 6 | 语义搜索相关模块 |
