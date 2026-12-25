<p align="center">
  <a href="./docs/images/yessir-1.5.8-logo.png"><img src="./docs/images/yessir-1.5.8-logo.png" width="256" alt="YesSir 标志，小黄文件夹里装着一张蓝色网页标签"></a>
</p>

<h1 align="center">YesSir</h1>

<p align="center"><strong>双击 ⌘ 或 Ctrl，找到刚才那个标签页。</strong></p>

YesSir 是一款 Chrome 标签页管理扩展。打开面板，飞书文档、Figma 设计稿和 GitHub 页面会按网站排在一起。记得项目名就能跨网站搜索，常用页面还可以拖到面板两侧置顶。

[下载 1.5.8 源码](https://github.com/xujianjun95/YesSir/archive/0aeb1f40e9b0bd1077c48578c91fcc0abf57ec7b.zip) · [安装方法](#安装方法) · [常用操作](#常用操作)

![YesSir 浅色面板，六个示例标签页按飞书、Figma 和 GitHub 分组](docs/images/yessir-1.5.8-hero.png)

> 截图来自本地运行的 **1.5.8**，使用示例标签页。[dev 分支](https://github.com/xujianjun95/YesSir/tree/dev) 已包含这个版本，[main 分支](https://github.com/xujianjun95/YesSir/tree/main) 的扩展仍为 1.5.5。

## 只记得「首页」，也能找到设计稿

打开面板，输入「首页」。发布清单、交互稿、设计规范和代码改动会一起出现在结果里。用 ↑ ↓ 选中交互稿，按 Enter 就能切过去。

搜索框也能匹配网址和域名。想查还没打开的网页，按 Tab 切换到网页搜索。

![深色面板中搜索「首页」，结果覆盖三个网站的四个标签页](docs/images/yessir-1.5.8-search.png)

## 让不同网站的页面进同一个组

点右上角的 **AI 聚合**，YesSir 会按主题创建 Chrome 标签组。比如做首页改版时，需求文档和交互稿可以放进「产品设计」，访谈纪要单独放进「用户研究」。

在 **设置 → 自定义分组规则 → 新建规则** 里，可以用几句话描述分法，也可以指定组名、颜色和匹配条件。保存后再点 **AI 聚合**，就会用上当前生效的规则。

![首页改版的分组规则示例，分别整理产品设计、开发进度和用户研究](docs/images/yessir-1.5.8-rules.png)

规则可以始终生效，也可以只在指定时段生效。多条规则同时适用时，指定时段的规则优先，同类规则按列表从上到下执行。

## 常用操作

| 操作 | macOS | Windows / Linux |
| --- | --- | --- |
| 打开或收起面板 | 双击 ⌘ | 双击 Ctrl |
| 切回上一个标签页 | ⌘ + E | Ctrl + E |
| 关闭当前标签页 | 按住 ⌘，双击网页空白处 | 按住 Ctrl，双击网页空白处 |
| 找回最近关闭的 3 个标签页 | 点击右上角的「后悔药」↶ | 点击右上角的「后悔药」↶ |

也可以点击浏览器工具栏里的 YesSir 图标打开面板。点面板右上角的齿轮，可以更换修饰键、切换中英文、调整主题色，或让深浅外观跟随系统。

## 安装方法

1. [下载 1.5.8 源码压缩包](https://github.com/xujianjun95/YesSir/archive/0aeb1f40e9b0bd1077c48578c91fcc0abf57ec7b.zip)，解压到准备长期保留的文件夹。
2. 在 Chrome 地址栏输入 `chrome://extensions`，打开右上角的「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择直接包含 `manifest.json` 的文件夹。
4. 打开一个普通网页，双击 ⌘ 或 Ctrl 试用。安装前已经打开的网页需要先刷新。Chrome 设置页等受限页面无法显示面板。

## 联网与数据

- **AI 功能**提供每日免费额度，也可以在「设置 → API Key 设置」里填写自己的 DeepSeek 密钥。识别页面和整理分组时，扩展可能将标签页标题、网址等信息发往 YesSir 的 AI 服务或 DeepSeek。
- **网页搜索**会把输入的关键词发送给 Google，以获取搜索建议。
- **使用统计**会向 YesSir 服务上报安装、启动、面板打开和功能使用次数等信息。
