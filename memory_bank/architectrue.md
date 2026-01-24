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
│   ├── lib/                   # 核心库
│   │   ├── types.ts           # Pin 类型定义和滚动容器工具
│   │   ├── storage.ts         # chrome.storage.local 封装
│   │   ├── anchor.ts          # Element Pin 锚点定位（Step 3）
│   │   ├── chunker.ts         # 页面内容分块（Step 5）
│   │   └── search.ts          # 精确搜索逻辑（Step 5）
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

### src/lib/types.ts
Pin 类型定义和滚动容器工具函数。
- `Pin` 接口：定义 Pin 数据结构（id、label、scrollY、containerSelector 等）
- `PinStore` 接口：定义存储结构
- `findScrollContainer()`：自动检测页面真正的滚动容器（支持 SPA）
- `getScrollPosition()`：获取容器滚动位置
- `scrollContainer()`：滚动指定容器
- `createPagePin()`：创建 Page Pin 工厂函数

### src/lib/storage.ts
chrome.storage.local 封装，提供 CRUD 操作。
- `getPinsForCurrentUrl()`：获取当前 URL 的所有 Pin
- `addPin()`：添加新 Pin
- `updatePin()`：更新 Pin（重命名）
- `deletePin()`：删除 Pin
- 按 URL（去除 hash）分组存储

### src/lib/anchor.ts（Step 3 新增）
Element Pin 锚点定位模块，基于 W3C Web Annotation 规范。
- `createTextQuoteAnchor()`：创建文本引用锚点
- `resolveTextQuoteAnchor()`：解析锚点定位到 DOM 元素
- `highlightElement()`：元素高亮效果
- `scrollToRange()`：滚动到 Range 位置

### src/lib/chunker.ts（Step 5 新增）
页面内容分块模块，将页面文本分割为可搜索的块。
- `TextChunk` 接口：定义文本块结构
- `getPageChunks()`：获取页面所有文本块
- `getMergedChunks()`：获取合并后的文本块

### src/lib/search.ts（Step 5 新增）
精确搜索模块，实现子串匹配。
- `SearchResult` 接口：定义搜索结果结构
- `exactSearch()`：精确子串搜索
- `createMatchRange()`：创建匹配文本的 Range
- `findQueryInElement()`：在元素内查找关键字位置

### src/ui/topbar.ts
TopBar 组件类，管理顶部固定栏 UI。
- 使用 Shadow DOM（`mode: 'closed'`）隔离样式
- 包含「Pin」按钮、搜索输入框、Pin 列表区域
- 支持折叠/展开
- Pin 列表渲染和交互
- Pin 重命名（创建后立即编辑、双击编辑）
- Pin 导航（自动识别正确的滚动容器）

### src/ui/styles.ts
TopBar 的 CSS 样式字符串。
- 支持亮色/暗色主题（`@media prefers-color-scheme`）
- 完全在 Shadow DOM 内部，不污染宿主页面
- 包含 Pin 项、删除按钮、编辑输入框样式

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

### 5. SPA 滚动容器检测（Step 2 新增）
**原因**：飞书等 SPA 应用使用内部 div 作为滚动容器，`window.scrollY` 始终为 0。
**实现**：
- `findScrollContainer()` 遍历 DOM 寻找真正的滚动元素
- 优先检查常见的滚动容器选择器
- 记录容器的 CSS 选择器以便后续导航
- 导航时使用 `getContainerFromSelector()` 还原容器

### 6. 内联编辑（Step 2 新增）
**原因**：需求要求创建后立即可编辑，提升用户体验。
**实现**：
- 使用 `editingPinId` 状态追踪当前编辑的 Pin
- 渲染时根据状态切换显示 `<span>` 或 `<input>`
- 支持 Enter/Esc/Blur 等操作

---

## 数据流

```
用户操作
    │
    ├──[点击 Pin 按钮]──► TopBar.handleAddPin()
    │                         │
    │                         ├── findScrollContainer()  检测滚动容器
    │                         ├── createPagePin()        创建 Pin 对象 
    │                         ├── addPin()               存储到 chrome.storage
    │                         └── renderPinList(pin.id)  渲染并立即编辑
    │
    ├──[点击 Pin 项]──► navigateToPin()
    │                      │
    │                      ├── getContainerFromSelector()  获取滚动容器
    │                      └── scrollContainer()           平滑滚动
    │
    ├──[双击 Pin 标签]──► startRename() ──► renderPinList()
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

| 步骤 | 状态 | 模块 |
|-----|------|------|
| Step 3 | ✅ 已完成 | Element Pin + `anchor.ts` |
| Step 4 | ✅ 已完成 | Pin 管理（重命名/删除/重绑定） |
| Step 5 | ✅ 已完成 | 精确搜索 + `chunker.ts` + `search.ts` |
| Step 6 | 待开始 | 语义搜索（Transformers.js） |
