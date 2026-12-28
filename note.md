<!DOCTYPE html>

告诉浏览器：这是 HTML5 文档，浏览器按 HTML5 标准解析页面。

<html lang="zh-CN">
页面语言为简体中文，方便阅读器、搜索引擎识别。

<head> 头部
head 内内容不会直接展示在页面，用于配置、元信息、引入资源。
- <meta charset="UTF-8">
  设置字符编码 UTF-8，防止中文乱码，网页基本都要写。
- <meta name="viewport" content="width=device-width, initial-scale=1.0">
  移动端适配
  width=device-width：页面宽度等于设备屏幕宽度
  initial-scale=1.0：页面初始不缩放
  移动端页面必备。
- <title>搜索弹窗</title>
  浏览器标签栏展示的标题文字。
- <link rel="stylesheet" href="./style.css">
  引入外部 CSS 样式文件
  rel="stylesheet"：说明该文件是样式表
  href="./style.css"：资源路径，./ 代表当前文件夹
  页面颜色、大小、位置等外观写在 css 文件中。

<body> 主体
页面用户可见的内容都写在这里。

<div>
块级容器标签，本身无默认样式，用于分组、布局。
- class="xxx"：类名，给 CSS 选择器使用；一个元素可以设置多个 class
- id="panel"：唯一标识，JS/TS 可通过 id 精准获取元素；规范要求页面 id 不重复

<input placeholder="搜索">
输入框
placeholder：占位提示文字，输入框为空时灰色展示，不等于输入值。

组件结构含义：

- search-wrap：搜索组件外层容器，CSS 一般设置 position:relative，作为下拉面板定位基准
- search-input：搜索输入框
- search-panel：下拉弹窗面板
- .item：每一条搜索候选项

DOM 树结构
html
├─ head
│ ├─ meta 编码
│ ├─ meta 视口
│ ├─ title
│ └─ link 引入css
└─ body
├─ div.search-wrap
│ ├─ input 搜索框
│ └─ div#panel 下拉面板
│ ├─ div.item
│ ├─ div.item
│ └─ div.item
└─ script 引入ts脚本

<script type="module" src="./main.ts"></script>

引入外部脚本；type="module" 代表 ES Module 模式，支持 import / export。

# CSS 搜索弹窗笔记

- `.search-wrap`：类选择器，选中 `class="search-wrap"` 的元素
  - `position: relative`：相对定位。不脱离文档流，自身位置不变；核心作用：给内部 `position:absolute` 的子元素提供定位参考父级（下拉框关键）
  - `width: 500px`：搜索组件总宽度固定 500px
  - `margin: 30px auto`：上下外边距 30px；左右 `auto` 自动分配，实现块级盒子水平居中
- `.search-input`
  - `width:100%`：输入框占满父容器 `.search-wrap` 的宽度
  - `padding: 8px 12px`：内边距，上下 8px、左右 12px，拉开文字与边框距离
  - `font-size:16px`：输入文字字号
  - `box-sizing: border-box`：
    默认 `content-box`：width 仅代表内容区，padding、border 会额外增加盒子总宽；
    `border-box`：width 包含内容 + padding + border，不会被内边距、边框撑大盒子，表单布局常用。
- `.search-panel`
  - `position: absolute`：绝对定位，脱离文档流；寻找最近 `position` 不是 `static` 的父元素作为定位基准（这里是 search-wrap）
  - `top:100%`：距离参考父级顶部等于父级自身高度，贴在输入框底边
  - `left:0; right:0`：左右贴紧父容器，宽度跟随父容器
  - `border:1px solid #ccc`：灰色边框
  - `background: white`：背景白色
  - `margin-top:4px`：和上方输入框留出一小段间距
  - `display: none`：隐藏元素，不占用页面空间；后续 TS 修改为 `block` 展示下拉面板
- `.search-panel .item`：后代选择器，只选中 search-panel 内部 class 为 item 的元素，避免误匹配外部同名 class
  - `padding:6px 10px`：选项条内边距
  - `cursor: pointer`：鼠标悬浮时变成小手样式，标识可点击
- `.search-panel .item:hover`：`:hover` 伪类，鼠标悬浮在条目上触发样式
  - `background:#eee`：悬浮时背景变为浅灰色，高亮提示

## 补充易错点

1. 父容器忘记写 `relative`，绝对定位的下拉面板会跑到别的位置
2. 不加 `border-box`，padding 会把输入框撑宽，布局错位
3. `display:none` 和 `visibility:hidden` 区分：前者不占位；后者隐藏内容，但元素位置还保留

DOM 事件好玩的地方：**不需要在 HTML 里写 `onclick`**。
运行时主动给元素挂上监听：

- `input.addEventListener`：给输入框注册点击回调
- `document.addEventListener`：给整个页面文档注册点击回调

# TS 搜索弹窗笔记（渲染 + 点击外部关闭）

```ts
const input = document.querySelector(".search-input") as HTMLInputElement;
const panel = document.getElementById("panel") as HTMLDivElement;
const wrap = document.querySelector(".search-wrap") as HTMLDivElement;

const list = [
  "1. 两数之和",
  "2. 两数相加",
  "3. 无重复字符的最长子串",
  "4. 寻找两个正序数组的中位数",
  "5. 最长回文子串",
];

// 渲染函数：根据传入的数组，填充面板
function render(items: string[]) {
  panel.innerHTML = "";
  for (const text of items) {
    const div = document.createElement("div");
    div.className = "item";
    div.textContent = text;
    panel.appendChild(div);
  }
}

// 页面加载完成，先渲染全部选项
render(list);

// 点击输入框，展示下拉面板
input.addEventListener("click", () => {
  panel.style.display = "block";
});

// 全局点击事件：点击组件外部关闭弹窗
document.addEventListener("click", (e) => {
  const target = e.target as HTMLElement;
  // wrap.contains(target)：判断 target 是否在 wrap 内部
  if (!wrap.contains(target)) {
    panel.style.display = "none";
  }
});
```
