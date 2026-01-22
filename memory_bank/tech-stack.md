# Page Pins 技术栈

> 核心原则：**简单** + **健壮**
> - 简单 = 更少依赖、更少构建步骤、更易调试
> - 健壮 = 容错性强、API 稳定、边界情况处理好

---

## 技术选型总览

| 模块 | 技术 | 简单 | 健壮 | 说明 |
|------|-----|:----:|:----:|------|
| 语言 | TypeScript + esbuild | ✅ | ✅✅ | 类型安全，编译期捕获错误 |
| UI | Vanilla JS + Shadow DOM | ✅✅ | ✅✅ | 原生 API，样式完全隔离 |
| 存储 | chrome.storage.local | ✅✅ | ✅✅ | 内置 API，自动同步 |
| 元素锚定 | Apache Annotator | ✅ | ✅✅✅ | W3C 标准，抗 DOM 变化 |
| Exact 搜索 | 原生字符串匹配 | ✅✅ | ✅✅ | 零依赖 |
| Semantic 搜索 | Transformers.js（可选） | ✅ | ✅✅ | 浏览器本地运行，无后端 |
| 构建工具 | esbuild | ✅✅ | ✅✅ | 极速，零配置 |

---

## 1. 开发语言：TypeScript

### 选择理由
- Pin 结构、锚点状态、搜索结果都有明确类型
- 编译期捕获大量潜在错误
- esbuild 构建极快，几乎零配置

### 核心类型定义
```typescript
interface Pin {
  id: string;
  label: string;
  defaultLabel: string;
  type: 'page' | 'element';
  anchor: TextQuoteAnchor | null;  // Element Pin
  scrollY: number;                  // Page Pin / fallback
  percent: number;
  createdAt: number;
  isInvalid: boolean;              // 锚点失效标记
}

interface TextQuoteAnchor {
  exact: string;      // 精确文本
  prefix?: string;    // 前缀上下文
  suffix?: string;    // 后缀上下文
}
```

---

## 2. UI 方案：Shadow DOM

### 选择理由
- 需求明确要求避免污染宿主页面样式（0.3）
- 原生浏览器 API，无需额外库
- 样式完全隔离，不会被页面 CSS 覆盖

### 实现要点
```typescript
// 创建隔离的 UI 容器
const host = document.createElement('div');
host.id = 'page-pins-root';
const shadow = host.attachShadow({ mode: 'closed' });

// 样式写在 Shadow DOM 内部
shadow.innerHTML = `
  <style>
    .topbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 2147483647;
      /* ... */
    }
  </style>
  <div class="topbar">...</div>
`;

document.body.prepend(host);
```

---

## 3. 元素锚定：TextQuoteSelector

### 选择理由
这是需求中**最需要健壮性**的部分（5.6 Pin 容错）。

| 锚点方案 | 健壮度 | 说明 |
|---------|:-----:|------|
| XPath | ⭐ | DOM 微调就失效 |
| CSS Selector | ⭐⭐⭐ | 较稳定但不防内容变动 |
| **TextQuoteSelector** | ⭐⭐⭐⭐⭐ | W3C 标准，基于文本匹配，最抗 DOM 变化 |

