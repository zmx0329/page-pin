# Page Pins

一个Chrome插件，可以在网页里快速标记（Pin）当前位置或具体元素，并随时一键回到该位置。支持页面内搜索与高亮跳转。

## 功能一览

- 页面 Pin：按当前滚动位置创建标记，可用于快速回到某个阅读位置
- 元素 Pin：对具体元素建立锚点，内容变化后依然尽量精准定位
- 选区 Pin：选中文本后点击 `Pin`，直接对选区所在元素创建 Pin
- Alt+点击创建元素 Pin：按住 `Alt` 点击任意元素即可创建
- 搜索：在顶部搜索框中搜索页面文本，点击结果自动滚动并高亮
- Pin 列表：单击跳转、双击重命名、点击删除
- 失效提示与重新绑定：当页面结构变化导致元素 Pin 失效时，可一键重新绑定
- 折叠/展开顶部栏：不遮挡阅读区域
- 快捷键：`Ctrl+Shift+P`（Mac 为 `Command+Shift+P`）快速创建页面 Pin

## 插件效果展示
<img width="1741" height="504" alt="5cb5cd8022d8e17245addcf2f88ba5e0" src="https://github.com/user-attachments/assets/ebc74d51-959a-46da-9291-6b9a7318c162" />
<img width="1760" height="345" alt="f03f8f92b77106ab70c027b86fe0e396" src="https://github.com/user-attachments/assets/a43e6ee4-0039-4f00-a52e-3f134ea67554" />
<img width="1734" height="475" alt="22a2ec4b5d4fe11a92571375c5985295" src="https://github.com/user-attachments/assets/e9f6c330-105e-4fbf-94dd-b9927690fdbe" />

## 安装到 Chrome

1. 打开 `chrome://extensions`  
2. 开启右上角“开发者模式”  
3. 点击“加载已解压的扩展程序”  
4. 选择目录 `page-pins/dist`  

如果你改过源码，需要先重新构建，再回到扩展页点击“重新加载”。

## 构建与开发

```bash
cd page-pins
npm install
npm run build
```

开发模式（自动监听并构建）：

```bash
cd page-pins
npm run dev
```

## 使用说明

### 1. 创建页面 Pin

在页面任意位置点击顶部栏的 `Pin` 按钮，或使用快捷键 `Ctrl+Shift+P`。  
Pin 会记录当前滚动位置，方便快速回到该处。

### 2. 创建元素 Pin

按住 `Alt` 点击页面元素，即可生成元素 Pin。  
如果元素内容变化，插件会尝试用文本锚点重新定位。

### 3. 从选区创建 Pin

先选中文本，再点击 `Pin` 按钮，会优先生成元素 Pin（锚定在选区附近）。

### 4. 跳转与管理

- 单击 Pin：跳转并高亮对应位置  
- 双击 Pin：重命名  
- 点击 `×`：删除 Pin  

### 5. 失效与重新绑定

当页面结构变化导致元素 Pin 失效时，Pin 会标记为“失效”，并显示重新绑定按钮。  
点击“重新绑定”后，在页面上点击新的目标元素即可完成绑定。

### 6. 页面搜索

在顶部搜索框输入关键词，结果会在下拉列表中显示。  
点击结果后自动滚动并高亮定位到文本位置。


## 已知限制

- 动态内容或虚拟列表页面可能导致元素 Pin 失效  
- Chrome 不允许扩展在 `chrome://` 或 Chrome Web Store 页面运行  

## 目录结构

- `src/` TypeScript 源码  
- `dist/` 构建产物（加载扩展时选择此目录）  
- `assets/` 资源文件  

## 常见问题

- **为什么 Pin 失效了？**  
  页面内容更新或结构变化会导致锚点失效，使用“重新绑定”即可修复。

- **快捷键冲突怎么办？**  
  打开 `chrome://extensions/shortcuts` 修改快捷键。
