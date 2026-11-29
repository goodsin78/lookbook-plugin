# dsh-lookbook-studio

DeepSeek Harness 的产品图册插件：左侧栏入口 + 主面板编辑器，拖入图片即生成可翻阅的网页图册，导出可直接上传 Cloudflare Pages 的 ZIP。

## 功能

**所见即所得编辑**

- 中间是 iframe 真实预览，渲染的就是最终要导出的那份 HTML：能翻页、能滚、能点开详情
- 预览里的文字可直接点击修改（封面标题、引言、眉标、目录、每套造型的名称与描述、结束页、联系方式），改完即回写
- 右侧调字体、字号、字距、文字色、纸张色、强调色，预览即时生效且不重建页面

**图片**

- 拖拽导入（拖到面板任意位置或预览区都可以）
- 缩略图拖拽排序，第 1 张自动作为封面
- 满版裁切（`object-fit: cover`），封面与内页都是

**产品信息**

- 每套造型：名称、描述、款式信息（可增删的键值对）、详情介绍（≤50 字）
- 款式信息填几项就在页面上显示几项
- 详情介绍只出现在「查看详情」弹窗里；详情为空时按钮不显示

**多图册与草稿**

- 顶部可切换多本图册，「＋ 新建」开新的，「删除」需二次确认
- 图片与文案自动保存到本地 IndexedDB（编辑 300ms 后落盘，切走面板时强制保存）
- 关掉插件面板、刷新页面、重启 DSH 都不会丢
- 旧版单草稿会自动迁移成第一本图册

**导出**

- 「导出 ZIP」下载 `lookbook.zip`：根目录含 `index.html` 与 `assets/`
- 「在浏览器中打开」用 blob 地址新开一页看独立效果
- 图片全程本地处理，不上传

## 安装

在 DSH 的 Plugins → Add plugin 选择本仓库目录，或用 `plugin_manager` 安装本地目录。

安装后左侧栏出现「图册制作」图标，点击进入主面板。

## 部署到 Cloudflare Pages

新建项目选 **Direct Upload**，上传 ZIP 解压后的文件夹即可，无需构建。

## 文件结构

```
index.js             # Host half（无宿主逻辑，界面全在浏览器端）
client.js            # 侧栏入口、主面板、成品模板、ZIP 生成
cordis.patch.yml     # bundle patch
package.json         # bundle / dsh.client 声明
locale/zh.json       # 中文元信息
locale/en.json       # 英文元信息
icon.svg             # 插件图标
docs/DETAIL.md       # 插件详情页
```

## 已知限制

- 草稿存在浏览器本地，换浏览器或换机器不会同步
- 预览 iframe 与 DSH 同源，因此不使用 sandbox 隔离
