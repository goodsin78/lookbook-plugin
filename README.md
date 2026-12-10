# dsh-lookbook-studio

DeepSeek Harness 的产品图册插件：左侧栏入口 + 主面板编辑器，拖入图片即生成可翻阅的网页图册，导出可直接上传 Cloudflare Pages 的 ZIP。

## 功能

**所见即所得编辑**

- 中间是 iframe 真实预览（手机尺寸 390×844），渲染的就是最终要导出的那份 HTML：能翻页、能滚、能点开详情
- 预览里的文字可直接点击修改（封面、目录、每套造型、结束页、顶栏）
- 点中某段文字后，右栏显示它的字体、字号、字距、颜色，改动即时生效；切换文本框，右栏跟着切换
- 可把当前文本样式「应用到所有同类」，也可单独重置某一段；底部有一键「恢复默认外观」
- 四套内置模板（羊毛羊绒暖境 / 晴空草木日光 / 褶皱律动高定 / 东京情书时光），在右栏最上方切换：套用会替换配色、字体、字距、圆角、按钮与颗粒质感，已经写好的文案不会被覆盖

**图片**

- 拖拽导入（拖到面板任意位置或预览区都可以）
- 缩略图拖拽排序，第 1 张自动作为封面
- 满版裁切（`object-fit: cover`），封面与内页都是

**产品信息**

- 每套造型：名称、描述、款式信息（可增删的键值对：款号/色彩/面料/版型/设计要点）、详情介绍（≤50 字）
- 款式信息填几项就在页面上显示几项
- 详情介绍只出现在「查看详情」弹窗里；详情为空时按钮不显示

**多图册与草稿**

- 顶部可切换多本图册，「＋ 新建」开新的，「删除」需二次确认
- 图片与文案自动保存到本地 IndexedDB（编辑 300ms 后落盘，切走面板时强制保存）
- 关掉插件面板、刷新页面、重启 DSH 都不会丢
- 旧版单草稿会自动迁移成第一本图册

**导出**

- 「导出 ZIP」下载 `lookbook.zip`：根目录含 `index.html` 与 `assets/`，图片压到长边 1800px，12 张约 3 MB
- 图片全程本地处理，不上传

**一键发布到 Cloudflare Pages**

- 在「发布」面板里连一次账号（Account ID + Pages 编辑权限的 API Token），之后每本图册点一下就能发布
- 每本图册绑定一个 Pages 项目，发布后拿到 `https://<项目名>.pages.dev` 分享链接，可复制、可打开
- 再次发布会更新同一个项目，**分享链接不变**；发布进度与失败原因都在面板里显示
- API Token 只存在本机 DSH 凭据里，不写进草稿、导出的 ZIP 或发布的网页

## 安装

```bash
git clone https://github.com/goodsin78/lookbook-plugin
```

然后在 DSH 的 **Plugins → Add plugin** 选择克隆下来的目录（或用 `plugin_manager` 安装本地目录）。

**不需要 `npm install`，也没有构建步骤。** 插件没有第三方依赖：Cloudflare 需要的
BLAKE3 已经连同 MIT 许可放在 `vendor/noble-hashes/`，克隆下来即可直接启用。

安装后在 Plugins 里启用，左侧栏出现「图册制作」图标，点击进入主面板。

> 如果你在某个旧版本上遇到「装了但启用不了」，多半是当时插件还声明了
> `@noble/hashes` 依赖，而 DSH 安装本地目录时只做链接、不会执行 `npm install`。
> 拉最新代码即可，无需任何额外步骤。

## 发布到 Cloudflare Pages

1. 在 Cloudflare 控制台右侧复制 **Account ID**。
2. 打开 **Account API tokens** 新建自定义令牌，权限选 **Cloudflare Pages : Edit**。
3. 插件右上方点「发布」，填入这两项并保存。
4. 填一个项目名（会成为网址前缀），点「发布」。

首次发布会新建 Pages 项目；之后是更新同一个项目。发布会把图册**公开到互联网**，任何拿到链接的人都能打开。若 cloudflare 账号里已有同名项目，插件不会默默覆盖，需要你确认后才会复用。

不用一键发布时，仍可手工走 **Direct Upload**：新建项目选 Direct Upload，上传 ZIP 解压后的文件夹，无需构建。

## 文件结构

```
index.js                 # Host half：注册 /lookbook/api、凭据与发布任务
client.js                # 侧栏入口、主面板、成品模板、ZIP 生成、发布界面
cloudflare.js            # Pages Direct Upload 客户端、输入校验、Wrangler 同款资源哈希
cloudflare-service.js    # 凭据记录、项目绑定、发布任务与轮询
cloudflare-http.js       # 已认证的 JSON 路由
cloudflare-tool.js       # 给 agent 用的 lookbook_cloudflare 工具
cordis.patch.yml         # bundle patch
package.json             # bundle / dsh.client 声明
locale/zh.json           # 中文元信息
locale/en.json           # 英文元信息
icon.svg                 # 插件图标
docs/DETAIL.md           # 插件详情页
tests/                   # Host 侧测试（node --test "tests/*.test.mjs"）
```

## 已知限制

- 草稿存在浏览器本地，换浏览器或换机器不会同步
- 预览 iframe 与 DSH 同源，因此不使用 sandbox 隔离
- 发布任务记录只在内存里，重启 DSH 后看不到上一次的进度（项目绑定与分享链接仍保存在草稿中）
- 发布需要本机联网；图片总量上限 40 MiB、单个文件 16 MiB、最多 80 个文件