### 推荐库
**[Apache Annotator](https://annotator.apache.org/)**
- 专注于 W3C Web Annotation 标准
- 小巧、成熟、专做元素锚定
- 支持 TextQuoteSelector / TextPositionSelector

### 锚定策略
```
三层锚点 + 明确失效
├── 主锚点：TextQuoteSelector（前缀 + 精确文本 + 后缀）
├── 备用验证：CSS Selector（用于快速定位）
└── 失效处理：不回退到 scrollY，直接标记失效状态
```

### 失效处理（符合需求 5.6）
- 锚点失效时**不尝试近似定位**
- 明确告知用户 Pin 已失效
- UI 呈现失效状态（置灰/红点）
- 提供「重新绑定」和「删除」操作

---

## 4. 存储方案：chrome.storage.local

### 数据结构
```typescript
interface PinStore {
  version: number;              // 数据版本，便于未来迁移
  pins: Record<string, Pin[]>;  // URL（忽略 hash）-> Pins
}
```

### 健壮性措施
- 每次读取时检查 `version`，不兼容则自动迁移
- 写入前校验 Pin 结构完整性
- 失效状态持久化（需求 5.6）

---

## 5. 搜索方案

### 5.1 Exact 搜索（Must）
- 使用原生 `String.includes()` / `indexOf()`
- 大小写不敏感（英文）
- 返回所有匹配结果

### 5.2 Semantic 搜索（Should，可选功能）

| 阶段 | 方案 | 说明 |
|-----|------|------|
| **V1** | 仅 Exact 搜索 | 满足基本需求 |
| **V2** | Transformers.js 本地模型 | 无后端，隐私友好 |

#### Transformers.js 方案
- 模型：`Xenova/all-MiniLM-L6-v2`（~23MB，通用语义模型）
- 运行环境：浏览器 Web Worker
- 向量存储：IndexedDB

#### 健壮性措施
- 语义搜索设为**可选功能**，用户可在 options 页关闭
- 模型加载失败时**静默降级**到仅 Exact 搜索
- 首次使用时提示模型下载

---

## 6. 构建工具：esbuild

### 选择理由
- 极速（比 Webpack 快 100x）
- 零配置或极简配置
- 原生支持 TypeScript

### 配置示例
```javascript
// build.js
require('esbuild').build({
  entryPoints: ['src/content.ts', 'src/background.ts'],
  bundle: true,
  outdir: 'dist',
  format: 'iife',
  target: 'chrome100',
});
```

---

## 7. 项目结构

```
page-pins/
├── manifest.json              # Manifest V3
├── src/
│   ├── content.ts             # Content Script 入口
│   ├── background.ts          # Service Worker（快捷键）
│   ├── lib/
│   │   ├── pin-manager.ts     # Pin CRUD + 持久化
│   │   ├── anchor.ts          # 元素锚定（Apache Annotator）
│   │   ├── search.ts          # Exact + Semantic 搜索
│   │   └── chunker.ts         # 页面分块
│   └── ui/
│       ├── topbar.ts          # 顶部栏组件
│       └── styles.ts          # Shadow DOM 内样式
├── assets/
│   └── icons/                 # 扩展图标
├── options/
│   ├── options.html
│   └── options.ts             # 设置页（语义搜索开关）
├── dist/                      # 构建输出
├── build.js                   # esbuild 构建脚本
├── package.json
└── tsconfig.json
```

---

## 8. 不推荐的技术

| 技术 | 原因 |
|------|------|
| React / Vue | 对 Chrome 扩展过重，增加包体积和复杂度 |
| Webpack | 配置复杂，esbuild 足够 |
| 纯 XPath 锚定 | 太脆弱，不符合健壮性要求 |
| 后端依赖 | 增加部署复杂度，语义搜索可本地完成 |
| Tailwind CSS | 与 Shadow DOM 配合复杂，不适合插件场景 |

---

## 9. 依赖清单

```json
{
  "devDependencies": {
    "typescript": "^5.x",
    "esbuild": "^0.20.x",
    "@anthropic-ai/annotation": "^0.5.x"
  },
  "dependencies": {
    "@xenova/transformers": "^2.x"  // 可选，语义搜索
  }
}
```

---

## 10. 开发与调试

### 本地开发
```bash
# 安装依赖
npm install

# 构建（watch 模式）
npm run dev

# 在 Chrome 加载扩展
# chrome://extensions → 开发者模式 → 加载已解压的扩展程序 → 选择 dist/
```

### 调试技巧
- Content Script：在页面 DevTools Console 中调试
- Background：在扩展管理页点击「Service Worker」
- Shadow DOM：Elements 面板展开 `#shadow-root`
