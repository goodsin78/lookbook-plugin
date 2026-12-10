window.__ModuleLoader__.load({
  id: '@goodsin78/dsh-lookbook-studio',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState } = React;

    /* ------------------------------------------------------------------ */
    /* 文案字典                                                            */
    /* ------------------------------------------------------------------ */
    const dictionaries = {
      zh: {
        launcher: '图册制作',
        subtitle: '拖入图片，立即生成可翻阅的产品图册',
        drop: '把图片拖到这里，或点击选择（可多选，支持整个文件夹）',
        dropActive: '松开即可导入',
        coverTip: '封面使用第 1 张图并满版裁切；如构图不合适，可在下方调整图片顺序。',
        order: '图片顺序',
        selected: '当前图片',
        lookName: '名称',
        lookNote: '描述',
        specs: '款式信息',
        detail: '详情介绍',
        detailHint: '最多 50 字，只显示在「查看详情」弹窗里',
        detailBtn: '查看详情',
        addSpec: '添加一项',
        specKey: '项目',
        specValue: '内容',
        removeLook: '移除',
        styleTitle: '外观',
        fontTitle: '标题字体',
        fontBody: '正文字体',
        titleSize: '标题字号',
        titleTracking: '标题字距',
        ink: '文字颜色',
        paper: '纸张颜色',
        accent: '强调色',
        copy: '文案',
        bookletTitle: '图册标题',
        bookletSub: '副标题',
        eyebrow: '眉标',
        tocTitle: '目录标题',
        tocDesc: '目录说明',
        closingTitle: '结束页标题',
        closingDesc: '结束页说明',
        contact: '联系方式（每行一条）',
        brand: '顶栏文字',
        preview: '手机预览',
        openBrowser: '在浏览器中打开',
        export: '导出 ZIP',
        exporting: '正在导出…',
        exported: '已下载 lookbook.zip：解压后上传到 Cloudflare Pages。',
        needPhotos: '请先拖入至少一张图片。',
        popupBlocked: '浏览器拦截了新窗口，请允许弹窗后重试，或直接导出 ZIP。',
        hint: '预览里的文字可以直接点击修改。',
        newBook: '＋ 新建',
        newBookTitle: '新图册名称',
        newBookPlaceholder: '例如：2026 春夏图册',
        newBookEmpty: '不填则先用「新建图册」',
        createBook: '创建',
        cancelBook: '取消',
        bookCreated: '已新建图册',
        pickFiles: '选择图片',
        pickFolder: '选择文件夹',
        tooManyPhotos: '这本图册有 {count} 个文件，一次最多发布 {max} 个。删掉一些图片再发布。',
        publishCount: '当前 {count} 张图 · 上限 {max} 张',
        publishSizeHint: '图片会压到长边 1800px 再上传，一次发布的总量上限约 40 MB。',
        look: 'LOOK',
        cover: '封面',
        toc: '目录',
        end: '结束页',
        publishOpen: '发布到 Cloudflare Pages',
        publishSubtitle: '连接一次账号，之后每本图册都能一键发布并拿到分享链接。',
        publishConnected: '已连接',
        publishDisconnected: '未连接',
        publishLoading: '正在读取连接状态…',
        accountId: 'Account ID',
        accountIdPlaceholder: 'Cloudflare 控制台右侧的 Account ID',
        apiToken: 'API Token',
        tokenPlaceholder: '权限选 Cloudflare Pages: Edit',
        tokenSavedPlaceholder: '已保存；留空使用已保存的 Token',
        save: '保存',
        test: '测试连接',
        disconnect: '断开',
        saving: '正在保存…',
        testing: '正在测试…',
        disconnecting: '正在断开…',
        connectionSaved: '已保存并验证连接，Token 已从输入框清除。',
        connectionExists: '本机已保存连接记录；填入 Token 可重新校验。',
        disconnected: '已断开，本机不再保存这个账号的 Token。',
        tokenNote: 'Token 只保存在本机 DSH 凭据里，不会写进浏览器草稿，也不会出现在分享的网页中。',
        accountChanged: '账号已更换：之前绑定的项目需要重新确认后再发布。',
        projectName: 'Pages 项目名',
        projectNamePlaceholder: '例如 my-lookbook',
        projectNameHint: '项目名会成为 https://<项目名>.pages.dev；只能用小写字母、数字和连字符。',
        publishPublic: '发布会把图册公开到互联网：任何拿到链接的人都能打开。图片只在你点击发布后，经本机发送到你的 Cloudflare 账号。',
        publish: '发布',
        updatePublish: '更新发布',
        publishing: '正在发布…',
        preparing: '正在准备图册文件…',
        uploading: '正在上传并发布…',
        needConnection: '请先填写 Account ID 和 API Token 并保存连接。',
        needProjectName: '请填写合法的 Pages 项目名（小写字母、数字、连字符）。',
        needPhotosPublish: '请先拖入至少一张图片。',
        conflictTitle: '项目名已被占用',
        conflictBody: 'Cloudflare 上已经有名为「{name}」的项目。勾选下方选项才会复用它，并覆盖其中的文件。',
        reuse: '我确认复用并覆盖这个已有项目',
        reusePublish: '确认复用并发布',
        stageQueued: '排队中',
        stageValidating: '正在校验文件',
        stageHashing: '正在计算文件指纹',
        stageUploading: '正在上传文件',
        stageCreating: '正在创建项目',
        stageDeploying: '正在部署',
        stageDone: '发布完成',
        stageFailed: '发布失败',
        jobStarted: '已开始发布…',
        jobResume: '已恢复上次未完成的发布。',
        jobOtherBook: '正在发布「{name}」，完成后会自动记录到对应的图册。',
        jobFailed: '发布失败：{message}',
        published: '发布成功，分享链接已生成。',
        lastPublished: '上次发布的链接',
        boundTo: '已绑定项目：{name}',
        copyUrl: '复制链接',
        copied: '链接已复制',
        copyFailed: '复制失败，请手动选中链接复制。',
        openUrl: '打开',
        switchLocked: '发布进行中，完成前不能切换或删除图册。',
        sessionExpired: '连接已过期，请刷新页面后重试。',
        serviceUnavailable: '连接不上本机发布服务，请确认插件已更新。',
        errInvalidRequest: '请求无效，请重试。',
        errAccountId: 'Account ID 格式不正确。',
        errToken: 'Token 无效或缺少 Cloudflare Pages: Edit 权限。',
        errCredentials: 'Cloudflare 没有接受这组账号和 Token。',
        errUnreachable: '无法连接 Cloudflare，请检查网络后重试。',
        errNotConnected: '请先保存连接。',
        errProjectName: '项目名不合法：只能用小写字母、数字和连字符。',
        errJobNotFound: '发布任务已失效，请重新发布。',
        errDeployInProgress: '已有一本图册正在发布，请等它完成。',
        errTooLarge: '图册文件超过单次上传上限（40 MB），请减少图片或先压缩。',
        errUnsupportedFile: '图册里包含不支持上传的文件类型。',
        errInvalidPath: '图册文件名不合法，请重新导入图片后重试。',
        compressing: '正在压缩图片',
        packing: '正在打包'
      },
      en: {
        launcher: 'Lookbook studio',
        subtitle: 'Drop images in to build a flip-through product lookbook',
        drop: 'Drop images here, or click to choose (multi-select and whole folders work)',
        dropActive: 'Release to import',
        coverTip: 'The cover uses image 1 and crops it to fill. Reorder the images below if the crop cuts the subject.',
        order: 'Image order',
        selected: 'Selected image',
        lookName: 'Name',
        lookNote: 'Description',
        specs: 'Product specs',
        detail: 'Details',
        detailHint: 'Up to 50 characters, shown inside the detail dialog only',
        detailBtn: 'View details',
        addSpec: 'Add row',
        specKey: 'Label',
        specValue: 'Value',
        removeLook: 'Remove',
        styleTitle: 'Appearance',
        fontTitle: 'Title font',
        fontBody: 'Body font',
        titleSize: 'Title size',
        titleTracking: 'Title tracking',
        ink: 'Text color',
        paper: 'Paper color',
        accent: 'Accent color',
        copy: 'Copy',
        bookletTitle: 'Booklet title',
        bookletSub: 'Subtitle',
        eyebrow: 'Eyebrow',
        tocTitle: 'Contents title',
        tocDesc: 'Contents note',
        closingTitle: 'Closing title',
        closingDesc: 'Closing note',
        contact: 'Contact lines',
        brand: 'Top bar text',
        preview: 'Mobile preview',
        openBrowser: 'Open in browser',
        export: 'Export ZIP',
        exporting: 'Exporting…',
        exported: 'lookbook.zip downloaded. Extract and upload to Cloudflare Pages.',
        needPhotos: 'Drop at least one image first.',
        popupBlocked: 'The browser blocked the new window. Allow pop-ups and retry, or export the ZIP instead.',
        hint: 'Click any text in the preview to edit it.',
        newBook: '＋ New',
        newBookTitle: 'New lookbook name',
        newBookPlaceholder: 'For example: Spring 2026',
        newBookEmpty: 'Leave it empty to start with “New lookbook”',
        createBook: 'Create',
        cancelBook: 'Cancel',
        bookCreated: 'Lookbook created',
        pickFiles: 'Choose images',
        pickFolder: 'Choose folder',
        tooManyPhotos: 'This lookbook contains {count} files; one publish allows at most {max}. Remove some images and publish again.',
        publishCount: '{count} images now · limit {max}',
        publishSizeHint: 'Images are compressed to a 1800px long edge before upload; one publish is capped at about 40 MB.',
        look: 'LOOK',
        cover: 'Cover',
        toc: 'Contents',
        end: 'End',
        publishOpen: 'Publish to Cloudflare Pages',
        publishSubtitle: 'Connect an account once, then publish each lookbook in one click and get a share link.',
        publishConnected: 'Connected',
        publishDisconnected: 'Not connected',
        publishLoading: 'Reading connection state…',
        accountId: 'Account ID',
        accountIdPlaceholder: 'The Account ID shown in the Cloudflare dashboard',
        apiToken: 'API token',
        tokenPlaceholder: 'Scope: Cloudflare Pages: Edit',
        tokenSavedPlaceholder: 'Saved; leave blank to use the saved token',
        save: 'Save',
        test: 'Test connection',
        disconnect: 'Disconnect',
        saving: 'Saving…',
        testing: 'Testing…',
        disconnecting: 'Disconnecting…',
        connectionSaved: 'Connection saved and verified. The token was cleared from the field.',
        connectionExists: 'A connection is saved on this machine; enter a token to verify it again.',
        disconnected: 'Disconnected. The token is no longer stored on this machine.',
        tokenNote: 'The token is stored only in local DSH credentials. It is never written into browser drafts or the published page.',
        accountChanged: 'The account changed: the previously bound project needs to be confirmed again before publishing.',
        projectName: 'Pages project name',
        projectNamePlaceholder: 'for example my-lookbook',
        projectNameHint: 'The name becomes https://<project-name>.pages.dev; lowercase letters, digits and hyphens only.',
        publishPublic: 'Publishing makes the lookbook public on the internet: anyone with the link can open it. Images are sent from this machine to your Cloudflare account only when you click publish.',
        publish: 'Publish',
        updatePublish: 'Update',
        publishing: 'Publishing…',
        preparing: 'Preparing lookbook files…',
        uploading: 'Uploading and publishing…',
        needConnection: 'Enter an Account ID and API token and save the connection first.',
        needProjectName: 'Enter a valid Pages project name (lowercase letters, digits, hyphens).',
        needPhotosPublish: 'Add at least one image first.',
        conflictTitle: 'Project name already exists',
        conflictBody: 'A project named "{name}" already exists on Cloudflare. Tick the option below to reuse it and overwrite its files.',
        reuse: 'I understand this reuses and overwrites the existing project',
        reusePublish: 'Reuse and publish',
        stageQueued: 'Queued',
        stageValidating: 'Validating files',
        stageHashing: 'Hashing files',
        stageUploading: 'Uploading files',
        stageCreating: 'Creating project',
        stageDeploying: 'Deploying',
        stageDone: 'Published',
        stageFailed: 'Publish failed',
        jobStarted: 'Publishing started…',
        jobResume: 'Resumed the unfinished publish from last time.',
        jobOtherBook: 'Publishing "{name}"; the result will be recorded on its own lookbook.',
        jobFailed: 'Publish failed: {message}',
        published: 'Published successfully. The share link is ready.',
        lastPublished: 'Last published link',
        boundTo: 'Bound project: {name}',
        copyUrl: 'Copy link',
        copied: 'Link copied',
        copyFailed: 'Could not copy; select the link and copy it manually.',
        openUrl: 'Open',
        switchLocked: 'A publish is in progress; lookbooks cannot be switched or deleted until it finishes.',
        sessionExpired: 'The connection expired. Refresh the page and try again.',
        serviceUnavailable: 'Could not reach the local publishing service. Check that the plugin is up to date.',
        errInvalidRequest: 'The request was invalid. Try again.',
        errAccountId: 'The Account ID format is invalid.',
        errToken: 'The token is invalid or lacks the Cloudflare Pages: Edit permission.',
        errCredentials: 'Cloudflare did not accept this account and token.',
        errUnreachable: 'Could not reach Cloudflare. Check the network and try again.',
        errNotConnected: 'Save a connection first.',
        errProjectName: 'Invalid project name: use lowercase letters, digits and hyphens only.',
        errJobNotFound: 'This publishing job is no longer available. Publish again.',
        errDeployInProgress: 'Another lookbook is publishing. Wait for it to finish.',
        errTooLarge: 'The lookbook exceeds the 40 MB upload limit. Remove images or compress them first.',
        errUnsupportedFile: 'The lookbook contains an unsupported file type.',
        errInvalidPath: 'The lookbook contains an invalid file name. Re-import the images and try again.',
        compressing: 'Compressing image',
        packing: 'Packing'
      }
    };

    /* ------------------------------------------------------------------ */
    /* 工具                                                                */
    /* ------------------------------------------------------------------ */
    const pad2 = n => String(n).padStart(2, '0');

    function esc(value) {
      return String(value == null ? '' : value).replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
    }

    // 多行文本：先转义，再把换行变成 <br>
    function escLines(value) {
      return esc(value).split('\n').map(line => line).join('<br>');
    }

    function safeName(index, fileName) {
      const match = String(fileName || '').match(/\.[^.]+$/);
      let ext = match ? match[0].toLowerCase() : '.jpg';
      if (!/^\.(jpe?g|png|webp|gif|bmp|avif)$/.test(ext)) ext = '.jpg';
      return `look-${pad2(index + 1)}${ext}`;
    }

    /* ------------------------------------------------------------------ */
    /* 发布辅助                                                            */
    /* ------------------------------------------------------------------ */
    const PROJECT_NAME_RE = /^[a-z0-9](?:[a-z0-9-]{0,56}[a-z0-9])?$/;

    // 与 Host 侧 LIMITS.maxFiles 对齐：一次部署最多 80 个文件，index.html 占掉一个。
    const PUBLISH_MAX_FILES = 80;
    const PUBLISH_MAX_PHOTOS = PUBLISH_MAX_FILES - 1;

    const STAGE_KEYS = {
      queued: 'stageQueued',
      validating: 'stageValidating',
      hashing: 'stageHashing',
      uploading: 'stageUploading',
      creating: 'stageCreating',
      deploying: 'stageDeploying',
      done: 'stageDone',
      failed: 'stageFailed'
    };

    function fillText(template, values) {
      return String(template == null ? '' : template).replace(/\{(\w+)\}/g, (match, key) => (
        values && values[key] != null ? String(values[key]) : ''
      ));
    }

    // Pages 项目名只能是小写字母、数字和连字符；把用户输入或图册标题规范化。
    function projectSlug(value) {
      return String(value || '')
        .toLowerCase()
        .trim()
        .replace(/[\s_]+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-+/, '')
        .slice(0, 58)
        .replace(/-+$/, '');
    }

    // 中文标题会被 projectSlug 清空；给每本图册一个稳定的 ASCII 兜底项目名，
    // 这样不填也能直接发布，用户仍可在输入框里改成自己想要的。
    function fallbackProjectName(bookId) {
      const tail = String(bookId || '').toLowerCase().replace(/[^a-z0-9]/g, '').slice(-6);
      return 'lookbook-' + (tail || 'site');
    }

    function bytesToBase64(bytes) {
      let binary = '';
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      }
      return btoa(binary);
    }

    function normalizeJob(raw) {
      if (!raw || typeof raw !== 'object') return null;
      const status = String(raw.status || '').toLowerCase();
      return {
        id: String(raw.id || ''),
        status: status === 'completed' ? 'success' : status,
        stage: String(raw.stage || ''),
        progress: Math.max(0, Math.min(100, Math.round(Number(raw.progress) || 0))),
        message: String(raw.message || ''),
        projectName: String(raw.projectName || ''),
        accountId: String(raw.accountId || ''),
        url: raw.url ? String(raw.url) : '',
        deploymentUrl: raw.deploymentUrl ? String(raw.deploymentUrl) : '',
        error: raw.error ? String(raw.error) : '',
        errorCode: raw.errorCode ? String(raw.errorCode) : '',
        reused: !!raw.reused,
        createdAt: raw.createdAt || '',
        updatedAt: raw.updatedAt || ''
      };
    }

    // 发布接口是本机 Host 注册的精确路由（Host 侧用 ctx.connection.fetch.register）。
    // 浏览器用同源 Cookie 认证访问；Token 只在 configure 请求体里出现，不落本地。
    function createLookbookApi() {
      const request = async (path, init) => {
        const options = { credentials: 'same-origin', cache: 'no-store', ...(init || {}) };
        if (options.body) {
          options.headers = { 'content-type': 'application/json', ...(options.headers || {}) };
        }
        let response;
        try {
          response = await fetch('/lookbook/api/' + path, options);
        } catch (error) {
          throw Object.assign(new Error('network'), { code: 'network' });
        }
        let payload = null;
        try { payload = await response.json(); } catch (error) { payload = null; }
        if (response.status === 401 || response.status === 403) {
          throw Object.assign(new Error('unauthorized'), { code: 'unauthorized', status: response.status });
        }
        if (!response.ok || (payload && payload.ok === false)) {
          const detail = (payload && payload.error) || {};
          throw Object.assign(new Error(detail.message || ('HTTP ' + response.status)), {
            code: detail.code || ('http-' + response.status),
            status: response.status,
            details: detail
          });
        }
        return payload || {};
      };
      return {
        state: () => request('state'),
        configure: (accountId, token) => request('configure', { method: 'POST', body: JSON.stringify({ accountId, token }) }),
        disconnect: () => request('disconnect', { method: 'POST' }),
        deploy: payload => request('deploy', { method: 'POST', body: JSON.stringify(payload) }),
        job: id => request('job?id=' + encodeURIComponent(id))
      };
    }

    // 系统字体栈：不内嵌字体文件，靠各平台已有字体，跨设备会有回退差异
    const FONT_STACKS = {
      serif: 'Georgia,"Songti SC","SimSun","Noto Serif SC",serif',
      sans: '"PingFang SC","Microsoft YaHei","Noto Sans SC",Arial,sans-serif',
      kai: '"Kaiti SC",KaiTi,STKaiti,"Kaiti TC",serif',
      fangsong: 'FangSong,STFangsong,"Fangsong SC",serif',
      round: '"Yuanti SC","YouYuan","幼圆","Hiragino Sans GB",sans-serif',
      westSerif: 'Georgia,"Times New Roman",Times,serif',
      westSans: '"Helvetica Neue",Helvetica,Arial,sans-serif',
      mono: 'ui-monospace,"SF Mono",Consolas,"Courier New",monospace'
    };

    const FONT_OPTIONS = [
      ['sans', '黑体（现代）'],
      ['serif', '宋体（杂志）'],
      ['kai', '楷体（文艺）'],
      ['fangsong', '仿宋（古典）'],
      ['round', '圆体（亲和）'],
      ['westSerif', '西文衬线'],
      ['westSans', '西文无衬线'],
      ['mono', '等宽']
    ];

    // 模板预设：来自设计交付参数表，套用时只覆盖外观，文案仅在未改动时替换
    const TEMPLATES = [
      {
        id: 'cashmere',
        name: '羊毛羊绒暖境',
        scene: '秋冬羊毛 / 羊绒针织 / 呢料大衣',
        ink: '#261c16',
        paper: '#f4ede2',
        accent: '#964f27',
        muted: '#6f6157',
        paperDeep: '#e6dac9',
        backdrop: '#cfc0ae',
        fontTitle: 'serif',
        fontBody: 'sans',
        grain: 0.26,
        titleWeight: 400,
        titleTracking: 0.04,
        labelTracking: 0.2,
        coverShade: 0.55,
        coverText: '#fbf7f0',
        radiusCard: 0,
        radiusButton: 999,
        radiusDialog: 2,
        buttonStyle: 'outline',
        buttonColor: '#261c16',
        headingSize: 56,
        copy: {
          title: '羊毛羊绒暖境',
          subtitle: '以温润毛羽与柔和光影，记录秋冬贴肤的柔软与克制。',
          eyebrow: 'Wool & Cashmere / AW',
          tocTitle: '本季选辑',
          tocDesc: '点击缩略图跳转对应造型，查看羊毛羊绒成分、克重与版型说明。',
          closingTitle: '柔软长存\n温暖相伴',
          closingDesc: '支持样衣预约、色卡核对与批量订货咨询，期待与您沟通。',
          contact: '品牌名称 / WOOL ATELIER\n微信：待补充　电话：待补充　网站：待补充',
          brand: 'Lookbook / Cashmere'
        }
      },
      {
        id: 'sunny',
        name: '晴空草木日光',
        scene: '春夏棉麻 / 小清新日常 / 阳光度假',
        ink: '#18312a',
        paper: '#fbf8f1',
        accent: '#d45b22',
        muted: '#556c65',
        paperDeep: '#efe7d6',
        backdrop: '#e5d5b5',
        fontTitle: 'round',
        fontBody: 'sans',
        grain: 0.1,
        titleWeight: 400,
        titleTracking: 0.06,
        labelTracking: 0.2,
        coverShade: 0.52,
        coverText: '#fffdf8',
        radiusCard: 6,
        radiusButton: 999,
        radiusDialog: 10,
        buttonStyle: 'solid',
        buttonColor: '#d45b22',
        headingSize: 54,
        copy: {
          title: '晴空草木日光',
          subtitle: '把清风、绿意与明媚午阳穿在身上，每一套都轻盈自在。',
          eyebrow: 'Sun & Breeze / SS',
          tocTitle: '夏日选辑',
          tocDesc: '轻点缩略图切换造型，点击单品可查看透气面料、尺码与搭配建议。',
          closingTitle: '追着阳光\n自在出发',
          closingDesc: '欢迎选购本季新款、获取尺码表或洽谈门店陈列与合作。',
          contact: '品牌名称 / SUNNY STUDIO\n微信：待补充　电话：待补充　网站：待补充',
          brand: 'Lookbook / Sun & Breeze'
        }
      },
      {
        id: 'pleats',
        name: '褶皱律动高定',
        scene: '高级定制 / 结构剪裁 / 褶皱工艺',
        ink: '#111111',
        paper: '#f5f5f3',
        accent: '#3b5266',
        muted: '#5c6066',
        paperDeep: '#e6e6e2',
        backdrop: '#d6d8da',
        fontTitle: 'sans',
        fontBody: 'sans',
        grain: 0.06,
        titleWeight: 500,
        titleTracking: 0.02,
        labelTracking: 0.24,
        coverShade: 0.55,
        coverText: '#ffffff',
        radiusCard: 0,
        radiusButton: 0,
        radiusDialog: 0,
        buttonStyle: 'outline',
        buttonColor: '#111111',
        headingSize: 60,
        copy: {
          title: '褶皱律动',
          subtitle: '以线条折叠释放身体空间，在静与动之间建立独立而纯粹的廓形。',
          eyebrow: 'Pleats & Form / Couture',
          tocTitle: '结构目录',
          tocDesc: '点击缩略图检视单品廓形与工艺说明，支持按身形与定制需求沟通。',
          closingTitle: '形随身动\n自成一格',
          closingDesc: '提供高级定制预约、工艺样片鉴赏与私人造型咨询。',
          contact: '品牌名称 / FORM ATELIER\n微信：待补充　电话：待补充　网站：待补充',
          brand: 'Atelier / Pleats'
        }
      },
      {
        id: 'reverie',
        name: '东京情书时光',
        scene: '高级定制 / 复古都市 / 知性女装',
        ink: '#2b211d',
        paper: '#f7f2ea',
        accent: '#8f4332',
        muted: '#6e5e56',
        paperDeep: '#eae1d3',
        backdrop: '#dfd3c3',
        fontTitle: 'serif',
        fontBody: 'sans',
        grain: 0.22,
        titleWeight: 400,
        titleTracking: 0.08,
        labelTracking: 0.22,
        coverShade: 0.54,
        coverText: '#fcf8f2',
        radiusCard: 4,
        radiusButton: 12,
        radiusDialog: 6,
        buttonStyle: 'outline',
        buttonColor: '#8f4332',
        headingSize: 56,
        copy: {
          title: '东京情书时光',
          subtitle: '像胶片里的黄昏与街角咖啡馆，温柔却坚定地描绘现代女性气质。',
          eyebrow: 'Tokyo Reverie / Couture',
          tocTitle: '篇章选辑',
          tocDesc: '挑选心仪造型查看剪裁、面料与定制细节，每套均支持一对一沟通。',
          closingTitle: '温柔有力\n隽永如初',
          closingDesc: '欢迎预约私人试装、面料选样与高定工期咨询，静候您的光临。',
          contact: '品牌名称 / REVERIE COUTURE\n微信：待补充　电话：待补充　网站：待补充',
          brand: 'Atelier / Tokyo 90s'
        }
      }
    ];

    const TEMPLATE_KEYS = ['ink', 'paper', 'accent', 'muted', 'paperDeep', 'backdrop', 'fontTitle', 'fontBody', 'grain', 'titleWeight', 'titleTracking', 'labelTracking', 'coverShade', 'coverText', 'radiusCard', 'radiusButton', 'radiusDialog', 'buttonStyle', 'buttonColor', 'headingSize'];

    const fontStack = key => FONT_STACKS[key] || FONT_STACKS.serif;

    const SPEC_LABELS_ZH = ['款号', '色彩', '面料', '版型', '设计要点'];

    // 预览固定按手机尺寸渲染（微信里打开的场景）
    const PHONE_W = 390;
    const PHONE_H = 844;

    function blankSpecs(labels) {
      return labels.map(label => [label, '']);
    }

    const DEFAULT_CONFIG = {
      title: '新品图册',
      subtitle: '一份可分享、可翻阅的产品图册。',
      eyebrow: 'Product Lookbook',
      tocTitle: '本季选辑',
      tocDesc: '点击缩略图直接前往相应 Look。',
      tocStat: '',
      closingTitle: '让照片\n继续说话',
      closingDesc: '此处替换为品牌介绍、订货方式或门店信息。',
      contact: '品牌名称 / BRAND NAME\n微信：待补充　电话：待补充　网站：待补充',
      brand: 'Lookbook',
      hint: '左右滑动或点击箭头翻页',
      fontTitle: 'serif',
      fontBody: 'sans',
      titleSize: 94,
      titleTracking: 0.04,
      ink: '#281d17',
      paper: '#f3eee5',
      accent: '#a95f35',
      textStyles: {},
      // 模板参数：留空表示沿用内置默认，旧草稿外观不变
      templateId: '',
      paperDeep: '',
      muted: '',
      backdrop: '',
      grain: '',
      titleWeight: '',
      labelTracking: '',
      headingSize: '',
      radiusCard: '',
      radiusButton: '',
      radiusDialog: '',
      buttonStyle: 'outline',
      buttonColor: '',
      coverShade: '',
      coverText: ''
    };

    const hexToRgb = hex => {
      const raw = String(hex || '').replace('#', '').trim();
      const full = raw.length === 3 ? raw.split('').map(ch => ch + ch).join('') : raw;
      if (!/^[0-9a-f]{6}$/i.test(full)) return '35,24,18';
      const num = parseInt(full, 16);
      return [(num >> 16) & 255, (num >> 8) & 255, num & 255].join(',');
    };

    // 把配置翻译成 CSS 变量；空值跳过，让内置默认生效
    function themeVars(c) {
      const vars = [
        ['--ink', c.ink],
        ['--paper', c.paper],
        ['--accent', c.accent],
        ['--font-title', fontStack(c.fontTitle)],
        ['--font-body', fontStack(c.fontBody)],
        ['--title-size', (Number(c.titleSize) || 94) + 'px'],
        ['--title-track', (c.titleTracking === '' || c.titleTracking === undefined ? 0.04 : Number(c.titleTracking)) + 'em']
      ];
      const add = (name, value) => {
        if (value === '' || value === null || value === undefined) return;
        vars.push([name, String(value)]);
      };
      add('--paper-deep', c.paperDeep);
      add('--muted', c.muted);
      add('--backdrop', c.backdrop);
      add('--grain', c.grain);
      add('--title-weight', c.titleWeight);
      add('--label-track', c.labelTracking === '' ? '' : Number(c.labelTracking) + 'em');
      add('--heading-size', c.headingSize === '' ? '' : (Number(c.headingSize) || 56) + 'px');
      add('--radius-card', c.radiusCard === '' ? '' : (Number(c.radiusCard) || 0) + 'px');
      add('--radius-button', c.radiusButton === '' ? '' : (Number(c.radiusButton) || 0) + 'px');
      add('--radius-dialog', c.radiusDialog === '' ? '' : (Number(c.radiusDialog) || 0) + 'px');
      add('--cover-text', c.coverText);
      if (c.coverShade !== '' && c.coverShade !== undefined) {
        add('--cover-shade-alpha', Number(c.coverShade));
        add('--cover-shade-rgb', hexToRgb(c.ink));
      }
      if (c.buttonColor) {
        const solid = c.buttonStyle === 'solid';
        add('--btn-line', c.buttonColor);
        add('--btn-bg', solid ? c.buttonColor : 'transparent');
        add('--btn-fg', solid ? '#ffffff' : c.buttonColor);
        add('--btn-bg-hover', solid ? 'color-mix(in srgb,' + c.buttonColor + ' 82%,#000)' : c.buttonColor);
        add('--btn-fg-hover', solid ? '#ffffff' : c.paper);
      }
      return vars;
    };

    /* ------------------------------------------------------------------ */
    /* 成品样式（复刻 cloudflare-pages-upload 样张）                        */
    /* ------------------------------------------------------------------ */
    const siteCss = [
      ':root{--ink:#281d17;--paper:#f3eee5;--accent:#a95f35;',
      '--paper-deep:#e7ddd0;--paper-deep:color-mix(in srgb,var(--paper) 86%,var(--ink));',
      '--muted:#75675d;--muted:color-mix(in srgb,var(--ink) 62%,var(--paper));',
      '--line:rgba(40,29,23,.16);--line:color-mix(in srgb,var(--ink) 16%,transparent);',
      '--shadow:0 25px 70px rgba(63,42,28,.20);--shadow:0 25px 70px color-mix(in srgb,var(--ink) 20%,transparent);',
      '--backdrop:#cbbdad;--backdrop:color-mix(in srgb,var(--paper) 58%,#6b5a49);',
      '--font-title:Georgia,"Songti SC","Noto Serif SC",serif;',
      '--font-body:"Noto Sans SC","Microsoft YaHei",Arial,sans-serif;',
      '--title-size:94px;--title-track:.04em;',
      '--grain:.28;--title-weight:400;--heading-size:56px;--label-track:.2em;',
      '--radius-card:0px;--radius-button:999px;--radius-dialog:2px;',
      '--btn-line:var(--ink);--btn-bg:transparent;--btn-fg:var(--ink);--btn-bg-hover:var(--ink);--btn-fg-hover:var(--paper);',
      '--cover-text:#f9f4ed;--cover-shade-rgb:35,24,18;--cover-shade-alpha:.7}',
      '*{box-sizing:border-box}html,body{height:100%;margin:0}',
      'body{background:var(--backdrop);color:var(--ink);font-family:var(--font-body);overflow:hidden}',
      'button{font:inherit;color:inherit;cursor:pointer}',
      '.app{height:100%;display:grid;grid-template-columns:minmax(0,1fr);place-items:center;padding:clamp(10px,2vw,28px)}',
      '.book-shell{position:relative;width:min(100%,1320px);min-width:0;height:min(94vh,830px);min-height:530px;border-radius:6px;box-shadow:var(--shadow);overflow:hidden;background:var(--paper);isolation:isolate}',
      '.grain{position:absolute;inset:0;opacity:var(--grain);pointer-events:none;z-index:8;background-image:radial-gradient(rgba(55,37,25,.18) .55px,transparent .7px);background-size:5px 5px;mix-blend-mode:multiply}',
      '.page{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;background:var(--paper);visibility:hidden;opacity:0;transform:translateX(20px);transition:opacity .32s ease,transform .46s cubic-bezier(.2,.7,.2,1),visibility 0s linear .46s;z-index:1}',
      '.page.active{visibility:visible;opacity:1;transform:none;transition-delay:0s;z-index:2}',
      '.page.leaving{visibility:visible;opacity:0;transform:translateX(-36px);z-index:3;transition-delay:0s}',
      '.page::after{content:"";position:absolute;top:0;bottom:0;left:50%;width:1px;background:linear-gradient(180deg,transparent,rgba(45,30,20,.2) 10%,rgba(45,30,20,.08) 90%,transparent);box-shadow:7px 0 17px rgba(50,29,15,.07);z-index:3}',
      '.cover{display:flex;align-items:flex-end;padding:clamp(28px,5vw,76px);padding-bottom:calc(clamp(28px,5vw,76px) + 56px);color:var(--cover-text);',
      'background-image:linear-gradient(100deg,rgba(var(--cover-shade-rgb),var(--cover-shade-alpha)) 0%,rgba(var(--cover-shade-rgb),calc(var(--cover-shade-alpha) * .25)) 55%,rgba(var(--cover-shade-rgb),0) 82%),var(--cover-image);',
      'background-position:center,center 35%;background-size:cover,cover;background-repeat:no-repeat}',
      '.cover::after{display:none}',
      '.cover-content{max-width:600px;text-shadow:0 1px 18px rgba(0,0,0,.22)}',
      '.eyebrow{font-family:var(--el-font,inherit);font-size:calc(11px * var(--el-size,1));letter-spacing:var(--el-track,var(--label-track,.22em));text-transform:uppercase;font-weight:700;color:var(--el-color,inherit)}',
      '.cover h1{font-family:var(--el-font,var(--font-title));font-size:calc(clamp(44px,7vw,var(--title-size)) * var(--el-size,1));line-height:.95;font-weight:var(--title-weight);letter-spacing:var(--el-track,var(--title-track));color:var(--el-color,inherit);margin:16px 0}',
      '.cover p{font-family:var(--el-font,inherit);font-size:calc(15px * var(--el-size,1));letter-spacing:var(--el-track,.08em);line-height:1.8;color:var(--el-color,inherit);max-width:330px}',
      '.start{margin-top:22px;border:1px solid rgba(255,255,255,.7);background:rgba(255,255,255,.12);color:white;padding:12px 18px;border-radius:999px;font-size:13px;letter-spacing:.06em;backdrop-filter:blur(3px)}',
      '.start:hover{background:white;color:var(--ink)}',
      '.toc-page{grid-template-columns:.8fr 1.2fr}',
      '.toc-intro{padding:clamp(28px,5vw,70px);display:flex;flex-direction:column;justify-content:space-between}',
      '.toc-intro h2,.end-copy h2{font-family:var(--el-font,var(--font-title));font-size:calc(clamp(38px,5vw,calc(var(--heading-size) * 1.14)) * var(--el-size,1));font-weight:var(--title-weight);line-height:1;letter-spacing:var(--el-track,normal);color:var(--el-color,inherit);margin:14px 0}',
      '.toc-stat{margin-top:18px;font-family:var(--el-font,inherit);font-size:calc(10px * var(--el-size,1));letter-spacing:var(--el-track,var(--label-track,.16em));color:var(--el-color,var(--accent));font-weight:700}',
      '.toc-intro p{font-family:var(--el-font,inherit);font-size:calc(14px * var(--el-size,1));line-height:1.8;letter-spacing:var(--el-track,normal);color:var(--el-color,var(--muted));max-width:240px}',
      '.toc-grid{padding:clamp(18px,3vw,44px);display:grid;grid-template-columns:repeat(4,1fr);gap:12px;align-content:center}',
      '.toc-item{border:0;padding:0;display:block;background:var(--paper-deep);aspect-ratio:3/4;overflow:hidden;position:relative;text-align:left;border-radius:var(--radius-card)}',
      '.toc-item img{width:100%;height:100%;object-fit:cover;transition:transform .4s}',
      '.toc-item span{position:absolute;left:8px;bottom:7px;color:white;font-size:10px;letter-spacing:.08em;text-shadow:0 1px 8px #000}',
      '.toc-item:hover img{transform:scale(1.05)}',
      '.look-page .visual{background:var(--paper-deep);min-width:0;position:relative;overflow:hidden}',
      '.look-page .visual img{width:100%;height:100%;object-fit:cover;object-position:center}',
      '.look-page .copy{padding:clamp(24px,4vw,64px);display:flex;flex-direction:column;justify-content:center;position:relative}',
      '.number{font-size:11px;letter-spacing:var(--label-track,.18em);color:var(--accent);font-weight:700}',
      '.copy h2{font-family:var(--el-font,var(--font-title));font-weight:var(--title-weight);font-size:calc(clamp(30px,4vw,var(--heading-size)) * var(--el-size,1));line-height:1.08;letter-spacing:var(--el-track,normal);color:var(--el-color,inherit);margin:12px 0}',
      '.copy .note{font-family:var(--el-font,inherit);font-size:calc(13px * var(--el-size,1));line-height:1.8;letter-spacing:var(--el-track,normal);color:var(--el-color,var(--muted));max-width:245px}',
      '.quick{list-style:none;margin:clamp(20px,3.2vw,46px) 0 0;padding:0;max-width:300px;max-height:min(48vh,340px);overflow-y:auto}',
      '.quick li{display:flex;justify-content:space-between;gap:18px;padding:9px 0;border-top:1px solid var(--line);font-size:11px;letter-spacing:.06em;color:var(--muted)}',
      '.quick li b{font-weight:500;color:var(--ink);text-align:right;word-break:break-word}',
      '.details{align-self:flex-start;margin-top:clamp(22px,3.4vw,44px);border:1px solid var(--btn-line);border-radius:var(--radius-button);background:var(--btn-bg);color:var(--btn-fg);padding:11px 18px;font-size:12px;letter-spacing:.04em;transition:.2s}',
      '.details:hover{background:var(--btn-bg-hover);border-color:var(--btn-bg-hover);color:var(--btn-fg-hover)}',
      '.visual .image-button{position:absolute;inset:0;border:0;background:transparent}',
      '.visual .image-button:focus-visible{outline:3px solid var(--accent);outline-offset:-5px}',
      '.end-page{background:linear-gradient(135deg,#35231b,#714833);background:linear-gradient(135deg,color-mix(in srgb,var(--ink) 88%,#000),color-mix(in srgb,var(--ink) 46%,var(--accent)));color:#fff3e4}',
      '.end-page::after{display:none}',
      '.end-copy{padding:clamp(32px,6vw,90px);grid-column:1/-1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}',
      '.end-copy p{max-width:400px;line-height:1.9;font-family:var(--el-font,inherit);font-size:calc(14px * var(--el-size,1));letter-spacing:var(--el-track,normal);color:var(--el-color,#ead8c5)}',
      '.contact{border-top:1px solid rgba(255,255,255,.4);margin-top:25px;padding-top:18px;font-family:var(--el-font,inherit);font-size:calc(12px * var(--el-size,1));line-height:2;letter-spacing:var(--el-track,.06em);color:var(--el-color,inherit);white-space:pre-line}',
      '.topbar{position:absolute;z-index:20;inset:0 0 auto;height:58px;display:flex;align-items:center;justify-content:space-between;padding:0 19px;color:var(--ink);pointer-events:none}',
      '.topbar>*{pointer-events:auto}',
      '.brand{font-family:var(--el-font,Arial,sans-serif);font-weight:700;font-size:calc(10px * var(--el-size,1));line-height:1;letter-spacing:var(--el-track,var(--label-track,.19em));color:var(--el-color,inherit);text-transform:uppercase}',
      '.nav{display:flex;gap:7px}',
      '.icon{border:1px solid currentColor;border-radius:50%;background:rgba(243,238,229,.72);backdrop-filter:blur(6px);width:34px;height:34px;display:grid;place-items:center;font-size:18px;line-height:1}',
      '.icon:hover{background:var(--ink);border-color:var(--ink);color:var(--paper)}',
      '.icon:disabled{opacity:.32;cursor:not-allowed}',
      '.icon:disabled:hover{background:rgba(243,238,229,.72);border-color:currentColor;color:inherit}',
      '.footer{position:absolute;z-index:10;inset:auto 0 0;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 19px;font-size:10px;letter-spacing:.12em;color:var(--muted);pointer-events:none}',
      '.progress{height:1px;background:var(--line);width:90px;position:relative}',
      '.progress i{display:block;height:100%;width:0;background:var(--accent);transition:width .4s}',
      '.hint{position:absolute;z-index:12;left:50%;bottom:18px;transform:translate(-50%,5px);background:rgba(40,29,23,.78);color:white;padding:7px 11px;border-radius:4px;font-size:11px;opacity:0;transition:.3s;pointer-events:none;white-space:nowrap}',
      '.hint.show{opacity:1;transform:translate(-50%,0)}',
      '.modal[hidden]{display:none}',
      '.modal{position:fixed;inset:0;z-index:50;background:rgba(25,16,11,.63);display:grid;place-items:center;padding:20px;backdrop-filter:blur(7px)}',
      '.dialog{width:min(100%,710px);max-height:min(760px,90vh);overflow:auto;background:var(--paper);border-radius:var(--radius-dialog);box-shadow:0 30px 90px rgba(0,0,0,.42);position:relative;padding:clamp(28px,5vw,60px)}',
      '.close{position:absolute;right:14px;top:14px;border:0;background:transparent;font-size:29px;line-height:1;width:40px;height:40px}',
      '.dialog .number{display:block;margin-bottom:18px}',
      '.dialog h3{font:400 clamp(32px,5vw,58px)/1.05 var(--font-title);margin:0 0 20px}',
      '.dialog .disclaimer{font-size:12px;line-height:1.65;color:#8a5240;color:color-mix(in srgb,var(--accent) 78%,var(--ink));border-left:2px solid var(--accent);padding-left:12px;margin-bottom:26px}',
      '.dialog .detail-text{margin:0 0 26px;font-size:14px;line-height:1.9;color:var(--muted);white-space:pre-line}',
      '[hidden]{display:none!important}',
      '.modal-open{overflow:hidden}',
      '@media(max-width:720px){.app{padding:0}.book-shell{width:100vw;max-width:100vw;height:100%;min-height:0;border-radius:0}',
      '.cover{background-image:linear-gradient(0deg,rgba(28,18,13,.86),rgba(28,18,13,.12) 66%),var(--cover-image);background-position:center,center;background-size:auto,cover}',
      '.page{grid-template-columns:minmax(0,1fr);grid-template-rows:57% 43%}.page::after{display:none}',
      '.cover{grid-template-rows:1fr}',
      '.toc-page{grid-template-rows:27% 73%}.toc-intro{padding:62px 25px 8px}.toc-intro p{font-size:11px;line-height:1.55;margin:6px 0 0;max-width:none}',
      '.toc-grid{padding:8px 20px 56px;gap:7px;grid-template-columns:repeat(4,1fr);align-content:center}',
      '.toc-item span{font-size:9px;left:5px;bottom:4px}',
      '.look-page .copy{padding:22px 25px 67px}.copy h2{font-size:calc(33px * var(--el-size,1));margin:8px 0}.copy .note{font-size:calc(12px * var(--el-size,1));line-height:1.55}',
      '.quick{margin-top:14px;max-width:none}.quick li{padding:7px 0;font-size:10px}',
      '.details{padding:9px 14px;margin-top:16px}.end-page{display:block}.end-copy{height:100%;padding:60px 28px}',
      '.topbar{height:54px}.footer{height:50px}.hint{bottom:14px}.dialog{padding:38px 26px 28px}}',
      '@media(min-width:721px) and (max-height:560px){',
      '.app{padding:6px}.book-shell{height:100%;min-height:0;max-height:100%;border-radius:0}',
      '.page{grid-template-columns:1fr 1fr}',
      '.topbar{height:40px;padding:0 13px}.brand{font-size:9px}',
      '.footer{height:34px;font-size:9px}.hint{display:none}',
      '.cover{padding:26px 30px}.cover h1{font-size:calc(clamp(32px,4.6vw,44px) * var(--el-size,1));margin:8px 0}.cover p{font-size:calc(12px * var(--el-size,1));line-height:1.6;max-width:280px}.eyebrow{font-size:calc(9px * var(--el-size,1))}',
      '.start{margin-top:12px;padding:8px 14px;font-size:11px}',
      '.toc-page{grid-template-columns:.72fr 1.28fr}.toc-intro{padding:20px 26px}.toc-intro h2,.end-copy h2{font-size:calc(clamp(26px,3.4vw,34px) * var(--el-size,1));margin:8px 0}',
      '.toc-intro p{font-size:calc(11px * var(--el-size,1));line-height:1.6}.toc-stat{font-size:calc(9px * var(--el-size,1));margin-top:10px}',
      '.toc-grid{padding:12px 20px;gap:8px}',
      '.look-page .copy{padding:18px 24px}.copy h2{font-size:calc(clamp(22px,2.8vw,30px) * var(--el-size,1));margin:6px 0}',
      '.copy .note{font-size:calc(11px * var(--el-size,1));line-height:1.6}.number{font-size:9px}',
      '.quick{margin-top:10px;max-height:none;overflow:visible}.quick li{padding:5px 0;font-size:10px}',
      '.details{margin-top:10px;padding:7px 13px;font-size:11px}',
      '.end-copy{padding:24px 30px}.end-copy p{font-size:12px;line-height:1.7}',
      '.contact{margin-top:12px;padding-top:10px;font-size:10px;line-height:1.8}',
      '.dialog{padding:26px 24px 22px}}',
      '@media(prefers-reduced-motion:reduce){*,*:before,*:after{transition-duration:.01ms!important;animation-duration:.01ms!important}}',
      '[data-edit]{outline:none;border-radius:3px;transition:box-shadow .15s ease}',
      '[data-edit]:hover{box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 45%,transparent)}',
      '[data-edit]:focus{box-shadow:0 0 0 2px var(--accent)}',
      '.lb-editing [data-edit]{cursor:text}'
    ].join('');

    /* ------------------------------------------------------------------ */
    /* 成品运行时（翻页 / 目录 / 详情弹窗 / 预览内编辑 / 增量更新）          */
    /* ------------------------------------------------------------------ */
    function siteRuntime(config) {
      var pages = [].slice.call(document.querySelectorAll('.page'));
      var current = Math.min(Math.max(config.initialPage | 0, 0), pages.length - 1);
      var locked = false;
      var touchStart = 0;
      var lastFocus = null;
      var label = document.getElementById('pageLabel');
      var count = document.getElementById('pageCount');
      var bar = document.getElementById('progressBar');
      var modal = document.getElementById('modal');
      var editable = !!config.editable;

      function pageName(n) {
        if (n === 0) return config.labelCover;
        if (n === 1) return config.labelToc;
        if (n === pages.length - 1) return config.labelEnd;
        return config.labelLook + ' ' + String(n - 1).padStart(2, '0');
      }
      function isDark(n) { return n === 0 || n === pages.length - 1; }

      function render() {
        pages.forEach(function (p, i) { p.classList.toggle('active', i === current); });
        var top = document.querySelector('.topbar');
        var foot = document.querySelector('.footer');
        if (top) top.style.color = isDark(current) ? 'white' : '';
        if (foot) foot.style.color = isDark(current) ? 'rgba(255,255,255,.86)' : '';
        if (label) label.textContent = pageName(current);
        if (count) count.textContent = String(current + 1).padStart(2, '0') + ' / ' + String(pages.length).padStart(2, '0');
        if (bar) bar.style.width = (current / Math.max(pages.length - 1, 1) * 100) + '%';
        var prev = document.getElementById('prev');
        var next = document.getElementById('next');
        if (prev) prev.disabled = current === 0;
        if (next) next.disabled = current === pages.length - 1;
        var hint = document.getElementById('hint');
        if (hint) hint.classList.remove('show');
        if (config.reportPage) send({ type: 'lb-page', index: current });
      }

      function goTo(next) {
        if (locked || next < 0 || next >= pages.length || next === current) return;
        locked = true;
        var old = pages[current];
        old.classList.add('leaving');
        current = next;
        pages[current].classList.add('active');
        render();
        setTimeout(function () { old.classList.remove('leaving', 'active'); locked = false; }, 470);
      }

      function nameOf(index) {
        var el = document.querySelector('[data-look="' + index + '"] [data-edit$=":name"]');
        return el ? el.textContent.trim() : '';
      }

      function openDetails(index) {
        if (!modal) return;
        var pageEl = document.querySelector('[data-look="' + index + '"]');
        var detail = pageEl ? (pageEl.getAttribute('data-detail') || '') : '';
        if (!detail.trim()) return; // 没有详情就不打开
        lastFocus = document.activeElement;
        var number = document.getElementById('detailNumber');
        var title = document.getElementById('detailTitle');
        var detailEl = document.getElementById('detailText');
        if (number) number.textContent = config.labelLook + ' ' + String(index + 1).padStart(2, '0');
        if (title) title.textContent = nameOf(index);
        if (detailEl) {
          detailEl.textContent = detail;
          detailEl.hidden = detail.trim().length === 0;
        }
        modal.hidden = false;
        document.body.classList.add('modal-open');
        var closeBtn = document.getElementById('close');
        if (closeBtn) closeBtn.focus();
      }
      function closeDetails() {
        if (!modal) return;
        modal.hidden = true;
        document.body.classList.remove('modal-open');
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }

      function escapeHtml(value) {
        return String(value == null ? '' : value).replace(/[&<>'"]/g, function (c) {
          return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c];
        });
      }
      function send(message) {
        try { if (window.parent !== window) window.parent.postMessage(message, '*'); } catch (e) {}
      }

      /* ---- 预览内直接编辑 ---- */
      function readText(el) {
        var out = '';
        (function walk(node) {
          for (var i = 0; i < node.childNodes.length; i++) {
            var child = node.childNodes[i];
            if (child.nodeType === 3) {
              out += child.nodeValue;
            } else if (child.nodeType === 1) {
              if (child.tagName === 'BR') out += '\n';
              else if (/^(DIV|P)$/.test(child.tagName)) {
                if (out && out.slice(-1) !== '\n') out += '\n';
                walk(child);
              } else walk(child);
            }
          }
        })(el);
        return out.replace(/\u00a0/g, ' ').replace(/\n+$/, '');
      }

      var lastEditEl = null;
      var lastEditAt = 0;

      function bindEditable() {
        if (!editable) return;
        document.body.classList.add('lb-editing');
        var nodes = document.querySelectorAll('[data-edit]');
        for (var i = 0; i < nodes.length; i++) {
          (function (el) {
            el.setAttribute('contenteditable', 'true');
            el.setAttribute('spellcheck', 'false');
            el.addEventListener('paste', function (event) {
              event.preventDefault();
              var text = (event.clipboardData || window.clipboardData).getData('text/plain');
              document.execCommand('insertText', false, text);
            });
            el.addEventListener('input', function () {
              lastEditEl = el;
              lastEditAt = Date.now();
              // 立即回写：切走面板时不会丢掉最后几个字符
              send({ type: 'lb-edit', path: el.getAttribute('data-edit'), value: readText(el) });
            });
            el.addEventListener('focus', function () {
              lastEditEl = el;
              lastEditAt = Date.now();
              send({ type: 'lb-focus', path: el.getAttribute('data-edit') });
            });
            el.addEventListener('blur', function () {
              setTimeout(function () {
                if (lastEditEl === el && document.activeElement !== el) lastEditEl = null;
              }, 400);
            });
          })(nodes[i]);
        }
      }

      /* ---- 父窗口增量更新 ---- */
      window.__lbApply = function (next) {
        var c = next.config;
        var root = document.documentElement;
        // 旧的模板变量先清掉，避免切回默认后残留
        ['--paper-deep', '--muted', '--backdrop', '--grain', '--title-weight', '--label-track', '--heading-size',
          '--radius-card', '--radius-button', '--radius-dialog', '--cover-text', '--cover-shade-alpha',
          '--cover-shade-rgb', '--btn-line', '--btn-bg', '--btn-fg', '--btn-bg-hover', '--btn-fg-hover'
        ].forEach(function (name) { root.style.removeProperty(name); });
        (next.themeVars || []).forEach(function (pair) { root.style.setProperty(pair[0], pair[1]); });

        var cover = document.querySelector('.cover');
        if (cover && next.coverSrc) cover.style.setProperty('--cover-image', "url('" + next.coverSrc + "')");

        setText('[data-edit="cover:eyebrow"]', c.eyebrow);
        setText('[data-edit="cover:title"]', c.title);
        setText('[data-edit="cover:subtitle"]', c.subtitle);
        setText('[data-edit="toc:title"]', c.tocTitle);
        setText('[data-edit="toc:desc"]', c.tocDesc);
        setText('[data-edit="toc:stat"]', c.tocStat || (next.photos.length + ' LOOKS'));
        setText('[data-edit="end:title"]', c.closingTitle);
        setText('[data-edit="end:desc"]', c.closingDesc);
        setText('[data-edit="end:contact"]', c.contact);
        setText('[data-edit="brand"]', c.brand);

        // 先清掉所有文本节点上的旧覆盖，再按最新配置重新设置
        var editNodes = document.querySelectorAll('[data-edit]');
        for (var n = 0; n < editNodes.length; n++) {
          editNodes[n].style.removeProperty('--el-font');
          editNodes[n].style.removeProperty('--el-size');
          editNodes[n].style.removeProperty('--el-track');
          editNodes[n].style.removeProperty('--el-color');
        }

        if (next.styles) {
          Object.keys(next.styles).forEach(function (path) {
            var el = document.querySelector('[data-edit="' + path + '"]');
            if (!el) return;
            var s = next.styles[path] || {};
            if (s.font) el.style.setProperty('--el-font', s.font);
            if (s.size) el.style.setProperty('--el-size', String(s.size));
            if (s.tracking !== undefined && s.tracking !== null && s.tracking !== '') {
              el.style.setProperty('--el-track', s.tracking + 'em');
            }
            if (s.color) el.style.setProperty('--el-color', s.color);
          });
        }

        next.photos.forEach(function (photo, index) {
          var look = document.querySelector('[data-look="' + index + '"]');
          if (!look) return;
          look.setAttribute('data-specs', JSON.stringify(photo.specs || []));
          look.setAttribute('data-detail', photo.detail || '');
          var hasDetail = String(photo.detail || '').trim().length > 0;
          var detailBtn = look.querySelector('.details');
          if (detailBtn) detailBtn.hidden = !hasDetail;
          var imageBtn = look.querySelector('.image-button');
          if (imageBtn) imageBtn.hidden = !hasDetail;
          setText('[data-look="' + index + '"] [data-edit$=":name"]', photo.caption);
          setText('[data-look="' + index + '"] [data-edit$=":note"]', photo.note);
          var img = look.querySelector('.visual img');
          if (img && photo.src && img.getAttribute('src') !== photo.src) img.setAttribute('src', photo.src);
          var quick = look.querySelector('.quick');
          if (quick) quick.innerHTML = renderQuick(photo.specs || []);
        });
      };

      // 供宿主面板跳转到指定页（页码：0 封面，1 目录，2..n 各 Look，n+1 结束）
      window.__lbGoto = function (index) {
        var target = Number(index);
        if (!isFinite(target)) return;
        goTo(target);
      };

      function setText(selector, value) {
        var el = document.querySelector(selector);
        if (!el) return;
        if (document.activeElement === el) return; // 正在编辑的节点不覆盖，避免丢光标
        if (lastEditEl === el && Date.now() - lastEditAt < 1200) return;
        var text = String(value == null ? '' : value);
        var usesBr = el.querySelector('br') !== null;
        if (usesBr || text.indexOf('\n') !== -1) el.innerHTML = escapeHtml(text).replace(/\n/g, '<br>');
        else el.textContent = text;
      }
      function renderQuick(specs) {
        return specs.map(function (pair) {
          var value = String(pair[1] || '').trim();
          if (!value) return '';
          return '<li><span>' + escapeHtml(pair[0]) + '</span><b>' + escapeHtml(value) + '</b></li>';
        }).join('');
      }

      /* ---- 事件 ---- */
      var prev = document.getElementById('prev');
      var next = document.getElementById('next');
      if (prev) prev.addEventListener('click', function () { goTo(current - 1); });
      if (next) next.addEventListener('click', function () { goTo(current + 1); });
      var start = document.querySelector('.start');
      if (start) start.addEventListener('click', function () { goTo(1); });

      var tocGrid = document.getElementById('tocGrid');
      if (tocGrid) {
        tocGrid.addEventListener('click', function (event) {
          var btn = event.target.closest && event.target.closest('.toc-item');
          if (btn) goTo(Number(btn.getAttribute('data-index')) + 2);
        });
      }
      document.addEventListener('click', function (event) {
        var trigger = event.target.closest && event.target.closest('.details-trigger');
        if (trigger) {
          var page = trigger.closest('.look-page');
          if (page) openDetails(Number(page.getAttribute('data-look')));
        }
      });
      var closeBtn = document.getElementById('close');
      if (closeBtn) closeBtn.addEventListener('click', closeDetails);
      if (modal) modal.addEventListener('click', function (event) { if (event.target === modal) closeDetails(); });

      document.addEventListener('keydown', function (event) {
        if (modal && !modal.hidden) { if (event.key === 'Escape') closeDetails(); return; }
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        var editing = document.activeElement && document.activeElement.isContentEditable;
        if (editing) return;
        if (event.key === 'ArrowLeft') goTo(current - 1);
        if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); goTo(current + 1); }
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      });

      var shell = document.querySelector('.book-shell');
      if (shell) {
        shell.addEventListener('touchstart', function (event) { touchStart = event.changedTouches[0].clientX; }, { passive: true });
        shell.addEventListener('touchend', function (event) {
          var dx = event.changedTouches[0].clientX - touchStart;
          if (Math.abs(dx) > 55 && (!modal || modal.hidden)) goTo(current + (dx < 0 ? 1 : -1));
        }, { passive: true });
      }

      /* ---- 拖到预览里也能导入 ---- */
      if (config.acceptDrop) {
        document.addEventListener('dragover', function (event) {
          event.preventDefault();
          if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
        });
        document.addEventListener('drop', function (event) {
          event.preventDefault();
          event.stopPropagation();
          var files = event.dataTransfer && event.dataTransfer.files;
          if (files && files.length) send({ type: 'lb-drop', files: Array.prototype.slice.call(files) });
        });
      }

      setTimeout(function () {
        if (current === 0) {
          var hint = document.getElementById('hint');
          if (hint) hint.classList.add('show');
          setTimeout(function () { if (hint) hint.classList.remove('show'); }, 3400);
        }
      }, 700);

      bindEditable();
      render();
    }

    /* ------------------------------------------------------------------ */
    /* 成品 HTML 生成                                                      */
    /* ------------------------------------------------------------------ */
    function renderQuickHtml(specs) {
      return (specs || []).map(pair => {
        const value = String(pair[1] || '').trim();
        if (!value) return '';
        return `<li><span>${esc(pair[0])}</span><b>${esc(value)}</b></li>`;
      }).join('');
    }

    function buildHtml(state, options) {
      const c = state.config;
      const photos = state.photos;
      const opts = options || {};
      const editable = !!opts.editable;
      const assetPrefix = opts.assetPrefix || '';
      const srcOf = photo => photo.src || (assetPrefix + photo.fileName);

      const coverSrc = photos.length ? srcOf(photos[0]) : '';

      // 每个文本框的样式覆盖：字体 / 字号倍率 / 字距 / 颜色
      const styleAttr = path => {
        const style = (c.textStyles || {})[path];
        if (!style) return '';
        const parts = [];
        if (style.font) parts.push(`--el-font:${esc(fontStack(style.font))}`);
        if (style.size) parts.push(`--el-size:${style.size}`);
        if (style.tracking !== undefined && style.tracking !== null) parts.push(`--el-track:${style.tracking}em`);
        if (style.color) parts.push(`--el-color:${esc(style.color)}`);
        return parts.length ? ` style="${parts.join(';')}"` : '';
      };

      const toc = photos.map((photo, index) => (
        `<button class="toc-item" data-index="${index}" type="button">` +
        `<img src="${esc(srcOf(photo))}" alt="${esc(photo.caption)}" loading="lazy">` +
        `<span>${pad2(index + 1)}</span></button>`
      )).join('');

      const looks = photos.map((photo, index) => {
        const specs = JSON.stringify(photo.specs || []);
        const detail = String(photo.detail || '');
        const hasDetail = detail.trim().length > 0;
        const hide = hasDetail ? '' : ' hidden';
        return `<article class="page look-page" data-look="${index}" data-specs="${esc(specs)}" data-detail="${esc(detail)}">` +
          `<section class="visual">` +
          `<img src="${esc(srcOf(photo))}" alt="${esc(photo.caption)}" loading="lazy">` +
          `<button class="image-button details-trigger" type="button" aria-label="${esc(opts.detailLabel || '查看详情')}"${hide}></button>` +
          `</section>` +
          `<section class="copy"><div>` +
          `<div class="number">LOOK ${pad2(index + 1)}</div>` +
          `<h2 data-edit="look:${index}:name"${styleAttr(`look:${index}:name`)}>${esc(photo.caption)}</h2>` +
          `<p class="note" data-edit="look:${index}:note"${styleAttr(`look:${index}:note`)}>${esc(photo.note)}</p>` +
          `<ul class="quick">${renderQuickHtml(photo.specs)}</ul>` +
          `</div>` +
          `<button class="details details-trigger" type="button"${hide}>${esc(opts.detailLabel || '查看详情')}　→</button>` +
          `</section></article>`;
      }).join('');

      const labels = {
        cover: c.labelCover || '封面',
        toc: c.labelToc || '目录',
        end: c.labelEnd || '结束页',
        look: c.labelLook || 'LOOK'
      };

      const runtimeConfig = {
        editable,
        acceptDrop: !!opts.acceptDrop,
        initialPage: opts.initialPage || 0,
        reportPage: !!opts.reportPage,
        labelCover: labels.cover,
        labelToc: labels.toc,
        labelEnd: labels.end,
        labelLook: labels.look
      };

      const total = photos.length + 3;

      return '<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n' +
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n' +
        '<meta name="color-scheme" content="light">\n' +
        `<title>${esc(c.title)}</title>\n<style>\n${siteCss}\n` +
        `:root{${themeVars(c).map(pair => `${pair[0]}:${esc(pair[1])}`).join(';')}}\n` +
        `.cover{--cover-image:url('${esc(coverSrc)}')}\n` +
        `</style>\n</head>\n<body>\n` +
        `<main class="app"><section class="book-shell" aria-label="${esc(c.title)}">\n` +
        `<div class="page cover active" data-type="cover"><div class="cover-content">` +
        `<div class="eyebrow" data-edit="cover:eyebrow"${styleAttr('cover:eyebrow')}>${esc(c.eyebrow)}</div>` +
        `<h1 data-edit="cover:title"${styleAttr('cover:title')}>${escLines(c.title)}</h1>` +
        `<p data-edit="cover:subtitle"${styleAttr('cover:subtitle')}>${escLines(c.subtitle)}</p></div></div>\n` +
        `<div class="page toc-page" data-type="toc"><section class="toc-intro"><div>` +
        `<div class="eyebrow">Contents</div>` +
        `<h2 data-edit="toc:title"${styleAttr('toc:title')}>${escLines(c.tocTitle)}</h2>` +
        `<div class="toc-stat" data-edit="toc:stat"${styleAttr('toc:stat')}>${esc(c.tocStat || (photos.length + ' LOOKS'))}</div>` +
        `</div><p data-edit="toc:desc"${styleAttr('toc:desc')}>${escLines(c.tocDesc)}</p></section>` +
        `<section class="toc-grid" id="tocGrid" aria-label="目录">${toc}</section></div>\n` +
        `<div id="lookPages">${looks}</div>\n` +
        `<div class="page end-page" data-type="end"><section class="end-copy">` +
        `<div class="eyebrow">Thank you</div>` +
        `<h2 data-edit="end:title"${styleAttr('end:title')}>${escLines(c.closingTitle)}</h2>` +
        `<p data-edit="end:desc"${styleAttr('end:desc')}>${escLines(c.closingDesc)}</p>` +
        `<div class="contact" data-edit="end:contact"${styleAttr('end:contact')}>${escLines(c.contact)}</div>` +
        `</section></div>\n` +
        `<div class="grain"></div>\n` +
        `<div class="topbar"><div class="brand" data-edit="brand"${styleAttr('brand')}>${esc(c.brand)}</div>` +
        `<nav class="nav" aria-label="翻页控制">` +
        `<button class="icon" id="prev" aria-label="上一页">‹</button>` +
        `<button class="icon" id="next" aria-label="下一页">›</button></nav></div>\n` +
        `<div class="footer"><span id="pageLabel">${esc(labels.cover)}</span>` +
        `<span class="progress" aria-hidden="true"><i id="progressBar"></i></span>` +
        `<span id="pageCount">01 / ${pad2(total)}</span></div>` +
        `<div class="hint" id="hint">${esc(c.hint)}</div>\n` +
        `</section></main>\n` +
        `<div class="modal" id="modal" hidden><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="detailTitle">` +
        `<button class="close" id="close" aria-label="关闭详情">×</button>` +
        `<span class="number" id="detailNumber"></span>` +
        `<h3 id="detailTitle"></h3>` +
        `<p class="detail-text" id="detailText" hidden></p></section></div>\n` +
        `<script>(${siteRuntime.toString()})(${JSON.stringify(runtimeConfig)});</script>\n` +
        `</body></html>`;
    }

    /* ------------------------------------------------------------------ */
    /* ZIP                                                                 */
    /* ------------------------------------------------------------------ */
    const crcTable = (() => {
      const table = new Uint32Array(256);
      for (let n = 0; n < 256; n++) {
        let c = n;
        for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
        table[n] = c >>> 0;
      }
      return table;
    })();
    function crc32(bytes) {
      let c = 0xffffffff;
      for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
      return (c ^ 0xffffffff) >>> 0;
    }
    // 导出尺寸：手机上 3x 约 1200 物理像素，1800 在大屏上也清晰
    const EXPORT_EDGE = 1800;

    async function encodeForWeb(file, maxEdge) {
      const fallback = { blob: file, fileName: file.name };
      try {
        if (typeof createImageBitmap !== 'function') return fallback;
        const bitmap = await createImageBitmap(file);
        try {
          const edge = Math.max(bitmap.width, bitmap.height);
          if (edge <= maxEdge) return fallback;
          const scale = maxEdge / edge;
          const width = Math.max(1, Math.round(bitmap.width * scale));
          const height = Math.max(1, Math.round(bitmap.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) return fallback;
          ctx.drawImage(bitmap, 0, 0, width, height);
          const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.88));
          if (!blob) return fallback;
          return { blob, fileName: file.name.replace(/\.[^.]+$/, '') + '.jpg' };
        } finally {
          if (typeof bitmap.close === 'function') bitmap.close();
        }
      } catch (error) {
        return fallback;
      }
    }

    function makeZip(entries) {
      const enc = new TextEncoder();
      const local = [];
      const central = [];
      let offset = 0;
      entries.forEach(entry => {
        const name = enc.encode(entry.name);
        const data = entry.data;
        const crc = crc32(data);
        const lh = new Uint8Array(30 + name.length);
        const lv = new DataView(lh.buffer);
        lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
        lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
        lv.setUint16(26, name.length, true);
        lh.set(name, 30);
        local.push(lh, data);
        const cd = new Uint8Array(46 + name.length);
        const cv = new DataView(cd.buffer);
        cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true); cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true);
        cv.setUint32(24, data.length, true); cv.setUint16(28, name.length, true); cv.setUint32(42, offset, true);
        cd.set(name, 46);
        central.push(cd);
        offset += lh.length + data.length;
      });
      const centralSize = central.reduce((sum, part) => sum + part.length, 0);
      const end = new Uint8Array(22);
      const ev = new DataView(end.buffer);
      ev.setUint32(0, 0x06054b50, true);
      ev.setUint16(8, entries.length, true);
      ev.setUint16(10, entries.length, true);
      ev.setUint32(12, centralSize, true);
      ev.setUint32(16, offset, true);
      return new Blob(local.concat(central, [end]), { type: 'application/zip' });
    }

    /* ------------------------------------------------------------------ */
    /* 本地草稿（IndexedDB）                                                */
    /* ------------------------------------------------------------------ */
    const DRAFT_DB = 'dsh-lookbook-studio';
    const DRAFT_VERSION = 2;
    let draftDbPromise = null;

    function openDraftDb() {
      if (draftDbPromise) return draftDbPromise;
      draftDbPromise = new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
          reject(new Error('IndexedDB unavailable'));
          return;
        }
        const request = indexedDB.open(DRAFT_DB, DRAFT_VERSION);
        request.onupgradeneeded = () => {
          const db = request.result;
          const upgrade = request.transaction;
          if (!db.objectStoreNames.contains('images')) db.createObjectStore('images', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('state')) db.createObjectStore('state', { keyPath: 'id' });
          if (!db.objectStoreNames.contains('projects')) {
            const projects = db.createObjectStore('projects', { keyPath: 'id' });
            // v1 的单草稿迁移成第一本图册，避免升级后丢内容
            if (db.objectStoreNames.contains('state')) {
              const stateStore = upgrade.objectStore('state');
              const previous = stateStore.get('current');
              previous.onsuccess = () => {
                const old = previous.result;
                if (!old || !Array.isArray(old.order) || !old.order.length) return;
                const id = 'project-migrated';
                projects.put({
                  id,
                  name: (old.config && old.config.title) || '我的图册',
                  order: old.order,
                  meta: old.meta || [],
                  config: old.config || {},
                  createdAt: old.savedAt || Date.now(),
                  updatedAt: old.savedAt || Date.now()
                });
                stateStore.put({ id: 'current', projectId: id });
              };
            }
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('draft db open failed'));
      });
      return draftDbPromise;
    }

    function idb(storeName, mode, operation) {
      return openDraftDb().then(db => new Promise((resolve, reject) => {
        const transaction = db.transaction(storeName, mode);
        const store = transaction.objectStore(storeName);
        let request;
        try {
          request = operation(store);
        } catch (error) {
          reject(error);
          return;
        }
        transaction.oncomplete = () => resolve(request ? request.result : undefined);
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
      }));
    }

    /* ------------------------------------------------------------------ */
    /* 侧栏图标                                                            */
    /* ------------------------------------------------------------------ */
    function PanelIcon(props) {
      const size = (props && props.size) || 18;
      return h('svg', { width: size, height: size, viewBox: '0 0 36 36', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 7, y: 6, width: 22, height: 24, rx: 2.5, fill: '#4E6A89' }),
        h('rect', { x: 9.5, y: 8.5, width: 17, height: 19, rx: 1, fill: '#DDE7F0' }),
        h('path', { d: 'M13 22.5 16.2 17l1.9 2.3 1.5-1.9L23 22.5h-10Z', fill: '#3F5568' }),
        h('circle', { cx: 20.4, cy: 14, r: 1.6, fill: '#F4C77A' }));
    }

    /* ------------------------------------------------------------------ */
    /* 主面板                                                              */
    /* ------------------------------------------------------------------ */
    function StudioPanel({ t, getLang, api }) {
      const [photos, setPhotos] = useState([]);
      const [config, setConfig] = useState(() => ({ ...DEFAULT_CONFIG }));
      const [selectedId, setSelectedId] = useState('');
      const [status, setStatus] = useState('');
      const [dragging, setDragging] = useState(false);
      const [structureVersion, setStructureVersion] = useState(0);
      const [frameReady, setFrameReady] = useState(false);
      const [exporting, setExporting] = useState(false);
      const [restoring, setRestoring] = useState(true);
      const [restored, setRestored] = useState(false);
      const [savedAt, setSavedAt] = useState('');
      const [projects, setProjects] = useState([]);
      const [projectId, setProjectId] = useState('');
      const [deleteArm, setDeleteArm] = useState('');
      // 新建图册时先问名字：naming 打开输入行，newTitle 是它的内容。
      const [naming, setNaming] = useState(false);
      const [newTitle, setNewTitle] = useState('');
      const newTitleRef = useRef(null);
      const [editingPath, setEditingPath] = useState('');
      const [restoreArm, setRestoreArm] = useState(false);

      // 发布面板：Token 只存在于这个组件的 state 里，保存成功后立即清空。
      const [publishOpen, setPublishOpen] = useState(false);
      const [conn, setConn] = useState({ loaded: false, connected: false, accountId: '' });
      const [accountDraft, setAccountDraft] = useState('');
      const [tokenDraft, setTokenDraft] = useState('');
      const [connBusy, setConnBusy] = useState('');
      const [publishMsg, setPublishMsg] = useState('');
      const [publishError, setPublishError] = useState('');
      const [deploying, setDeploying] = useState(false);
      const [job, setJob] = useState(null);
      const [jobBookId, setJobBookId] = useState('');
      const [conflict, setConflict] = useState(null);
      const [reuse, setReuse] = useState(false);
      const [copiedUrl, setCopiedUrl] = useState('');

      const iframeRef = useRef(null);
      const fileInputRef = useRef(null);
      const dirInputRef = useRef(null);
      const photosRef = useRef(photos);
      const configRef = useRef(config);
      const currentPageRef = useRef(0);
      const dragIndexRef = useRef(-1);
      const pendingPageRef = useRef(null);
      const wrapRef = useRef(null);
      const copyTimerRef = useRef(null);
      const connRef = useRef(conn);
      const jobBookIdRef = useRef('');
      const publishLockedRef = useRef(false);
      const [phoneScale, setPhoneScale] = useState(1);

      connRef.current = conn;
      jobBookIdRef.current = jobBookId;

      const activeJob = job && (job.status === 'queued' || job.status === 'running') ? job : null;
      const publishLocked = !!activeJob || deploying;
      publishLockedRef.current = publishLocked;

      // 手机画框按可用空间等比缩放
      useEffect(() => {
        const wrap = wrapRef.current;
        if (!wrap) return undefined;
        const update = () => {
          const rect = wrap.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const scale = Math.min(rect.width / PHONE_W, rect.height / PHONE_H, 1);
          setPhoneScale(Math.max(scale, 0.3));
        };
        update();
        if (typeof ResizeObserver === 'undefined') {
          window.addEventListener('resize', update);
          return () => window.removeEventListener('resize', update);
        }
        const observer = new ResizeObserver(update);
        observer.observe(wrap);
        return () => observer.disconnect();
      }, []);
      const persistedRef = useRef(new Set());
      const saveTimerRef = useRef(null);
      photosRef.current = photos;
      configRef.current = config;

      // 打开「新建」输入行后直接聚焦，键盘输入就能起名。
      useEffect(() => {
        if (!naming) return;
        const input = newTitleRef.current;
        if (input && typeof input.focus === 'function') input.focus();
      }, [naming]);

      const specLabels = useMemo(
        () => (String(getLang() || 'zh').indexOf('zh') === 0 ? SPEC_LABELS_ZH : ['Style no.', 'Colour', 'Fabric', 'Fit', 'Details']),
        [getLang]
      );

      const specLabelsRef = useRef(specLabels);
      specLabelsRef.current = specLabels;

      const selected = photos.find(p => p.id === selectedId) || photos[0] || null;

      /* ---- 图册项目 ---- */
      const projectIdRef = useRef('');
      const createdAtRef = useRef(0);

      const sortProjects = list => list.slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

      const formatTime = ts => {
        if (!ts) return '';
        const date = new Date(ts);
        const pad = n => String(n).padStart(2, '0');
        return `${date.getMonth() + 1}/${date.getDate()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
      };

      const loadProject = async id => {
        const project = await idb('projects', 'readonly', store => store.get(id));
        if (!project) return false;
        const meta = new Map((project.meta || []).map(item => [item.id, item]));
        const loaded = [];
        for (const photoId of project.order || []) {
          const record = await idb('images', 'readonly', store => store.get(photoId));
          if (!record || !record.blob) continue;
          const fields = meta.get(photoId) || {};
          const fileName = record.fileName || 'image.jpg';
          const file = new File([record.blob], fileName, { type: record.blob.type || 'image/jpeg' });
          const url = URL.createObjectURL(file);
          // 旧草稿没有派生图：在这里补生成，避免继续用原图解码
          let thumbBlob = record.thumb || null;
          let previewBlob = record.preview || null;
          if (!thumbBlob || !previewBlob) {
            const derived = await deriveImages(file);
            thumbBlob = thumbBlob || derived.thumb;
            previewBlob = previewBlob || derived.preview;
            if (thumbBlob || previewBlob) {
              try {
                await idb('images', 'readwrite', store => store.put({
                  id: record.id,
                  blob: record.blob,
                  fileName,
                  thumb: thumbBlob,
                  preview: previewBlob
                }));
              } catch (error) {}
            }
          }
          loaded.push({
            id: record.id,
            file,
            url,
            thumbBlob,
            previewBlob,
            thumbUrl: thumbBlob ? URL.createObjectURL(thumbBlob) : url,
            previewUrl: previewBlob ? URL.createObjectURL(previewBlob) : url,
            fileName,
            caption: fields.caption || '',
            note: fields.note || '',
            alt: fields.alt || '',
            detail: fields.detail || '',
            specs: Array.isArray(fields.specs) ? fields.specs : blankSpecs(specLabelsRef.current)
          });
        }
        projectIdRef.current = id;
        createdAtRef.current = project.createdAt || Date.now();
        persistedRef.current = new Set(loaded.map(item => item.id));
        setProjectId(id);
        setPhotos(loaded);
        setSelectedId(loaded.length ? loaded[0].id : '');
        setConfig({ ...DEFAULT_CONFIG, ...(project.config || {}) });
        setPublishMsg('');
        setPublishError('');
        setConflict(null);
        setReuse(false);
        setCopiedUrl('');
        currentPageRef.current = 0;
        setStructureVersion(v => v + 1);
        return true;
      };

      const persistDraft = async () => {
        try {
          let id = projectIdRef.current;
          if (!id) {
            id = 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
            projectIdRef.current = id;
            createdAtRef.current = Date.now();
            if (mountedRef.current) setProjectId(id);
          }
          const known = persistedRef.current;
          const currentIds = new Set(photosRef.current.map(item => item.id));

          for (const photo of photosRef.current) {
            if (known.has(photo.id)) continue;
            await idb('images', 'readwrite', store => store.put({
              id: photo.id,
              blob: photo.file,
              fileName: photo.fileName,
              thumb: photo.thumbBlob || null,
              preview: photo.previewBlob || null
            }));
            known.add(photo.id);
          }
          for (const removed of Array.from(known)) {
            if (currentIds.has(removed)) continue;
            await idb('images', 'readwrite', store => store.delete(removed));
            known.delete(removed);
          }

          const now = Date.now();
          const record = {
            id,
            name: configRef.current.title || '未命名图册',
            order: photosRef.current.map(item => item.id),
            meta: photosRef.current.map(item => ({
              id: item.id,
              caption: item.caption,
              note: item.note,
              alt: item.alt,
              detail: item.detail || '',
              specs: item.specs
            })),
            config: configRef.current,
            createdAt: createdAtRef.current || now,
            updatedAt: now
          };
          await idb('projects', 'readwrite', store => store.put(record));
          await idb('state', 'readwrite', store => store.put({ id: 'current', projectId: id }));

          if (mountedRef.current) {
            setProjects(prev => sortProjects(
              prev.some(item => item.id === id)
                ? prev.map(item => (item.id === id ? record : item))
                : prev.concat([record])
            ));
            setSavedAt(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
          }
        } catch (error) {
          /* 保存失败不打断编辑 */
        }
      };

      const mountedRef = useRef(true);
      useEffect(() => () => { mountedRef.current = false; }, []);

      /* ---- 打开面板时恢复上一次的图册 ---- */
      useEffect(() => {
        let cancelled = false;
        (async () => {
          try {
            const list = sortProjects(await idb('projects', 'readonly', store => store.getAll()));
            const state = await idb('state', 'readonly', store => store.get('current'));
            if (cancelled) return;
            const wanted = state && state.projectId;
            const target = list.find(item => item.id === wanted) || list[0];
            if (target) {
              await loadProject(target.id);
              if (!cancelled) setProjects(sortProjects(list));
            } else {
              const id = 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
              const now = Date.now();
              const project = { id, name: '新建图册', order: [], meta: [], config: { ...DEFAULT_CONFIG }, createdAt: now, updatedAt: now };
              await idb('projects', 'readwrite', store => store.put(project));
              await idb('state', 'readwrite', store => store.put({ id: 'current', projectId: id }));
              projectIdRef.current = id;
              createdAtRef.current = now;
              if (!cancelled) {
                setProjectId(id);
                setProjects([project]);
              }
            }
          } catch (error) {
            /* 无历史或 IndexedDB 不可用：从空白开始 */
          } finally {
            if (!cancelled) {
              setRestoring(false);
              setRestored(true);
            }
          }
        })();
        return () => { cancelled = true; };
      }, []);

      useEffect(() => {
        if (!restored) return undefined;
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => { persistDraft(); }, 300);
        return () => clearTimeout(saveTimerRef.current);
      }, [photos, config, restored]);

      useEffect(() => {
        if (!restored) return undefined;
        const onLeave = () => { persistDraft(); };
        window.addEventListener('beforeunload', onLeave);
        return () => window.removeEventListener('beforeunload', onLeave);
      }, [restored]);

      // 面板被切走（卸载）时立刻落盘，避免最后几秒的编辑丢失
      const restoredRef = useRef(false);
      restoredRef.current = restored;
      useEffect(() => () => {
        clearTimeout(saveTimerRef.current);
        if (restoredRef.current) persistDraft();
      }, []);

      /* ---- 新建 / 切换 / 删除图册 ---- */
      const createEmptyProject = async name => {
        const id = 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const now = Date.now();
        // 图册名就是封面标题，所以新建时起的名字会同时成为封面标题。
        const bookTitle = String(name == null ? '' : name).trim().slice(0, 60) || '新建图册';
        const project = {
          id,
          name: bookTitle,
          order: [],
          meta: [],
          config: { ...DEFAULT_CONFIG, title: bookTitle },
          createdAt: now,
          updatedAt: now
        };
        await idb('projects', 'readwrite', store => store.put(project));
        await idb('state', 'readwrite', store => store.put({ id: 'current', projectId: id }));
        projectIdRef.current = id;
        createdAtRef.current = now;
        persistedRef.current = new Set();
        currentPageRef.current = 0;
        setProjectId(id);
        setPhotos([]);
        setSelectedId('');
        setConfig({ ...DEFAULT_CONFIG, title: bookTitle });
        setPublishMsg('');
        setPublishError('');
        setConflict(null);
        setReuse(false);
        setCopiedUrl('');
        setStructureVersion(v => v + 1);
        setProjects(prev => sortProjects([project].concat(prev.filter(item => item.id !== id))));
        setSavedAt('');
        return id;
      };

      const newProject = async name => {
        if (publishLockedRef.current) { setStatus(t('switchLocked')); return; }
        await persistDraft();
        revokeAll();
        await createEmptyProject(name);
        setNaming(false);
        setNewTitle('');
        setStatus(t('bookCreated'));
      };

      const switchProject = async id => {
        if (!id || id === projectIdRef.current) return;
        if (publishLockedRef.current) { setStatus(t('switchLocked')); return; }
        await persistDraft();
        revokeAll();
        const ok = await loadProject(id);
        if (ok) {
          await idb('state', 'readwrite', store => store.put({ id: 'current', projectId: id }));
          setStatus('');
        }
      };

      const removeProject = async id => {
        if (publishLockedRef.current) { setStatus(t('switchLocked')); return; }
        const target = projects.find(item => item.id === id);
        if (!target) return;
        for (const photoId of target.order || []) {
          try { await idb('images', 'readwrite', store => store.delete(photoId)); } catch (error) {}
        }
        await idb('projects', 'readwrite', store => store.delete(id));
        const rest = sortProjects(projects.filter(item => item.id !== id));
        setProjects(rest);
        setDeleteArm('');
        if (id !== projectIdRef.current) {
          setStatus('已删除图册');
          return;
        }
        revokeAll();
        if (rest.length) {
          await loadProject(rest[0].id);
          await idb('state', 'readwrite', store => store.put({ id: 'current', projectId: rest[0].id }));
        } else {
          await createEmptyProject();
        }
        setStatus('已删除图册');
      };

      /* ---- 派生图：缩略图与预览图，避免大图按原尺寸解码吃内存 ---- */
      const THUMB_EDGE = 320;
      const PREVIEW_EDGE = 900;

      const resizeImage = (file, maxEdge) => new Promise(resolve => {
        if (typeof createImageBitmap !== 'function') { resolve(null); return; }
        createImageBitmap(file).then(bitmap => {
          try {
            const edge = Math.max(bitmap.width, bitmap.height);
            const scale = Math.min(1, maxEdge / edge);
            const width = Math.max(1, Math.round(bitmap.width * scale));
            const height = Math.max(1, Math.round(bitmap.height * scale));
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            if (!ctx) { resolve(null); return; }
            ctx.drawImage(bitmap, 0, 0, width, height);
            canvas.toBlob(blob => resolve(blob), 'image/jpeg', 0.86);
          } catch (error) {
            resolve(null);
          } finally {
            if (typeof bitmap.close === 'function') bitmap.close();
          }
        }).catch(() => resolve(null));
      });

      const deriveImages = async file => ({
        thumb: await resizeImage(file, THUMB_EDGE),
        preview: await resizeImage(file, PREVIEW_EDGE)
      });

      /* ---- 图片导入 ---- */
      // 文件夹导入和部分系统里的图片会带空 MIME，所以类型不认识时按扩展名再判断。
      const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif|bmp|heic|heif|tiff?)$/i;
      const isImageFile = file => {
        if (!file || !file.name) return false;
        if (file.type && file.type.indexOf('image/') === 0) return true;
        return IMAGE_EXT.test(file.name);
      };
      // macOS 会往文件夹里塞 ._xxx 和 .DS_Store，这些不是图片，直接跳过。
      const isJunkFile = file => {
        const name = String(file.name || '');
        return name === '.DS_Store' || name.indexOf('._') === 0 || name.indexOf('Thumbs.db') === 0;
      };

      const addFiles = async fileList => {
        const files = Array.from(fileList || []).filter(f => isImageFile(f) && !isJunkFile(f));
        if (!files.length) return;
        // 选文件夹时按相对路径排序，保证导入顺序和文件名顺序一致；
        // 手动多选时保留系统给的顺序。
        if (files.some(file => file.webkitRelativePath)) {
          files.sort((a, b) => String(a.webkitRelativePath || a.name)
            .localeCompare(String(b.webkitRelativePath || b.name), undefined, { numeric: true, sensitivity: 'base' }));
        }
        const added = [];
        for (let index = 0; index < files.length; index += 1) {
          const file = files[index];
          const base = file.name.replace(/\.[^.]+$/, '');
          const url = URL.createObjectURL(file);
          setStatus(files.length > 1 ? `正在处理图片 ${index + 1}/${files.length}…` : '正在处理图片…');
          const derived = await deriveImages(file);
          added.push({
            id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
            file,
            url,
            thumbBlob: derived.thumb,
            previewBlob: derived.preview,
            thumbUrl: derived.thumb ? URL.createObjectURL(derived.thumb) : url,
            previewUrl: derived.preview ? URL.createObjectURL(derived.preview) : url,
            fileName: file.name,
            caption: base,
            note: '',
            alt: base,
            detail: '',
            specs: blankSpecs(specLabels)
          });
        }
        setPhotos(prev => prev.concat(added));
        if (!selectedId && added.length) setSelectedId(added[0].id);
        setStructureVersion(v => v + 1);
        setStatus('');
      };

      // 拖入文件夹时 dataTransfer.files 里没有内容，必须走 DirectoryEntry 自己遍历。
      // entry 只在事件同步阶段有效，所以调用方要先取出 entry 再异步读取。
      const readDroppedEntry = entry => new Promise(resolve => {
        if (!entry) { resolve([]); return; }
        if (entry.isFile) {
          entry.file(file => resolve([file]), () => resolve([]));
          return;
        }
        if (!entry.isDirectory || typeof entry.createReader !== 'function') { resolve([]); return; }
        const reader = entry.createReader();
        const collected = [];
        const readBatch = () => {
          reader.readEntries(entries => {
            if (!entries.length) { resolve(collected); return; }
            Promise.all(entries.map(readDroppedEntry)).then(lists => {
              lists.forEach(list => collected.push(...list));
              readBatch();
            });
          }, () => resolve(collected));
        };
        readBatch();
      });

      // 拖拽优先按目录项读取（支持整个文件夹），拿不到再退回普通文件列表。
      const addDroppedTransfer = dataTransfer => {
        if (!dataTransfer) return;
        const items = dataTransfer.items ? Array.from(dataTransfer.items) : [];
        const entries = items
          .map(item => (typeof item.webkitGetAsEntry === 'function' ? item.webkitGetAsEntry() : null))
          .filter(Boolean);
        if (!entries.length) { addFiles(dataTransfer.files); return; }
        Promise.all(entries.map(readDroppedEntry))
          .then(lists => addFiles([].concat(...lists)))
          .catch(() => addFiles(dataTransfer.files));
      };

      const revokePhoto = photo => {
        if (!photo) return;
        [photo.url, photo.thumbUrl, photo.previewUrl].forEach(url => {
          if (!url) return;
          try { URL.revokeObjectURL(url); } catch (error) {}
        });
      };

      const revokeAll = () => {
        photosRef.current.forEach(revokePhoto);
      };
      useEffect(() => () => revokeAll(), []);

      const removePhoto = id => {
        const target = photosRef.current.find(p => p.id === id);
        revokePhoto(target);
        const next = photosRef.current.filter(p => p.id !== id);
        setPhotos(next);
        if (!next.length) setSelectedId('');
        else if (!next.some(p => p.id === selectedId)) setSelectedId(next[0].id);
        setStructureVersion(v => v + 1);
      };

      const movePhoto = (from, to) => {
        if (from === to || from < 0 || to < 0) return;
        setPhotos(prev => {
          if (from >= prev.length || to >= prev.length) return prev;
          const next = prev.slice();
          const [moved] = next.splice(from, 1);
          next.splice(to, 0, moved);
          return next;
        });
        setStructureVersion(v => v + 1);
      };

      const updatePhoto = (id, patch) => {
        setPhotos(prev => prev.map(p => (p.id === id ? { ...p, ...patch } : p)));
      };

      const updateSpec = (id, index, key, value) => {
        setPhotos(prev => prev.map(p => {
          if (p.id !== id) return p;
          const specs = (p.specs || []).map((pair, i) => (i === index ? [key === 'label' ? value : pair[0], key === 'value' ? value : pair[1]] : pair));
          return { ...p, specs };
        }));
      };
      const addSpec = id => {
        setPhotos(prev => prev.map(p => (p.id === id ? { ...p, specs: (p.specs || []).concat([['', '']]) } : p)));
      };
      const removeSpec = (id, index) => {
        setPhotos(prev => prev.map(p => (p.id === id ? { ...p, specs: (p.specs || []).filter((_, i) => i !== index) } : p)));
      };

      /* ---- 预览 ---- */
      const previewState = () => ({
        config: configRef.current,
        photos: photosRef.current.map(p => ({ ...p, src: p.previewUrl || p.url }))
      });

      const patchPayload = () => ({
        config: {
          ...configRef.current,
          fontTitleStack: fontStack(configRef.current.fontTitle),
          fontBodyStack: fontStack(configRef.current.fontBody)
        },
        photos: photosRef.current.map(p => ({ caption: p.caption, note: p.note, detail: p.detail || '', specs: p.specs, src: p.previewUrl || p.url })),
        coverSrc: photosRef.current[0] ? (photosRef.current[0].previewUrl || photosRef.current[0].url) : '',
        themeVars: themeVars(configRef.current),
        styles: (() => {
          const source = configRef.current.textStyles || {};
          const out = {};
          Object.keys(source).forEach(path => {
            const style = source[path] || {};
            out[path] = {
              font: style.font ? fontStack(style.font) : '',
              size: style.size,
              tracking: style.tracking,
              color: style.color
            };
          });
          return out;
        })()
      });

      // 让预览跳到某一页（左栏点图时用）
      const gotoPage = page => {
        currentPageRef.current = page;
        const frame = iframeRef.current;
        const win = frame && frame.contentWindow;
        if (win && win.__lbGoto) {
          win.__lbGoto(page);
          pendingPageRef.current = null;
        } else {
          pendingPageRef.current = page;
        }
      };

      // 结构变化：重建 iframe，保留当前页
      useEffect(() => {
        if (restoring) return;
        const frame = iframeRef.current;
        if (!frame) return;
        if (frame.getAttribute('data-built') === 'v' + structureVersion) return;
        frame.setAttribute('data-built', 'v' + structureVersion);
        setFrameReady(false);
        frame.srcdoc = buildHtml(
          { config: configRef.current, photos: photosRef.current.map(p => ({ ...p, src: p.previewUrl || p.url })) },
          { editable: true, acceptDrop: true, assetPrefix: '', reportPage: true, initialPage: currentPageRef.current, detailLabel: t('detailBtn') }
        );
      }, [structureVersion, restoring]);

      // 文本 / 样式变化：增量更新，不重建
      useEffect(() => {
        if (!frameReady) return;
        const frame = iframeRef.current;
        if (!frame || !frame.contentWindow || !frame.contentWindow.__lbApply) return;
        try { frame.contentWindow.__lbApply(patchPayload()); } catch (e) {}
      }, [photos, config, frameReady]);

      // 预览内编辑回写
      useEffect(() => {
        const onMessage = event => {
          const frame = iframeRef.current;
          if (!frame || event.source !== frame.contentWindow) return;
          const data = event.data;
          if (!data || typeof data !== 'object') return;

          if (data.type === 'lb-focus' && typeof data.path === 'string') {
            setEditingPath(data.path);
            return;
          }
          if (data.type === 'lb-page' && typeof data.index === 'number') {
            currentPageRef.current = data.index;
            // 预览翻到某个 Look 时，左栏同步选中它
            const photoIndex = data.index - 2;
            const list = photosRef.current;
            if (photoIndex >= 0 && photoIndex < list.length) {
              setSelectedId(list[photoIndex].id);
            }
            return;
          }
          if (data.type === 'lb-drop' && Array.isArray(data.files)) {
            addFiles(data.files);
            return;
          }
          if (data.type !== 'lb-edit' || typeof data.path !== 'string') return;

          const path = data.path;
          const value = String(data.value == null ? '' : data.value);

          if (path.indexOf('look:') === 0) {
            const parts = path.split(':');
            const index = Number(parts[1]);
            const field = parts[2];
            setPhotos(prev => prev.map((p, i) => {
              if (i !== index) return p;
              return field === 'name' ? { ...p, caption: value, alt: value } : { ...p, note: value };
            }));
            return;
          }

          const mapping = {
            'cover:eyebrow': 'eyebrow',
            'cover:title': 'title',
            'cover:subtitle': 'subtitle',
            'toc:title': 'tocTitle',
            'toc:desc': 'tocDesc',
            'toc:stat': 'tocStat',
            'end:title': 'closingTitle',
            'end:desc': 'closingDesc',
            'end:contact': 'contact',
            'brand': 'brand',
            'hint': 'hint'
          };
          const key = mapping[path];
          if (key) setConfig(prev => ({ ...prev, [key]: value }));
        };
        window.addEventListener('message', onMessage);
        return () => window.removeEventListener('message', onMessage);
      }, []);

      const snapshotConfig = () => {
        try { return JSON.parse(JSON.stringify(configRef.current)); } catch (error) { return { ...configRef.current }; }
      };

      const snapshotPhotos = () => photosRef.current.map(photo => ({
        ...photo,
        detail: photo.detail || '',
        specs: (photo.specs || []).map(pair => [pair[0], pair[1]])
      }));

      // ZIP 与一键发布共用同一套导出准备：压缩图片、生成成品 HTML、取出字节。
      const prepareExport = async (cfg, list, onProgress) => {
        const encoded = [];
        for (let i = 0; i < list.length; i++) {
          if (onProgress) onProgress(`${t('compressing')} ${i + 1}/${list.length}…`);
          encoded.push(await encodeForWeb(list[i].file, EXPORT_EDGE));
        }
        const names = list.map((photo, i) => safeName(i, encoded[i].fileName));
        const exportPhotos = list.map((photo, i) => ({ ...photo, src: 'assets/' + names[i] }));
        const html = buildHtml({ config: cfg, photos: exportPhotos }, { editable: false, assetPrefix: 'assets/', detailLabel: t('detailBtn') });
        const htmlBytes = new TextEncoder().encode(html);
        const images = [];
        for (let i = 0; i < list.length; i++) {
          if (onProgress) onProgress(`${t('packing')} ${i + 1}/${list.length}…`);
          images.push({ name: names[i], bytes: new Uint8Array(await encoded[i].blob.arrayBuffer()) });
        }
        return { html, htmlBytes, images };
      };

      const exportZip = async () => {
        if (!photosRef.current.length) { setStatus(t('needPhotos')); return; }
        if (exporting) return;
        setExporting(true);
        try {
          const prepared = await prepareExport(snapshotConfig(), snapshotPhotos(), text => setStatus(text));
          const entries = [{ name: 'index.html', data: prepared.htmlBytes }];
          prepared.images.forEach(image => entries.push({ name: 'assets/' + image.name, data: image.bytes }));
          const blob = makeZip(entries);
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'lookbook.zip';
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
          setStatus(`${(blob.size / (1024 * 1024)).toFixed(1)} MB · ${t('exported')}`);
        } catch (error) {
          setStatus(String((error && error.message) || error));
        } finally {
          if (mountedRef.current) setExporting(false);
        }
      };

      /* ---- 发布到 Cloudflare Pages ---- */
      const persistBookPublish = async (bookId, patch) => {
        if (!bookId) return false;
        try {
          const record = await idb('projects', 'readonly', store => store.get(bookId));
          if (!record) return false;
          const previous = (record.config && record.config.publish) || {};
          record.config = { ...(record.config || {}), publish: { ...previous, ...patch } };
          record.updatedAt = Date.now();
          await idb('projects', 'readwrite', store => store.put(record));
          if (mountedRef.current) {
            setProjects(list => list.map(item => (
              item.id === bookId ? { ...item, config: record.config, updatedAt: record.updatedAt } : item
            )));
          }
          return true;
        } catch (error) {
          return false;
        }
      };

      const applyJobResult = async (next, bookId) => {
        if (!next || next.status !== 'success' || !next.url) return false;
        const binding = {
          projectName: next.projectName || '',
          url: next.url,
          accountId: next.accountId || connRef.current.accountId || '',
          at: Date.now()
        };
        if (bookId && bookId === projectIdRef.current) {
          if (!mountedRef.current) return false;
          setConfig(prev => {
            const publish = prev.publish || {};
            return {
              ...prev,
              publish: {
                ...publish,
                name: next.projectName || publish.name || '',
                lastJobId: next.id,
                binding
              }
            };
          });
          return true;
        }
        const patch = { lastJobId: next.id, binding };
        if (next.projectName) patch.name = next.projectName;
        return persistBookPublish(bookId, patch);
      };

      const jobErrorMessage = next => {
        const map = {
          'project-exists': t('conflictTitle'),
          'cloudflare-unauthorized': t('errToken'),
          'cloudflare-unreachable': t('errUnreachable'),
          'not-connected': t('errNotConnected'),
          'invalid-project-name': t('errProjectName'),
          'job-not-found': t('errJobNotFound'),
          'too-large': t('errTooLarge'),
          'unsupported-file': t('errUnsupportedFile'),
          'invalid-path': t('errInvalidPath')
        };
        return map[next && next.errorCode] || (next && next.error) || (next && next.message) || t('stageFailed');
      };

      const describeError = error => {
        if (!error) return t('serviceUnavailable');
        if (error.code === 'unauthorized') return t('sessionExpired');
        if (error.code === 'network') return t('serviceUnavailable');
        const map = {
          'invalid-request': t('errInvalidRequest'),
          'invalid-account-id': t('errAccountId'),
          'invalid-token': t('errToken'),
          'invalid-credentials': t('errCredentials'),
          'cloudflare-unauthorized': t('errToken'),
          'cloudflare-unreachable': t('errUnreachable'),
          'not-connected': t('errNotConnected'),
          'invalid-project-name': t('errProjectName'),
          'job-not-found': t('errJobNotFound'),
          'deploy-in-progress': t('errDeployInProgress'),
          'too-large': t('errTooLarge'),
          'unsupported-file': t('errUnsupportedFile'),
          'invalid-path': t('errInvalidPath')
        };
        return map[error.code] || error.message || t('serviceUnavailable');
      };

      const finishJob = async (next, bookId, quiet) => {
        if (!next) return;
        jobBookIdRef.current = bookId;
        if (mountedRef.current) {
          setJob(next);
          setJobBookId(bookId);
        }
        // 任务可能属于另一本图册：只把结果写回它自己的记录，绝不改动当前图册的提示和绑定。
        const isCurrentBook = !bookId || bookId === projectIdRef.current;
        if (next.status === 'success') {
          await applyJobResult(next, bookId);
          if (!quiet && mountedRef.current && isCurrentBook) {
            setPublishMsg(t('published'));
            setPublishError('');
            setConflict(null);
            setReuse(false);
          }
          return;
        }
        if (next.status === 'failed' && mountedRef.current && isCurrentBook) {
          if (next.errorCode === 'project-exists') {
            setConflict({ projectName: next.projectName || '' });
            setPublishError('');
            setPublishMsg('');
          } else {
            setPublishError(fillText(t('jobFailed'), { message: jobErrorMessage(next) }));
            setPublishMsg('');
          }
        }
      };

      const saveConnection = async testOnly => {
        if (connBusy || publishLockedRef.current) return;
        const accountId = accountDraft.trim().toLowerCase();
        const token = tokenDraft.trim();
        if (!/^[0-9a-f]{32}$/i.test(accountId)) {
          setPublishError(t('errAccountId'));
          return;
        }
        if (!token) {
          if (testOnly && connRef.current.connected && accountId === connRef.current.accountId) {
            setConnBusy('test');
            setPublishError('');
            try {
              const data = await api.state();
              if (!mountedRef.current) return;
              const next = { loaded: true, connected: !!data.connected, accountId: data.accountId ? String(data.accountId) : accountId };
              connRef.current = next;
              setConn(next);
              setPublishMsg(next.connected ? t('connectionExists') : t('needConnection'));
            } catch (error) {
              if (mountedRef.current) {
                setPublishError(describeError(error));
                setPublishMsg('');
              }
            } finally {
              if (mountedRef.current) setConnBusy('');
            }
            return;
          }
          setPublishError(t('errToken'));
          return;
        }
        setConnBusy(testOnly ? 'test' : 'save');
        setPublishError('');
        setPublishMsg(testOnly ? t('testing') : t('saving'));
        try {
          const data = await api.configure(accountId, token);
          if (!mountedRef.current) return;
          const nextAccount = data.accountId ? String(data.accountId) : accountId;
          const previousAccount = connRef.current.accountId;
          const next = { loaded: true, connected: true, accountId: nextAccount };
          connRef.current = next;
          setConn(next);
          setAccountDraft(nextAccount);
          // 保存成功后立刻清空 Token，避免它继续留在页面或后续状态里。
          setTokenDraft('');
          setConflict(null);
          setReuse(false);
          setPublishMsg(previousAccount && previousAccount !== nextAccount ? t('accountChanged') : t('connectionSaved'));
        } catch (error) {
          if (mountedRef.current) {
            setPublishError(describeError(error));
            setPublishMsg('');
          }
        } finally {
          if (mountedRef.current) setConnBusy('');
        }
      };

      const disconnectAccount = async () => {
        if (connBusy || publishLockedRef.current) return;
        setConnBusy('disconnect');
        setPublishError('');
        try {
          await api.disconnect();
          if (!mountedRef.current) return;
          const next = { loaded: true, connected: false, accountId: '' };
          connRef.current = next;
          setConn(next);
          setTokenDraft('');
          setConflict(null);
          setReuse(false);
          setPublishMsg(t('disconnected'));
        } catch (error) {
          if (mountedRef.current) {
            setPublishError(describeError(error));
            setPublishMsg('');
          }
        } finally {
          if (mountedRef.current) setConnBusy('');
        }
      };

      const deployBook = async () => {
        if (deploying || activeJob) return;
        if (!connRef.current.connected) { setPublishError(t('needConnection')); return; }
        if (!photosRef.current.length) { setPublishError(t('needPhotosPublish')); return; }
        // 张数在压缩之前就先拦住：否则要等所有图压完才在上传阶段失败。
        const photoCount = photosRef.current.length;
        if (photoCount > PUBLISH_MAX_PHOTOS) {
          setPublishError(fillText(t('tooManyPhotos'), { count: photoCount + 1, max: PUBLISH_MAX_FILES }));
          return;
        }
        const publish = configRef.current.publish || {};
        const projectName = projectSlug(publish.name || configRef.current.title || '') || fallbackProjectName(projectIdRef.current);
        if (!PROJECT_NAME_RE.test(projectName)) { setPublishError(t('needProjectName')); return; }
        // 本机记录已把这本书绑定到这个项目时，直接更新；只有未绑定的同名项目才需要显式复用。
        const binding = publish.binding;
        const boundNow = !!(binding && binding.url && binding.projectName === projectName
          && (!binding.accountId || binding.accountId === connRef.current.accountId));
        if (conflict && !reuse) { setPublishError(t('conflictTitle')); return; }
        const bookId = projectIdRef.current;
        setDeploying(true);
        setPublishError('');
        setPublishMsg(t('preparing'));
        try {
          const prepared = await prepareExport(snapshotConfig(), snapshotPhotos(), text => {
            if (mountedRef.current) setPublishMsg(text);
          });
          if (!mountedRef.current) return;
          setPublishMsg(t('uploading'));
          const files = [{ path: 'index.html', base64: bytesToBase64(prepared.htmlBytes) }].concat(
            prepared.images.map(image => ({ path: 'assets/' + image.name, base64: bytesToBase64(image.bytes) }))
          );
          const data = await api.deploy({
            projectName,
            files,
            reuse: !!(conflict && reuse) || boundNow
          });
          if (!mountedRef.current) return;
          const next = normalizeJob(data.job);
          if (!next || !next.id) throw Object.assign(new Error('invalid job'), { code: 'invalid-request' });
          jobBookIdRef.current = bookId;
          setJobBookId(bookId);
          setJob(next);
          setDeploying(false);
          setConflict(null);
          setReuse(false);
          if (bookId === projectIdRef.current) {
            setConfig(prev => ({
              ...prev,
              publish: { ...(prev.publish || {}), name: projectName, lastJobId: next.id }
            }));
          } else {
            persistBookPublish(bookId, { name: projectName, lastJobId: next.id });
          }
          if (next.status === 'queued' || next.status === 'running') {
            setPublishMsg(t('jobStarted'));
          } else {
            await finishJob(next, bookId);
          }
        } catch (error) {
          if (!mountedRef.current) return;
          setDeploying(false);
          if (error.code === 'project-exists') {
            setConflict({ projectName: (error.details && error.details.projectName) || projectName });
            setPublishError('');
            setPublishMsg('');
            return;
          }
          if (error.code === 'deploy-in-progress' && error.details && error.details.jobId) {
            try {
              const data = await api.job(error.details.jobId);
              const next = normalizeJob(data.job);
              if (next && mountedRef.current) {
                jobBookIdRef.current = bookId;
                setJobBookId(bookId);
                setJob(next);
                if (bookId === projectIdRef.current) {
                  setConfig(prev => ({
                    ...prev,
                    publish: { ...(prev.publish || {}), name: projectName, lastJobId: next.id }
                  }));
                } else {
                  persistBookPublish(bookId, { name: projectName, lastJobId: next.id });
                }
                if (next.status === 'queued' || next.status === 'running') {
                  setPublishMsg(t('jobResume'));
                } else {
                  await finishJob(next, bookId);
                }
                return;
              }
            } catch (inner) {}
          }
          setPublishError(describeError(error));
          setPublishMsg('');
        }
      };

      const shareLink = url => {
        try {
          const parsed = new URL(String(url || ''));
          return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '';
        } catch (error) {
          return '';
        }
      };

      const copyShareUrl = async url => {
        const href = shareLink(url);
        if (!href) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(href);
          } else {
            const area = document.createElement('textarea');
            area.value = href;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            const copied = document.execCommand('copy');
            area.remove();
            if (!copied) throw new Error('copy failed');
          }
          setCopiedUrl(href);
          setPublishError('');
          clearTimeout(copyTimerRef.current);
          copyTimerRef.current = setTimeout(() => { setCopiedUrl(''); }, 2500);
        } catch (error) {
          setPublishError(t('copyFailed'));
        }
      };

      const openShareUrl = url => {
        const href = shareLink(url);
        if (!href) return;
        const link = document.createElement('a');
        link.href = href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        link.remove();
      };

      useEffect(() => () => { clearTimeout(copyTimerRef.current); }, []);

      /* ---- 打开面板时恢复发布状态（可续接未完成任务） ---- */
      useEffect(() => {
        if (!restored) return undefined;
        let cancelled = false;
        (async () => {
          try {
            const data = await api.state();
            if (cancelled || !mountedRef.current) return;
            const nextConn = {
              loaded: true,
              connected: !!data.connected,
              accountId: data.accountId ? String(data.accountId) : ''
            };
            connRef.current = nextConn;
            setConn(nextConn);
            if (nextConn.accountId) setAccountDraft(nextConn.accountId);

            const incoming = normalizeJob(data.job);
            if (!incoming || !incoming.id) return;

            let bookId = '';
            let matchedByJobId = false;
            try {
              const list = await idb('projects', 'readonly', store => store.getAll());
              const byId = list.find(item => item.config && item.config.publish && item.config.publish.lastJobId === incoming.id);
              if (byId) {
                bookId = byId.id;
                matchedByJobId = true;
              } else if (incoming.projectName) {
                const byName = list.find(item => {
                  const publish = item.config && item.config.publish;
                  return publish && (publish.name === incoming.projectName || (publish.binding && publish.binding.projectName === incoming.projectName));
                });
                if (byName) bookId = byName.id;
              }
            } catch (error) {}
            if (cancelled || !mountedRef.current) return;

            const active = incoming.status === 'queued' || incoming.status === 'running';
            if (active) {
              jobBookIdRef.current = bookId;
              setJob(incoming);
              setJobBookId(bookId);
              setPublishOpen(true);
              setPublishMsg(t('jobResume'));
              if (bookId === projectIdRef.current) {
                setConfig(prev => ({
                  ...prev,
                  publish: { ...(prev.publish || {}), name: incoming.projectName || (prev.publish && prev.publish.name) || '', lastJobId: incoming.id }
                }));
              } else if (bookId) {
                const patch = { lastJobId: incoming.id };
                if (incoming.projectName) patch.name = incoming.projectName;
                persistBookPublish(bookId, patch);
              }
              return;
            }

            if (incoming.status === 'success' && bookId) {
              await applyJobResult(incoming, bookId);
              if (!cancelled && mountedRef.current && bookId === projectIdRef.current) {
                setJob(incoming);
                setJobBookId(bookId);
              }
              return;
            }

            if (matchedByJobId && incoming.status === 'failed' && bookId === projectIdRef.current) {
              setJob(incoming);
              setJobBookId(bookId);
              setPublishError(fillText(t('jobFailed'), { message: jobErrorMessage(incoming) }));
            }
          } catch (error) {
            if (cancelled || !mountedRef.current) return;
            setConn({ loaded: true, connected: false, accountId: '' });
            setPublishError(describeError(error));
          }
        })();
        return () => { cancelled = true; };
      }, [restored]);

      /* ---- 轮询发布任务；卸载或换任务时停掉旧轮询 ---- */
      useEffect(() => {
        if (!job || !job.id) return undefined;
        if (job.status !== 'queued' && job.status !== 'running') return undefined;
        let cancelled = false;
        let timer = null;
        let failures = 0;
        const tick = async () => {
          try {
            const data = await api.job(job.id);
            if (cancelled || !mountedRef.current) return;
            const next = normalizeJob(data.job);
            if (!next) throw Object.assign(new Error('invalid job'), { code: 'invalid-request' });
            failures = 0;
            setPublishError('');
            setJob(next);
            if (next.status === 'queued' || next.status === 'running') {
              timer = setTimeout(tick, 1200);
            } else {
              await finishJob(next, jobBookIdRef.current);
            }
          } catch (error) {
            if (cancelled || !mountedRef.current) return;
            failures += 1;
            if (error.code === 'job-not-found') {
              const failed = { ...job, status: 'failed', errorCode: 'job-not-found', error: error.message };
              setJob(failed);
              setPublishError(t('errJobNotFound'));
              return;
            }
            setPublishError(describeError(error));
            timer = setTimeout(tick, Math.min(1200 * failures, 6000));
          }
        };
        timer = setTimeout(tick, 600);
        return () => {
          cancelled = true;
          clearTimeout(timer);
        };
      }, [job && job.id]);

      /* ---- 文本框样式 ---- */
      const ROLE_LABEL = {
        'cover:eyebrow': '封面眉标',
        'cover:title': '封面标题',
        'cover:subtitle': '封面引言',
        'toc:title': '目录标题',
        'toc:stat': '目录统计',
        'toc:desc': '目录说明',
        'look:name': '造型名称',
        'look:note': '造型描述',
        'end:title': '结束页标题',
        'end:desc': '结束页说明',
        'end:contact': '联系方式',
        'brand': '顶栏文字'
      };
      const ROLE_COLOR = {
        'cover:eyebrow': '#f9f4ed',
        'cover:title': '#f9f4ed',
        'cover:subtitle': '#f9f4ed',
        'end:title': '#fff3e4',
        'end:desc': '#ead8c5',
        'end:contact': '#fff3e4',
        'look:note': '#6b5a4e',
        'toc:desc': '#6b5a4e'
      };
      const LOOK_KEYS = ['fontTitle', 'fontBody', 'titleSize', 'titleTracking', 'ink', 'paper', 'accent'];

      const roleOf = path => String(path || '').replace(/^look:\d+:/, 'look:');

      // 「同类」按视觉类别分组：标题 / 正文 / 辅助文字
      const GROUP_OF = {
        'cover:title': 'title',
        'toc:title': 'title',
        'look:name': 'title',
        'end:title': 'title',
        'cover:subtitle': 'body',
        'toc:desc': 'body',
        'look:note': 'body',
        'end:desc': 'body',
        'cover:eyebrow': 'meta',
        'toc:stat': 'meta',
        'end:contact': 'meta',
        'brand': 'meta'
      };
      const GROUP_LABEL = { title: '标题', body: '正文', meta: '辅助文字' };
      const groupOf = path => GROUP_OF[roleOf(path)] || roleOf(path);
      const groupTargets = path => {
        const group = groupOf(path);
        return editPaths().filter(item => groupOf(item) === group);
      };

      const editPaths = () => {
        const list = ['cover:eyebrow', 'cover:title', 'cover:subtitle', 'toc:title', 'toc:desc', 'toc:stat', 'end:title', 'end:desc', 'end:contact', 'brand'];
        photosRef.current.forEach((_, index) => {
          list.push(`look:${index}:name`, `look:${index}:note`);
        });
        return list;
      };

      const currentStyle = () => ((config.textStyles || {})[editingPath]) || {};

      const setTextStyle = patch => {
        if (!editingPath) return;
        setConfig(prev => ({
          ...prev,
          textStyles: {
            ...(prev.textStyles || {}),
            [editingPath]: { ...((prev.textStyles || {})[editingPath] || {}), ...patch }
          }
        }));
      };

      const removeTextStyle = path => {
        if (!path) return;
        setConfig(prev => {
          const next = { ...(prev.textStyles || {}) };
          delete next[path];
          return { ...prev, textStyles: next };
        });
      };

      const applyToSiblings = () => {
        if (!editingPath) return;
        const style = currentStyle();
        const hasStyle = Object.keys(style).length > 0;
        const targets = groupTargets(editingPath);
        if (!targets.length) return;
        setConfig(prev => {
          const next = { ...(prev.textStyles || {}) };
          targets.forEach(path => {
            if (hasStyle) next[path] = { ...style };
            else delete next[path]; // 当前是默认样式：让同类一起回到默认
          });
          return { ...prev, textStyles: next };
        });
        const label = GROUP_LABEL[groupOf(editingPath)] || '同类';
        setStatus(hasStyle
          ? `已应用到 ${targets.length} 个${label}文本框`
          : `已让 ${targets.length} 个${label}文本框恢复默认`);
      };

      const applyTemplate = template => {
        setConfig(prev => {
          const next = { ...prev, templateId: template ? template.id : '' };
          if (template) {
            TEMPLATE_KEYS.forEach(key => { next[key] = template[key]; });
            next.textStyles = {};
            Object.keys(template.copy || {}).forEach(key => {
              // 只替换仍是默认值的文案，避免覆盖用户已经写好的内容
              if (prev[key] === DEFAULT_CONFIG[key] || prev[key] === undefined) {
                next[key] = template.copy[key];
              }
            });
          } else {
            TEMPLATE_KEYS.forEach(key => { next[key] = DEFAULT_CONFIG[key]; });
            next.textStyles = {};
          }
          return next;
        });
        setEditingPath('');
        setRestoreArm(false);
        setStatus(template ? `已套用模板：${template.name}` : '已恢复默认外观');
      };

      const restoreDefaultLook = () => {
        setConfig(prev => {
          const next = { ...prev, textStyles: {} };
          LOOK_KEYS.forEach(key => { next[key] = DEFAULT_CONFIG[key]; });
          return next;
        });
        setEditingPath('');
        setRestoreArm(false);
        setStatus('已恢复默认外观');
      };

      /* ---- 样式 ---- */
      const field = (label, key, kind) => {
        if (kind === 'color') {
          return h('label', { className: 'lb-field' },
            h('span', null, label),
            h('input', {
              type: 'color',
              value: config[key],
              onChange: e => setConfig(prev => ({ ...prev, [key]: e.target.value }))
            }));
        }
        if (kind === 'text') {
          return h('label', { className: 'lb-field' },
            h('span', null, label),
            h('input', {
              value: config[key],
              onChange: e => setConfig(prev => ({ ...prev, [key]: e.target.value }))
            }));
        }
        if (kind === 'area') {
          return h('label', { className: 'lb-field' },
            h('span', null, label),
            h('textarea', {
              value: config[key],
              rows: 3,
              onChange: e => setConfig(prev => ({ ...prev, [key]: e.target.value }))
            }));
        }
        if (kind === 'font') {
          return h('label', { className: 'lb-field' },
            h('span', null, label),
            h('select', {
              value: config[key],
              onChange: e => setConfig(prev => ({ ...prev, [key]: e.target.value }))
            }, FONT_OPTIONS.map(([value, text]) => h('option', { key: value, value }, text))));
        }
        const isRange = kind === 'range';
        return h('label', { className: 'lb-field' },
          h('span', null, `${label}: ${config[key]}`),
          h('input', {
            type: isRange ? 'range' : 'number',
            min: isRange ? (key === 'titleTracking' ? -0.02 : 48) : undefined,
            max: isRange ? (key === 'titleTracking' ? 0.12 : 140) : undefined,
            step: isRange ? 0.005 : undefined,
            value: config[key],
            onChange: e => setConfig(prev => ({ ...prev, [key]: Number(e.target.value) }))
          }));
      };

      const publishData = config.publish || {};
      const publishName = publishData.name || '';
      const effectiveProjectName = projectSlug(publishName || config.title || '') || fallbackProjectName(projectId);
      const publishBinding = publishData.binding || null;
      const isBound = !!(publishBinding && publishBinding.url && publishBinding.projectName === effectiveProjectName
        && (!publishBinding.accountId || !conn.accountId || publishBinding.accountId === conn.accountId));
      const shareUrl = shareLink(
        (job && job.status === 'success' && jobBookId && jobBookId === projectId ? job.url : '')
        || (publishBinding && publishBinding.url)
        || ''
      );
      const canDeploy = !!conn.connected && !!photos.length && !publishLocked
        && photos.length <= PUBLISH_MAX_PHOTOS
        && PROJECT_NAME_RE.test(effectiveProjectName) && (!conflict || reuse);
      const jobElsewhere = !!(activeJob && jobBookId && jobBookId !== projectId);
      const stageText = job
        ? (STAGE_KEYS[job.stage] ? t(STAGE_KEYS[job.stage]) : (job.message || t('publishing')))
        : '';
      const publishLabel = (deploying || activeJob)
        ? t('publishing')
        : conflict
          ? t('reusePublish')
          : isBound
            ? t('updatePublish')
            : t('publish');

      return h('div', {
        className: 'lb-root' + (dragging ? ' lb-dragging' : ''),
        onDragOver: e => {
          e.preventDefault();
          e.stopPropagation();
          if (!dragging) setDragging(true);
        },
        onDragLeave: e => {
          e.stopPropagation();
          if (e.currentTarget === e.target) setDragging(false);
        },
        onDrop: e => {
          e.preventDefault();
          e.stopPropagation();
          setDragging(false);
          if (e.dataTransfer) addDroppedTransfer(e.dataTransfer);
        }
      },
        h('div', { className: 'lb-top' },
          h('div', { className: 'lb-heading' },
            h('h1', null, t('launcher')),
            h('p', null, t('subtitle')),
            h('div', { className: 'lb-projects' },
              h('select', {
                className: 'lb-project-select',
                value: projectId,
                disabled: publishLocked,
                onChange: e => switchProject(e.target.value),
                title: publishLocked ? t('switchLocked') : '切换图册',
                'aria-label': '切换图册'
              }, projects.length
                ? projects.map(item => h('option', { key: item.id, value: item.id }, `${item.name || '未命名图册'} · ${formatTime(item.updatedAt)}`))
                : h('option', { value: '' }, '新建图册')),
              naming ? h('span', { className: 'lb-newbook' },
                h('input', {
                  className: 'lb-project-select',
                  ref: newTitleRef,
                  value: newTitle,
                  placeholder: t('newBookPlaceholder'),
                  maxLength: 60,
                  'aria-label': t('newBookTitle'),
                  autoComplete: 'off',
                  spellCheck: false,
                  disabled: publishLocked,
                  onChange: e => setNewTitle(e.target.value),
                  onKeyDown: e => {
                    if (e.key === 'Enter') { e.preventDefault(); newProject(newTitle); }
                    else if (e.key === 'Escape') { e.preventDefault(); setNaming(false); setNewTitle(''); }
                  }
                }),
                h('button', {
                  className: 'lb-btn lb-btn-sm lb-btn-primary',
                  type: 'button',
                  disabled: publishLocked,
                  onClick: () => newProject(newTitle),
                  title: t('newBookEmpty')
                }, t('createBook')),
                h('button', {
                  className: 'lb-btn lb-btn-sm',
                  type: 'button',
                  onClick: () => { setNaming(false); setNewTitle(''); }
                }, t('cancelBook'))
              ) : h('button', {
                className: 'lb-btn lb-btn-sm',
                type: 'button',
                disabled: publishLocked,
                onClick: () => { setNaming(true); setNewTitle(''); },
                title: publishLocked ? t('switchLocked') : t('newBookTitle')
              }, t('newBook')),
              h('button', {
                className: 'lb-btn lb-btn-sm' + (deleteArm && deleteArm === projectId ? ' lb-danger' : ''),
                type: 'button',
                disabled: publishLocked,
                onClick: () => {
                  if (deleteArm === projectId) { removeProject(projectId); return; }
                  setDeleteArm(projectId);
                  setTimeout(() => setDeleteArm(current => (current === projectId ? '' : current)), 3000);
                },
                title: publishLocked ? t('switchLocked') : '删除当前图册（再点一次确认）'
              }, deleteArm === projectId ? '确认删除' : '删除'))),
          h('div', { className: 'lb-actions' },
            savedAt ? h('span', { className: 'lb-saved' }, `已自动保存 ${savedAt}`) : null,
            h('button', {
              className: 'lb-btn lb-btn-primary',
              type: 'button',
              disabled: exporting,
              onClick: exportZip
            }, exporting ? t('exporting') : t('export')),
            h('button', {
              className: 'lb-btn lb-btn-sm' + (publishOpen ? ' lb-btn-primary' : ''),
              type: 'button',
              'aria-expanded': publishOpen ? 'true' : 'false',
              title: t('publishOpen'),
              onClick: () => setPublishOpen(open => !open)
            }, `${t('publish')} ${publishOpen ? '▾' : '▸'}`))),

        publishOpen ? h('section', { className: 'lb-publish', 'aria-label': t('publishOpen') },
          h('div', { className: 'lb-publish-head' },
            h('div', null,
              h('h2', null, t('publishOpen')),
              h('p', { className: 'lb-note' }, t('publishSubtitle'))),
            h('span', { className: 'lb-publish-state' },
              h('span', { className: 'lb-dot' + (conn.connected ? ' ok' : '') }),
              !conn.loaded
                ? t('publishLoading')
                : conn.connected
                  ? `${t('publishConnected')}${conn.accountId ? ' · ' + conn.accountId : ''}`
                  : t('publishDisconnected'))),

          h('div', { className: 'lb-publish-grid' },
            h('label', { className: 'lb-field' },
              h('span', null, t('accountId')),
              h('input', {
                value: accountDraft,
                placeholder: t('accountIdPlaceholder'),
                autoComplete: 'off',
                spellCheck: false,
                disabled: !conn.loaded || !!connBusy || publishLocked,
                onChange: e => setAccountDraft(e.target.value)
              })),
            h('label', { className: 'lb-field' },
              h('span', null, t('apiToken')),
              h('input', {
                type: 'password',
                value: tokenDraft,
                placeholder: conn.connected ? t('tokenSavedPlaceholder') : t('tokenPlaceholder'),
                autoComplete: 'new-password',
                spellCheck: false,
                disabled: !conn.loaded || !!connBusy || publishLocked,
                onChange: e => setTokenDraft(e.target.value)
              })),
            h('div', { className: 'lb-publish-buttons' },
              h('button', {
                className: 'lb-btn lb-btn-sm',
                type: 'button',
                disabled: !conn.loaded || !!connBusy || publishLocked || !accountDraft.trim() || !tokenDraft.trim(),
                onClick: () => saveConnection(false)
              }, connBusy === 'save' ? t('saving') : t('save')),
              h('button', {
                className: 'lb-btn lb-btn-sm',
                type: 'button',
                disabled: !conn.loaded || !!connBusy || publishLocked || !accountDraft.trim(),
                onClick: () => saveConnection(true)
              }, connBusy === 'test' ? t('testing') : t('test')),
              h('button', {
                className: 'lb-btn lb-btn-sm lb-danger',
                type: 'button',
                disabled: !conn.loaded || !!connBusy || publishLocked || !conn.connected,
                onClick: disconnectAccount
              }, connBusy === 'disconnect' ? t('disconnecting') : t('disconnect')))),

          h('p', { className: 'lb-note' }, t('tokenNote')),
          h('div', { className: 'lb-publish-divider' }),

          h('label', { className: 'lb-field' },
            h('span', null, t('projectName')),
            h('input', {
              value: publishName,
              placeholder: projectSlug(config.title) || fallbackProjectName(projectId) || t('projectNamePlaceholder'),
              autoComplete: 'off',
              spellCheck: false,
              disabled: publishLocked,
              onChange: e => {
                const value = e.target.value;
                setConfig(prev => ({
                  ...prev,
                  publish: { ...(prev.publish || {}), name: value }
                }));
                setConflict(null);
                setReuse(false);
              }
            })),
          h('p', { className: 'lb-note' }, t('projectNameHint')),
          photos.length ? h('p', { className: 'lb-note' + (photos.length > PUBLISH_MAX_PHOTOS ? ' lb-publish-error' : '') },
            fillText(t('publishCount'), { count: photos.length, max: PUBLISH_MAX_PHOTOS }) + ' · ' + t('publishSizeHint')) : null,

          h('div', { className: 'lb-publish-actions' },
            h('button', {
              className: 'lb-btn lb-btn-primary',
              type: 'button',
              disabled: !canDeploy,
              title: !conn.connected
                ? t('needConnection')
                : !photos.length
                  ? t('needPhotosPublish')
                  : photos.length > PUBLISH_MAX_PHOTOS
                    ? fillText(t('tooManyPhotos'), { count: photos.length + 1, max: PUBLISH_MAX_FILES })
                    : !PROJECT_NAME_RE.test(effectiveProjectName)
                    ? t('needProjectName')
                    : conflict && !reuse
                      ? t('reuse')
                      : undefined,
              onClick: deployBook
            }, publishLabel),
            isBound && publishBinding ? h('span', { className: 'lb-note' }, fillText(t('boundTo'), { name: publishBinding.projectName })) : null),

          h('p', { className: 'lb-publish-public' }, t('publishPublic')),

          conflict ? h('div', { className: 'lb-publish-warn' },
            h('strong', null, t('conflictTitle')),
            h('p', null, fillText(t('conflictBody'), { name: conflict.projectName || effectiveProjectName })),
            h('label', { className: 'lb-check' },
              h('input', {
                type: 'checkbox',
                checked: reuse,
                onChange: e => setReuse(e.target.checked)
              }),
              h('span', null, t('reuse')))) : null,

          (activeJob || (job && jobBookId === projectId)) ? h('div', { className: 'lb-publish-job' },
            h('div', { className: 'lb-publish-job-head' },
              h('strong', null, stageText),
              h('span', null, `${job.progress}%`)),
            h('div', { className: 'lb-progress' },
              h('span', { style: { width: Math.max(0, Math.min(100, job.progress)) + '%' } })),
            jobElsewhere
              ? h('p', { className: 'lb-publish-note' }, fillText(t('jobOtherBook'), { name: job.projectName }))
              : null,
            job.status === 'failed'
              ? h('p', { className: 'lb-publish-note lb-publish-error' }, jobErrorMessage(job))
              : null) : null,

          shareUrl ? h('div', { className: 'lb-publish-url' },
            h('span', { className: 'lb-publish-note' }, t('lastPublished')),
            h('code', null, shareUrl),
            h('button', {
              className: 'lb-btn lb-btn-sm',
              type: 'button',
              onClick: () => copyShareUrl(shareUrl)
            }, copiedUrl === shareUrl ? t('copied') : t('copyUrl')),
            h('button', {
              className: 'lb-btn lb-btn-sm',
              type: 'button',
              onClick: () => openShareUrl(shareUrl)
            }, t('openUrl'))) : null,

          publishError ? h('p', { className: 'lb-publish-note lb-publish-error', role: 'alert' }, publishError) : null,
          publishMsg ? h('p', { className: 'lb-publish-note', role: 'status' }, publishMsg) : null
        ) : null,

        h('div', { className: 'lb-body' },
          /* 左栏 */
          h('aside', { className: 'lb-pane lb-left' },
            h('button', {
              className: 'lb-drop',
              type: 'button',
              onClick: () => fileInputRef.current && fileInputRef.current.click()
            },
              h('strong', null, dragging ? t('dropActive') : t('drop')),
              h('span', null, t('coverTip'))),
            h('div', { className: 'lb-pick' },
              h('button', {
                className: 'lb-btn lb-btn-sm',
                type: 'button',
                onClick: () => fileInputRef.current && fileInputRef.current.click()
              }, t('pickFiles')),
              h('button', {
                className: 'lb-btn lb-btn-sm',
                type: 'button',
                onClick: () => dirInputRef.current && dirInputRef.current.click()
              }, t('pickFolder'))),
            h('input', {
              ref: fileInputRef,
              type: 'file',
              accept: 'image/*,.jpg,.jpeg,.png,.webp,.avif,.gif,.bmp,.heic,.heif,.tif,.tiff',
              multiple: true,
              style: { display: 'none' },
              onChange: e => { addFiles(e.target.files); e.target.value = ''; }
            }),
            // 选文件夹：一次把整个目录里的图片按顺序全部导入
            h('input', {
              ref: dirInputRef,
              type: 'file',
              multiple: true,
              webkitdirectory: '',
              directory: '',
              style: { display: 'none' },
              onChange: e => { addFiles(e.target.files); e.target.value = ''; }
            }),

            photos.length ? h('section', { className: 'lb-section' },
              h('h2', null, `${t('order')} · ${photos.length}`),
              h('div', { className: 'lb-thumbs' }, photos.map((photo, index) => h('div', {
                key: photo.id,
                className: 'lb-thumb' + (selected && selected.id === photo.id ? ' active' : ''),
                draggable: true,
                onDragStart: e => {
                  dragIndexRef.current = index;
                  try {
                    e.dataTransfer.setData('text/plain', String(index));
                    e.dataTransfer.effectAllowed = 'move';
                  } catch (err) {}
                },
                onDragOver: e => e.preventDefault(),
                onDrop: e => {
                  e.preventDefault();
                  e.stopPropagation();
                  const from = dragIndexRef.current;
                  dragIndexRef.current = -1;
                  if (from >= 0) movePhoto(from, index);
                },
                onClick: () => { setSelectedId(photo.id); gotoPage(index + 2); },
                title: photo.caption
              },
                h('img', { src: photo.thumbUrl || photo.url, alt: photo.caption, draggable: false }),
                h('span', { className: 'lb-thumb-index' }, pad2(index + 1)),
                index === 0 ? h('span', { className: 'lb-thumb-cover' }, t('cover')) : null,
                h('button', {
                  className: 'lb-thumb-remove',
                  type: 'button',
                  title: t('removeLook'),
                  onClick: e => { e.stopPropagation(); removePhoto(photo.id); }
                }, '×')
              )))) : null,

            selected ? h('section', { className: 'lb-section' },
              h('h2', null, t('selected')),
              h('label', { className: 'lb-field' },
                h('span', null, t('lookName')),
                h('input', {
                  value: selected.caption,
                  onChange: e => updatePhoto(selected.id, { caption: e.target.value, alt: e.target.value })
                })),
              h('label', { className: 'lb-field' },
                h('span', null, t('lookNote')),
                h('textarea', {
                  rows: 2,
                  value: selected.note,
                  onChange: e => updatePhoto(selected.id, { note: e.target.value })
                })),
              h('h3', { className: 'lb-subhead' }, t('specs')),
              h('div', { className: 'lb-specs' }, (selected.specs || []).map((pair, index) => h('div', {
                key: index,
                className: 'lb-spec-row'
              },
                h('input', {
                  className: 'lb-spec-key',
                  value: pair[0],
                  placeholder: t('specKey'),
                  onChange: e => updateSpec(selected.id, index, 'label', e.target.value)
                }),
                h('input', {
                  className: 'lb-spec-value',
                  value: pair[1],
                  placeholder: t('specValue'),
                  onChange: e => updateSpec(selected.id, index, 'value', e.target.value)
                }),
                h('button', {
                  className: 'lb-spec-remove',
                  type: 'button',
                  onClick: () => removeSpec(selected.id, index)
                }, '×')
              ))),
              h('button', {
                className: 'lb-btn lb-btn-ghost',
                type: 'button',
                onClick: () => addSpec(selected.id)
              }, `＋ ${t('addSpec')}`),
              h('label', { className: 'lb-field lb-detail-field' },
                h('span', null, `${t('detail')}（${(selected.detail || '').length}/50）`),
                h('textarea', {
                  rows: 3,
                  maxLength: 50,
                  placeholder: t('detailHint'),
                  value: selected.detail || '',
                  onChange: e => updatePhoto(selected.id, { detail: e.target.value.slice(0, 50) })
                }))
            ) : null
          ),

          /* 中栏：手机尺寸的真实预览 */
          h('main', { className: 'lb-pane lb-center' },
            h('div', { className: 'lb-preview-bar' },
              h('span', { className: 'lb-preview-label' }, t('preview')),
              h('span', { className: 'lb-preview-hint' }, `${PHONE_W} × ${PHONE_H}`)),
            h('div', { className: 'lb-frame-wrap', ref: wrapRef },
              h('div', { className: 'lb-phone', style: { transform: `scale(${phoneScale})` } },
                restoring
                  ? h('div', { className: 'lb-frame-empty' },
                      h('strong', null, '正在恢复草稿…'),
                      h('span', null, '上次的图片和文案会从这里继续。'))
                  : photos.length
                    ? h('iframe', {
                        ref: iframeRef,
                        className: 'lb-frame',
                        title: t('preview'),
                        onLoad: () => {
                          setFrameReady(true);
                          const pending = pendingPageRef.current;
                          if (pending != null) {
                            pendingPageRef.current = null;
                            const win = iframeRef.current && iframeRef.current.contentWindow;
                            if (win && win.__lbGoto) win.__lbGoto(pending);
                          }
                        }
                      })
                      : h('div', { className: 'lb-frame-empty' },
                          h('strong', null, t('drop')),
                          h('span', null, t('coverTip')))))),

          /* 右栏 */
          h('aside', { className: 'lb-pane lb-right' },
            h('section', { className: 'lb-section' },
              h('h2', null, '模板'),
              h('label', { className: 'lb-field' },
                h('select', {
                  value: config.templateId || '',
                  onChange: e => applyTemplate(TEMPLATES.find(item => item.id === e.target.value) || null)
                },
                  [h('option', { key: '', value: '' }, '默认（内置）')].concat(
                    TEMPLATES.map(item => h('option', { key: item.id, value: item.id }, item.name))
                  ))),
              h('p', { className: 'lb-note' },
                (TEMPLATES.find(item => item.id === config.templateId) || {}).scene || '选一套模板快速定调，之后还能逐项微调。')),

            h('section', { className: 'lb-section' },
              h('h2', null, '文本框样式'),
              editingPath
                ? h('div', { className: 'lb-target' }, ROLE_LABEL[roleOf(editingPath)] || '当前文本框')
                : h('p', { className: 'lb-note' }, '点击预览里的文字，这里会显示它的字体、字号、字距和颜色。')),

            editingPath ? h('section', { className: 'lb-section' },
              h('label', { className: 'lb-field' },
                h('span', null, '字体'),
                h('select', {
                  value: currentStyle().font || (groupOf(editingPath) === 'title' ? 'serif' : 'sans'),
                  onChange: e => setTextStyle({ font: e.target.value })
                }, FONT_OPTIONS.map(([value, text]) => h('option', { key: value, value }, text)))),
              h('label', { className: 'lb-field' },
                h('span', null, `字号：${Math.round((currentStyle().size || 1) * 100)}%`),
                h('input', {
                  type: 'range',
                  min: 0.6,
                  max: 2.2,
                  step: 0.05,
                  value: currentStyle().size || 1,
                  onChange: e => setTextStyle({ size: Number(e.target.value) })
                })),
              h('label', { className: 'lb-field' },
                h('span', null, `字距：${currentStyle().tracking === undefined ? '默认' : currentStyle().tracking}`),
                h('input', {
                  type: 'range',
                  min: -0.02,
                  max: 0.2,
                  step: 0.005,
                  value: currentStyle().tracking === undefined ? 0.04 : currentStyle().tracking,
                  onChange: e => setTextStyle({ tracking: Number(e.target.value) })
                })),
              h('label', { className: 'lb-field' },
                h('span', null, '文字颜色'),
                h('input', {
                  type: 'color',
                  value: currentStyle().color || ROLE_COLOR[roleOf(editingPath)] || '#281d17',
                  onChange: e => setTextStyle({ color: e.target.value })
                })),
              h('button', { className: 'lb-btn lb-btn-ghost', type: 'button', onClick: applyToSiblings },
                Object.keys(currentStyle()).length
                  ? `应用到所有${GROUP_LABEL[groupOf(editingPath)] || '同类'}（${groupTargets(editingPath).length}）`
                  : `让所有${GROUP_LABEL[groupOf(editingPath)] || '同类'}恢复默认（${groupTargets(editingPath).length}）`),
              h('button', { className: 'lb-btn lb-btn-ghost', type: 'button', onClick: () => removeTextStyle(editingPath) }, '重置这个文本框')
            ) : null,

            h('section', { className: 'lb-section' },
              h('h2', null, '整册'),
              field(t('paper'), 'paper', 'color'),
              field(t('accent'), 'accent', 'color'),
              h('button', {
                className: 'lb-btn lb-btn-ghost' + (restoreArm ? ' lb-danger' : ''),
                type: 'button',
                onClick: () => {
                  if (restoreArm) { restoreDefaultLook(); return; }
                  setRestoreArm(true);
                  setTimeout(() => setRestoreArm(false), 3000);
                }
              }, restoreArm ? '再点一次确认恢复' : '恢复默认外观')))
        ),

        status ? h('div', { className: 'lb-status', role: 'status', 'aria-live': 'polite' }, status) : null
      );
    }

    /* ------------------------------------------------------------------ */
    /* 插件自身样式                                                        */
    /* ------------------------------------------------------------------ */
    const uiCss = [
      '.lb-root{display:flex;flex-direction:column;height:100%;min-height:560px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);position:relative}',
      '.lb-dragging{box-shadow:inset 0 0 0 2px var(--dsw-alias-brand-primary)}',
      '.lb-top{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 20px;border-bottom:1px solid var(--dsw-alias-border-l1);flex:none}',
      '.lb-heading h1{margin:0;font-size:17px}',
      '.lb-heading p{margin:3px 0 0;font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.lb-actions{display:flex;gap:8px;flex:none;align-items:center}',
      '.lb-projects{display:flex;gap:6px;margin-top:8px;align-items:center;flex-wrap:wrap}',
      '.lb-project-select{max-width:250px;padding:4px 7px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px}',
      '.lb-newbook{display:flex;gap:6px;align-items:center;flex-wrap:wrap}',
      '.lb-newbook .lb-project-select{width:190px;max-width:190px}',
      '.lb-btn-sm{padding:4px 9px;font-size:12px}',
      '.lb-pick{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0 0}',
      '.lb-danger{border-color:var(--dsw-alias-state-error-primary)!important;color:var(--dsw-alias-state-error-primary)!important}',
      '.lb-saved{font-size:11px;color:var(--dsw-alias-state-success-primary);white-space:nowrap}',
      '.lb-btn{border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border-radius:7px;padding:8px 13px;font-size:13px;cursor:pointer}',
      '.lb-btn:hover{background:var(--dsw-alias-bg-layer-2)}',
      '.lb-btn-primary{border:0;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base)}',
      '.lb-btn-primary:disabled{opacity:.45;cursor:not-allowed}',
      '.lb-btn-ghost{border-style:dashed;width:100%;margin-top:6px}',
      '.lb-body{display:grid;grid-template-columns:270px minmax(0,1fr) 258px;flex:1;min-height:0}',
      '.lb-pane{min-height:0;overflow:auto}',
      '.lb-left{border-right:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:12px}',
      '.lb-right{border-left:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);padding:12px}',
      '.lb-center{display:flex;flex-direction:column;overflow:hidden;background:var(--dsw-alias-bg-layer-2);padding:10px}',
      '.lb-drop{display:flex;flex-direction:column;gap:5px;width:100%;text-align:left;border:1px dashed var(--dsw-alias-border-l2);border-radius:9px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);padding:12px;cursor:pointer}',
      '.lb-drop strong{font-size:13px}',
      '.lb-drop span{font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary)}',
      '.lb-section{margin-top:14px}',
      '.lb-section h2{margin:0 0 8px;font-size:12px;text-transform:none;color:var(--dsw-alias-label-secondary);font-weight:600}',
      '.lb-subhead{margin:12px 0 6px;font-size:12px;color:var(--dsw-alias-label-secondary);font-weight:600}',
      '.lb-thumbs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}',
      '.lb-thumb{position:relative;aspect-ratio:1;border:2px solid transparent;border-radius:6px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);cursor:pointer}',
      '.lb-thumb.active{border-color:var(--dsw-alias-brand-primary)}',
      '.lb-thumb img{width:100%;height:100%;object-fit:cover;display:block}',
      '.lb-thumb-index{position:absolute;left:4px;bottom:3px;color:#fff;font-size:9px;text-shadow:0 1px 4px #000}',
      '.lb-thumb-cover{position:absolute;top:3px;left:3px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);font-size:9px;padding:1px 4px;border-radius:3px}',
      '.lb-thumb-remove{position:absolute;top:2px;right:2px;width:18px;height:18px;border:0;border-radius:50%;background:rgba(0,0,0,.55);color:#fff;font-size:12px;line-height:1;cursor:pointer;opacity:0;transition:opacity .15s}',
      '.lb-thumb:hover .lb-thumb-remove{opacity:1}',
      '.lb-field{display:block;margin:9px 0}',
      '.lb-field>span{display:block;font-size:11px;color:var(--dsw-alias-label-secondary);margin-bottom:4px}',
      '.lb-field input:not([type=range]):not([type=color]),.lb-field textarea,.lb-field select{box-sizing:border-box;width:100%;padding:6px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px}',
      '.lb-field textarea{resize:vertical;min-height:46px}',
      '.lb-field input[type=range]{width:100%;margin-top:2px}',
      '.lb-field input[type=color]{width:100%;height:28px;padding:0;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:transparent;cursor:pointer}',
      '.lb-specs{display:flex;flex-direction:column;gap:5px}',
      '.lb-spec-row{display:grid;grid-template-columns:76px minmax(0,1fr) 20px;gap:4px;align-items:center}',
      '.lb-spec-row input{box-sizing:border-box;width:100%;padding:5px 6px;border:1px solid var(--dsw-alias-border-l2);border-radius:5px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:11px}',
      '.lb-spec-key{color:var(--dsw-alias-label-secondary)}',
      '.lb-detail-field{margin-top:14px}',
      '.lb-target{font-size:12px;font-weight:600;color:var(--dsw-alias-brand-primary);padding:6px 8px;border-radius:6px;background:var(--dsw-alias-bg-layer-2)}',
      '.lb-note{margin:6px 0 0;font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary)}',
      '.lb-spec-remove{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font-size:13px;cursor:pointer;padding:0}',
      '.lb-preview-bar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;flex:none}',
      '.lb-preview-label{font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary)}',
      '.lb-preview-hint{font-size:11px;color:var(--dsw-alias-label-secondary);opacity:.8}',
      '.lb-frame-wrap{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:6px}',
      '.lb-phone{position:relative;flex:none;width:390px;height:844px;border-radius:22px;overflow:hidden;background:#fff;border:1px solid var(--dsw-alias-border-l2);box-shadow:0 10px 34px rgba(0,0,0,.26);transform-origin:center center;will-change:transform}',
      '.lb-frame{width:100%;height:100%;border:0;display:block;background:#fff}',
      '.lb-frame-empty{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:24px;text-align:center;color:var(--dsw-alias-label-secondary)}',
      '.lb-frame-empty strong{font-size:14px;color:var(--dsw-alias-label-primary)}',
      '.lb-frame-empty span{font-size:12px;line-height:1.6;max-width:340px}',
      '.lb-status{flex:none;margin:0;padding:8px 20px;font-size:12px;border-top:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary)}',
      '.lb-publish{flex:none;max-height:44vh;overflow:auto;padding:10px 20px 12px;border-bottom:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}',
      '.lb-publish-head{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:16px}',
      '.lb-publish-head h2{margin:0;font-size:13px;font-weight:600}',
      '.lb-publish-head .lb-note{margin-top:2px}',
      '.lb-publish-state{display:flex;align-items:center;gap:5px;padding-top:2px;font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap}',
      '.lb-dot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-label-secondary);opacity:.55}',
      '.lb-dot.ok{background:var(--dsw-alias-state-success-primary);opacity:1}',
      '.lb-publish-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) auto;gap:10px;align-items:end;margin-top:8px}',
      '.lb-publish-grid .lb-field{margin:0}',
      '.lb-publish-buttons{display:flex;gap:6px;flex-wrap:wrap;align-items:center}',
      '.lb-publish-divider{height:1px;background:var(--dsw-alias-border-l1);margin:10px 0}',
      '.lb-publish-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:4px}',
      '.lb-publish-public{margin:8px 0 0;max-width:780px;font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary)}',
      '.lb-publish-note{margin:6px 0 0;font-size:11px;line-height:1.6;color:var(--dsw-alias-label-secondary)}',
      '.lb-publish-error{color:var(--dsw-alias-state-error-primary)}',
      '.lb-publish-warn{margin-top:8px;padding:8px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:7px;background:var(--dsw-alias-bg-layer-2)}',
      '.lb-publish-warn strong{font-size:12px}',
      '.lb-publish-warn p{margin:3px 0 6px;font-size:12px;line-height:1.6}',
      '.lb-check{display:flex;gap:7px;align-items:flex-start;font-size:12px;line-height:1.5;cursor:pointer}',
      '.lb-check input{margin:2px 0 0}',
      '.lb-progress{height:5px;margin:6px 0 2px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}',
      '.lb-progress>span{display:block;height:100%;background:var(--dsw-alias-brand-primary);transition:width .25s}',
      '.lb-publish-job{margin-top:8px;padding:8px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:var(--dsw-alias-bg-base)}',
      '.lb-publish-job-head{display:flex;justify-content:space-between;gap:10px;font-size:12px}',
      '.lb-publish-url{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}',
      '.lb-publish-url code{font-size:11px;word-break:break-all;color:var(--dsw-alias-label-primary);background:var(--dsw-alias-bg-layer-2);padding:4px 7px;border-radius:5px}',
      '.lb-publish-url .lb-btn{flex:none}',
      '@media(max-width:1080px){.lb-body{grid-template-columns:236px minmax(0,1fr) 226px}.lb-publish-grid{grid-template-columns:1fr 1fr}}',
      '@media(max-width:900px){.lb-body{grid-template-columns:1fr;grid-template-rows:auto 60vh auto}.lb-left,.lb-right{border:0;max-height:none}.lb-left{border-bottom:1px solid var(--dsw-alias-border-l1)}.lb-right{border-top:1px solid var(--dsw-alias-border-l1)}.lb-publish-grid{grid-template-columns:1fr}.lb-publish-buttons{justify-content:flex-start}}'
    ].join('');

    /* ------------------------------------------------------------------ */
    /* 注册                                                                */
    /* ------------------------------------------------------------------ */
    if (typeof globalThis !== 'undefined' && globalThis.__LOOKBOOK_TEST__) {
      globalThis.__lookbookTest = { buildHtml, makeZip, siteRuntime, DEFAULT_CONFIG, TEMPLATES, TEMPLATE_KEYS, themeVars };
    }

    function apply(ctx) {
      const locale = ctx.get('locale');
      const disposers = [];

      let getLang = () => 'zh';
      if (locale) {
        disposers.push(locale.register('lookbook-studio', 'zh', dictionaries.zh));
        disposers.push(locale.register('lookbook-studio', 'en', dictionaries.en));
        getLang = () => locale.getLocale().active;
      }
      const t = locale ? locale.bind('lookbook-studio') : key => dictionaries.zh[key] || key;

      const PANEL = 'lookbook-studio';
      const api = createLookbookApi();
      const render = () => h(React.Fragment, null, h('style', null, uiCss), h(StudioPanel, { t, getLang, api }));

      disposers.push(ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
        name: 'sidebar.panellist',
        id: PANEL,
        order: 30,
        label: () => t('launcher')
      }, PanelIcon)));

      disposers.push(ctx.slots.inject('main', () => ctx.slots.register({
        name: 'main',
        key: PANEL
      }, render)));

      return () => disposers.reverse().forEach(dispose => dispose && dispose());
    }

    return { inject: ['slots', 'locale'], apply };
  }
});
