# dsh-lookbook-studio

DeepSeek Harness 图册制作插件：在左侧栏注册入口，点击后进入主面板，导入产品图片、编排文字与字体排版，导出可部署到 Cloudflare Pages 的静态图册。

## 功能

- 侧栏入口 + 主面板（非弹窗），符合 DSH 插件规范
- 导入图片（多选）、缩略图排序（上移/下移/移除）
- 逐图编辑图注、说明文字、替代文本
- 全局排版：标题、引言、眉标、结束页文案，字体风格、标题/说明字号与字距、字重、纸张色、文字色
- 两种导出模板：翻阅式图册（封面/目录/逐页/结束页）、滚动画廊（编辑排版/瀑布流）
- 导出 `lookbook.zip`（`index.html` + `assets/`），可直接用于 Cloudflare Pages Direct Upload
- 图片全程 `object-fit: contain`，不裁切、不压缩、不重采样

## 安装

在 DSH 的 Plugins → Add plugin 里输入本仓库目录的绝对路径，或使用 `plugin_manager` 安装本地目录。

## 使用

1. 左侧栏点击「图册制作」。
2. 导入图片，逐图编辑文案。
3. 右侧调整版式与字体。
4. 点击「导出 ZIP」，下载 `lookbook.zip`。

## 部署

在 Cloudflare Pages 新建项目，选择 **Direct Upload**，上传解压后的文件夹（或直接上传 ZIP）。

## 文件结构

```
index.js             # Host half（无宿主逻辑，UI 全在浏览器端）
client.js            # 侧栏入口、主面板界面、站点与 ZIP 生成
cordis.patch.yml     # bundle patch
package.json         # bundle / dsh.client 声明
locale/zh.json      # 中文元信息
locale/en.json      # 英文元信息
icon.svg            # 插件图标
docs/DETAIL.md      # 详情说明
```
