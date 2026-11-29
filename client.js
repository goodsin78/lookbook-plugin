window.__ModuleLoader__.load({
  id: '@goodsin78/dsh-lookbook-studio',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState } = React;

    const dictionaries = {
      zh: {
        launcher: '图册制作', title: '标题', subtitle: '引言 / 副标题', eyebrow: '眉标', closing: '结束页文案',
        import: '导入图片', addMore: '继续添加', caption: '图注', note: '说明文字', alt: '替代文本',
        moveUp: '上移', moveDown: '下移', remove: '移除', empty: '导入图片，开始制作图册。',
        template: '导出模板', templateBook: '翻阅式图册', templateGallery: '滚动画廊',
        font: '字体风格', fontSize: '标题字号', tracking: '标题字距', weight: '标题字重',
        captionSize: '说明字号', captionTracking: '说明字距', background: '纸张颜色', text: '文字颜色',
        layout: '画廊版式', layoutEditorial: '编辑排版', layoutMasonry: '瀑布流',
        preview: '实时预览', export: '导出 ZIP', exporting: '正在导出…', exported: '已下载 lookbook.zip，解压后上传到 Cloudflare Pages。',
        noPhotos: '请先导入至少一张图片。', help: '图片仅在本机浏览器处理。', siteTitle: '我的图册',
        start: '开始翻阅', prev: '上一页', next: '下一页', cover: '封面', contents: '目录', end: '结束', look: 'LOOK'
      },
      en: {
        launcher: 'Lookbook studio', title: 'Title', subtitle: 'Intro / subtitle', eyebrow: 'Eyebrow', closing: 'Closing copy',
        import: 'Import images', addMore: 'Add more', caption: 'Caption', note: 'Description', alt: 'Alt text',
        moveUp: 'Move up', moveDown: 'Move down', remove: 'Remove', empty: 'Import images to start your lookbook.',
        template: 'Export template', templateBook: 'Flip-through book', templateGallery: 'Scrolling gallery',
        font: 'Font style', fontSize: 'Title size', tracking: 'Title tracking', weight: 'Title weight',
        captionSize: 'Caption size', captionTracking: 'Caption tracking', background: 'Paper color', text: 'Text color',
        layout: 'Gallery layout', layoutEditorial: 'Editorial', layoutMasonry: 'Masonry',
        preview: 'Live preview', export: 'Export ZIP', exporting: 'Exporting…', exported: 'lookbook.zip downloaded. Extract and upload to Cloudflare Pages.',
        noPhotos: 'Import at least one image first.', help: 'Images stay in your local browser.', siteTitle: 'My lookbook',
        start: 'Start', prev: 'Previous', next: 'Next', cover: 'Cover', contents: 'Contents', end: 'End', look: 'LOOK'
      }
    };

    function esc(value) { return String(value == null ? '' : value).replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c])); }
    function safeName(index, ext) { return `look-${String(index + 1).padStart(2, '0')}${ext}`; }
    function fontStack(key) {
      if (key === 'mono') return 'ui-monospace, Consolas, monospace';
      if (key === 'sans') return '"Noto Sans SC", "Microsoft YaHei", Arial, sans-serif';
      return 'Georgia, "Songti SC", "Noto Serif SC", serif';
    }

    const galleryCss = [
      `:root{--paper:${'${PAPER}'};--ink:${'${INK}'};--font:${'${FONT}'};--title-size:${'${TS}'}px;--title-weight:${'${TW}'};--title-track:${'${TT}'}em;--cap-size:${'${CS}'}px;--cap-track:${'${CT}'}em}`,
      '*{box-sizing:border-box}',
      'body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--font)}',
      'main{width:min(1440px,100%);margin:auto;padding:clamp(28px,6vw,96px)}',
      'header{max-width:820px;margin:0 auto clamp(32px,7vw,100px);text-align:center}',
      '.eyebrow{font-size:11px;letter-spacing:.22em;font-weight:700}',
      'header h1{font-size:clamp(42px,var(--title-size),120px);font-weight:var(--title-weight);letter-spacing:var(--title-track);line-height:.98;margin:12px 0 22px}',
      'header p{font-size:clamp(15px,2vw,20px);line-height:1.65;opacity:.72;margin:0}',
      '.masonry{columns:3 280px;column-gap:18px}',
      '.card{break-inside:avoid;margin:0 0 18px}',
      '.card img{display:block;width:100%;height:auto}',
      'figcaption{font-size:var(--cap-size);letter-spacing:var(--cap-track);line-height:1.5;padding:10px 2px 0;opacity:.8}',
      'figcaption small{display:block;margin-top:5px;opacity:.75;line-height:1.6}',
      '.editorial{display:grid;grid-template-columns:repeat(12,1fr);gap:clamp(12px,2vw,28px)}',
      '.editorial .card{grid-column:span 6;margin:0}',
      '.editorial .card:nth-child(3n){grid-column:3/span 8}',
      '.editorial .card:nth-child(4n){grid-column:span 5}',
      '@media(max-width:680px){main{padding:28px 18px}.masonry{columns:1}.editorial{grid-template-columns:1fr;gap:22px}.editorial .card,.editorial .card:nth-child(3n),.editorial .card:nth-child(4n){grid-column:auto}}'
    ];

    function buildGallerySite(c, photos, files, lang) {
      const cls = c.layout === 'editorial' ? 'editorial' : 'masonry';
      const vars = galleryCss[0]
        .replace('${PAPER}', c.background).replace('${INK}', c.text).replace('${FONT}', fontStack(c.font))
        .replace('${TS}', c.fontSize).replace('${TW}', c.weight).replace('${TT}', c.tracking)
        .replace('${CS}', c.captionSize).replace('${CT}', c.captionTracking);
      const cards = photos.map((p, i) => (
        `<figure class="card"><img src="assets/${files[i]}" alt="${esc(p.alt || p.caption || p.name)}" loading="lazy">` +
        `<figcaption>${esc(p.caption)}<small>${esc(p.note)}</small></figcaption></figure>`
      )).join('');
      const css = vars + galleryCss.slice(1).join('');
      return `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8">` +
        `<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.title)}</title>` +
        `<style>${css}</style></head><body><main><header><div class="eyebrow">${esc(c.eyebrow)}</div>` +
        `<h1>${esc(c.title)}</h1><p>${esc(c.subtitle)}</p></header><section class="${cls}">${cards}</section></main></body></html>`;
    }

    const bookCss = [
      `:root{--paper:${'${PAPER}'};--ink:${'${INK}'};--font:${'${FONT}'};--title-size:${'${TS}'}px;--title-weight:${'${TW}'};--title-track:${'${TT}'}em;--cap-size:${'${CS}'}px;--cap-track:${'${CT}'}em}`,
      '*{box-sizing:border-box}', 'html,body{height:100%;margin:0}',
      'body{background:var(--paper);color:var(--ink);font-family:var(--font);overflow:hidden}',
      '.book{position:relative;height:100vh;height:100dvh;overflow:hidden}',
      '.page{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);background:var(--paper);visibility:hidden;opacity:0;transition:opacity .38s ease,visibility 0s linear .38s}',
      '.page.active{visibility:visible;opacity:1;transition-delay:0s;z-index:2}',
      '.cover{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr)}',
      '.cover-visual{display:flex;align-items:center;justify-content:center;overflow:hidden;padding:clamp(18px,3vw,54px)}',
      '.cover-visual img{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain}',
      '.cover-content{align-self:center;padding:clamp(28px,5vw,76px);max-width:780px}',
      '.eyebrow{font-size:11px;letter-spacing:.22em;font-weight:700}',
      '.cover h1{font-size:clamp(42px,var(--title-size),118px);font-weight:var(--title-weight);letter-spacing:var(--title-track);line-height:.96;margin:16px 0}',
      '.cover p{font-size:15px;line-height:1.8;max-width:380px}',
      'button{font:inherit;cursor:pointer}',
      '.start{margin-top:22px;border:1px solid currentColor;background:transparent;color:inherit;padding:12px 18px;border-radius:999px;font-size:13px}',
      '.toc{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr)}',
      '.toc-intro{padding:clamp(28px,5vw,70px);display:flex;flex-direction:column;justify-content:center}',
      '.toc-intro h2{font-size:clamp(32px,5vw,60px);font-weight:var(--title-weight);letter-spacing:var(--title-track);line-height:1.02;margin:14px 0}',
      '.toc-intro p{font-size:var(--cap-size);line-height:1.8;opacity:.7}',
      '.toc-grid{padding:clamp(18px,3vw,44px);display:grid;grid-template-columns:repeat(4,1fr);gap:10px;align-content:center}',
      '.toc-item{border:0;padding:0;background:rgba(0,0,0,.08);aspect-ratio:3/4;overflow:hidden;position:relative}',
      '.toc-item img{width:100%;height:100%;object-fit:contain}',
      '.toc-item span{position:absolute;left:8px;bottom:7px;color:#fff;font-size:10px;text-shadow:0 1px 8px #000}',
      '.visual{display:flex;align-items:center;justify-content:center;overflow:hidden;background:var(--paper);padding:clamp(10px,2.4vw,34px)}',
      '.visual img{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain}',
      '.copy{padding:clamp(24px,4vw,64px);display:flex;flex-direction:column;justify-content:center}',
      '.number{font-size:11px;letter-spacing:.2em;font-weight:700}',
      '.copy h2{font-size:clamp(28px,4vw,54px);font-weight:var(--title-weight);letter-spacing:var(--title-track);line-height:1.08;margin:12px 0;overflow-wrap:anywhere}',
      '.copy p{font-size:var(--cap-size);letter-spacing:var(--cap-track);line-height:1.9;opacity:.72;max-width:320px;overflow-wrap:anywhere}',
      '.end{display:flex;align-items:center;justify-content:center;text-align:center;padding:32px}',
      '.end h2{font-size:clamp(38px,6vw,76px);font-weight:var(--title-weight);letter-spacing:var(--title-track);line-height:1.02}',
      '.topbar{position:absolute;z-index:20;inset:0 0 auto;height:58px;display:flex;align-items:center;justify-content:space-between;padding:0 19px}',
      '.brand{font:700 10px/1 Arial,sans-serif;letter-spacing:.19em}',
      '.nav{display:flex;gap:7px}',
      '.icon{border:1px solid currentColor;border-radius:50%;background:rgba(255,255,255,.5);width:34px;height:34px;font-size:18px}',
      '.icon:disabled{opacity:.3}',
      '.footer{position:absolute;z-index:10;inset:auto 0 0;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 19px;font-size:10px;letter-spacing:.12em;opacity:.7}',
      '.progress{height:1px;background:currentColor;width:90px;opacity:.3}',
      '.progress i{display:block;height:100%;width:0;background:currentColor;transition:width .4s}',
      '@media(max-width:760px){.page{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}.cover{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto}.toc{grid-template-rows:32% 68%}.toc-intro{padding:62px 24px 8px}.toc-intro p{display:none}.toc-grid{padding:8px 20px 56px;gap:7px}.visual{padding:12px 16px}.copy{padding:20px 24px 62px}.copy p{max-width:none}}'
    ];

    function buildBookSite(c, photos, files, lang, labels) {
      const total = photos.length + 3;
      const pad = n => String(n).padStart(2, '0');
      const vars = bookCss[0]
        .replace('${PAPER}', c.background).replace('${INK}', c.text).replace('${FONT}', fontStack(c.font))
        .replace('${TS}', c.fontSize).replace('${TW}', c.weight).replace('${TT}', c.tracking)
        .replace('${CS}', c.captionSize).replace('${CT}', c.captionTracking);
      const css = vars + bookCss.slice(1).join('');
      const toc = photos.map((p, i) => (
        `<button class="toc-item" type="button" data-index="${i + 2}">` +
        `<img src="assets/${files[i]}" alt="${esc(p.alt || p.caption || p.name)}" loading="lazy"><span>${pad(i + 1)}</span></button>`
      )).join('');
      const looks = photos.map((p, i) => (
        `<article class="page look"><section class="visual"><img src="assets/${files[i]}" alt="${esc(p.alt || p.caption || p.name)}" loading="lazy"></section>` +
        `<section class="copy"><div class="number">${labels.look} ${pad(i + 1)}</div><h2>${esc(p.caption)}</h2><p>${esc(p.note)}</p></section></article>`
      )).join('');
      const names = [labels.cover, labels.contents].concat(photos.map((_, i) => `${labels.look} ${pad(i + 1)}`), [labels.end]);
      const nav = `<script>(function(){var pages=[].slice.call(document.querySelectorAll('.page')),cur=0,names=${JSON.stringify(names)};` +
        `function render(){pages.forEach(function(p,i){p.classList.toggle('active',i===cur)});` +
        `document.getElementById('pageLabel').textContent=names[cur];` +
        `document.getElementById('pageCount').textContent=String(cur+1).padStart(2,'0')+' / '+String(pages.length).padStart(2,'0');` +
        `document.getElementById('progressBar').style.width=(cur/(pages.length-1)*100)+'%';` +
        `document.getElementById('prev').disabled=cur===0;document.getElementById('next').disabled=cur===pages.length-1}` +
        `function go(n){if(n<0||n>=pages.length)return;cur=n;render()}` +
        `document.getElementById('prev').onclick=function(){go(cur-1)};document.getElementById('next').onclick=function(){go(cur+1)};` +
        `document.querySelector('.start').onclick=function(){go(1)};` +
        `document.querySelectorAll('.toc-item').forEach(function(b){b.onclick=function(){go(Number(b.dataset.index))}});` +
        `document.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();go(cur+1)}});` +
        `var x=0,bk=document.querySelector('.book');bk.addEventListener('touchstart',function(e){x=e.changedTouches[0].clientX},{passive:true});` +
        `bk.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-x;if(Math.abs(d)>55)go(cur+(d<0?1:-1))},{passive:true});render()})();</script>`;
      return `<!doctype html><html lang="${esc(lang)}"><head><meta charset="utf-8">` +
        `<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(c.title)}</title>` +
        `<style>${css}</style></head><body><main class="book">` +
        `<section class="page cover active"><div class="cover-visual"><img src="assets/${esc(files[0])}" alt="${esc(photos[0].alt || photos[0].caption || photos[0].name)}"></div>` +
        `<div class="cover-content"><div class="eyebrow">${esc(c.eyebrow)}</div><h1>${esc(c.title)}</h1><p>${esc(c.subtitle)}</p>` +
        `<button class="start" type="button">${esc(labels.start)} →</button></div></section>` +
        `<section class="page toc"><div class="toc-intro"><div><div class="eyebrow">${esc(labels.contents)}</div>` +
        `<h2>${esc(c.title)}</h2></div><p>${esc(c.subtitle)}</p></div><nav class="toc-grid" aria-label="${esc(labels.contents)}">${toc}</nav></section>` +
        looks +
        `<section class="page end"><div><div class="eyebrow">${esc(c.eyebrow)}</div><h2>${esc(c.closing)}</h2><p>${esc(c.subtitle)}</p></div></section>` +
        `<div class="topbar"><div class="brand">${esc(c.eyebrow)}</div>` +
        `<nav class="nav"><button class="icon" id="prev" type="button" aria-label="${esc(labels.prev)}">‹</button>` +
        `<button class="icon" id="next" type="button" aria-label="${esc(labels.next)}">›</button></nav></div>` +
        `<div class="footer"><span id="pageLabel">${esc(labels.cover)}</span><span class="progress" aria-hidden="true"><i id="progressBar"></i></span>` +
        `<span id="pageCount">01 / ${pad(total)}</span></div></main>${nav}</body></html>`;
    }

    const crcTable = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
    function crc32(bytes) { let c = 0xffffffff; for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
    function makeZip(entries) {
      const enc = new TextEncoder(); const local = []; const central = []; let offset = 0;
      entries.forEach(entry => {
        const name = enc.encode(entry.name); const data = entry.data; const crc = crc32(data);
        const lh = new Uint8Array(30 + name.length); const lv = new DataView(lh.buffer);
        lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true);
        lv.setUint32(14, crc, true); lv.setUint32(18, data.length, true); lv.setUint32(22, data.length, true);
        lv.setUint16(26, name.length, true); lh.set(name, 30); local.push(lh, data);
        const cd = new Uint8Array(46 + name.length); const cv = new DataView(cd.buffer);
        cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, 20, true); cv.setUint16(6, 20, true);
        cv.setUint16(8, 0x0800, true); cv.setUint32(16, crc, true); cv.setUint32(20, data.length, true);
        cv.setUint32(24, data.length, true); cv.setUint16(28, name.length, true); cv.setUint32(42, offset, true);
        cd.set(name, 46); central.push(cd); offset += lh.length + data.length;
      });
      const centralSize = central.reduce((s, p) => s + p.length, 0);
      const end = new Uint8Array(22); const ev = new DataView(end.buffer);
      ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, entries.length, true); ev.setUint16(10, entries.length, true);
      ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true);
      return new Blob(local.concat(central, [end]), { type: 'application/zip' });
    }

    function PanelIcon(props) {
      const s = (props && props.size) || 18;
      return h('svg', { width: s, height: s, viewBox: '0 0 36 36', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 7, y: 6, width: 22, height: 24, rx: 2.5, fill: '#4E6A89' }),
        h('rect', { x: 9.5, y: 8.5, width: 17, height: 19, rx: 1, fill: '#DDE7F0' }),
        h('path', { d: 'M13 22.5 16.2 17l1.9 2.3 1.5-1.9L23 22.5h-10Z', fill: '#3F5568' }),
        h('circle', { cx: 20.4, cy: 14, r: 1.6, fill: '#F4C77A' }));
    }

    function StudioPanel({ t, getLang }) {
      const [photos, setPhotos] = useState([]);
      const photosRef = useRef(photos); photosRef.current = photos;
      const [selected, setSelected] = useState('');
      const [status, setStatus] = useState('');
      const [exporting, setExporting] = useState(false);
      const fileInputRef = useRef(null);
      const [c, setC] = useState({ title: t('siteTitle'), subtitle: '', eyebrow: 'LOOKBOOK / 2026', closing: '让照片继续说话', font: 'serif', fontSize: 78, weight: 400, tracking: '0.02', captionSize: 13, captionTracking: '0.04', background: '#F3EEE5', text: '#281D17', template: 'book', layout: 'editorial' });
      const set = (k, v) => setC(cur => ({ ...cur, [k]: v }));
      useEffect(() => () => photosRef.current.forEach(p => URL.revokeObjectURL(p.url)), []);
      const cur = photos.find(p => p.id === selected) || photos[0] || null;
      const labels = useMemo(() => ((getLang && String(getLang()).indexOf('zh') === 0) ? { start: '开始翻阅', prev: '上一页', next: '下一页', cover: '封面', contents: '目录', end: '结束', look: 'LOOK' } : { start: 'Start', prev: 'Previous', next: 'Next', cover: 'Cover', contents: 'Contents', end: 'End', look: 'LOOK' }), [getLang]);

      const addFiles = event => {
        const list = Array.from(event.target.files || []).filter(f => f.type.startsWith('image/'));
        const added = list.map((f, i) => ({ id: `${Date.now()}-${i}`, file: f, name: f.name, url: URL.createObjectURL(f), caption: '', note: '', alt: '' }));
        setPhotos(prev => prev.concat(added));
        if (added.length && !selected) setSelected(added[0].id);
        event.target.value = '';
      };
      const upd = (id, k, v) => setPhotos(prev => prev.map(p => p.id === id ? { ...p, [k]: v } : p));
      const remove = id => setPhotos(prev => { const f = prev.find(p => p.id === id); if (f) URL.revokeObjectURL(f.url); return prev.filter(p => p.id !== id); });
      const move = (id, d) => setPhotos(prev => { const i = prev.findIndex(p => p.id === id); const n = i + d; if (i < 0 || n < 0 || n >= prev.length) return prev; const cp = prev.slice(); [cp[i], cp[n]] = [cp[n], cp[i]]; return cp; });

      const exportZip = async () => {
        if (!photos.length) { setStatus(t('noPhotos')); return; }
        if (exporting) return;
        setExporting(true); setStatus(t('exporting'));
        try {
          const files = photos.map((p, i) => safeName(i, (p.name.match(/\.[^.]+$/) || ['.jpg'])[0].toLowerCase().replace(/[^.a-z0-9]/g, '') || '.jpg'));
          const html = c.template === 'gallery' ? buildGallerySite(c, photos, files, getLang && getLang()) : buildBookSite(c, photos, files, getLang && getLang(), labels);
          const entries = [{ name: 'index.html', data: new TextEncoder().encode(html) }];
          for (let i = 0; i < photos.length; i++) entries.push({ name: `assets/${files[i]}`, data: new Uint8Array(await photos[i].file.arrayBuffer()) });
          const blob = makeZip(entries);
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a'); a.href = url; a.download = 'lookbook.zip'; document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 10000);
          setStatus(t('exported'));
        } catch (e) { setStatus(String(e && e.message || e)); }
        finally { setExporting(false); }
      };

      const previewStyle = useMemo(() => ({ backgroundColor: c.background, color: c.text, fontFamily: fontStack(c.font) }), [c.background, c.text, c.font]);

      return h('div', { className: 'lb-root' },
        h('div', { className: 'lb-top' },
          h('div', { className: 'lb-title' }, h('h1', null, t('launcher')), h('p', null, t('help'))),
          h('button', { className: 'lb-btn-primary', disabled: exporting, onClick: exportZip }, exporting ? t('exporting') : t('export'))),
        h('div', { className: 'lb-body' },
          h('aside', { className: 'lb-side' },
            h('button', { className: 'lb-btn-primary lb-import', onClick: () => fileInputRef.current && fileInputRef.current.click() }, `＋ ${t('import')}`),
            h('input', { ref: fileInputRef, type: 'file', accept: 'image/*', multiple: true, style: { display: 'none' }, onChange: addFiles }),
            h('div', { className: 'lb-strip' }, photos.length ? photos.map((p, i) => h('button', { key: p.id, className: `lb-thumb${cur && cur.id === p.id ? ' active' : ''}`, onClick: () => setSelected(p.id), title: p.name }, h('img', { src: p.url, alt: p.name }), h('span', null, String(i + 1).padStart(2, '0')))) : h('p', { className: 'lb-empty' }, t('empty'))),
            h('div', { className: 'lb-fields' }, cur ? h(React.Fragment, null,
              h('label', null, t('caption'), h('input', { value: cur.caption, onChange: e => upd(cur.id, 'caption', e.target.value) })),
              h('label', null, t('note'), h('textarea', { value: cur.note, onChange: e => upd(cur.id, 'note', e.target.value) })),
              h('label', null, t('alt'), h('input', { value: cur.alt, onChange: e => upd(cur.id, 'alt', e.target.value) })),
              h('div', { className: 'lb-row' },
                h('button', { className: 'lb-btn', disabled: photos[0] === cur, onClick: () => move(cur.id, -1) }, `↑ ${t('moveUp')}`),
                h('button', { className: 'lb-btn', disabled: photos[photos.length - 1] === cur, onClick: () => move(cur.id, 1) }, `↓ ${t('moveDown')}`),
                h('button', { className: 'lb-btn lb-danger', onClick: () => remove(cur.id) }, t('remove')))
            ) : null)),
          h('main', { className: 'lb-main' },
            h('div', { className: 'lb-preview-head' }, h('h2', null, t('preview'))),
            h('div', { className: 'lb-preview', style: previewStyle }, cur
              ? h('img', { src: cur.url, alt: cur.alt || cur.name })
              : h('div', { className: 'lb-preview-empty' }, t('empty')),
              cur && cur.caption ? h('div', { className: 'lb-preview-caption' }, h('strong', null, cur.caption), cur.note ? h('span', null, cur.note) : null) : null)),
          h('aside', { className: 'lb-settings' },
            h('h3', null, t('template')),
            h('select', { value: c.template, onChange: e => set('template', e.target.value) }, h('option', { value: 'book' }, t('templateBook')), h('option', { value: 'gallery' }, t('templateGallery'))),
            h('label', null, t('title'), h('input', { value: c.title, onChange: e => set('title', e.target.value) })),
            h('label', null, t('subtitle'), h('textarea', { value: c.subtitle, onChange: e => set('subtitle', e.target.value) })),
            h('label', null, t('eyebrow'), h('input', { value: c.eyebrow, onChange: e => set('eyebrow', e.target.value) })),
            c.template === 'book' ? h('label', null, t('closing'), h('input', { value: c.closing, onChange: e => set('closing', e.target.value) })) : h('label', null, t('layout'), h('select', { value: c.layout, onChange: e => set('layout', e.target.value) }, h('option', { value: 'editorial' }, t('layoutEditorial')), h('option', { value: 'masonry' }, t('layoutMasonry')))),
            h('label', null, t('font'), h('select', { value: c.font, onChange: e => set('font', e.target.value) }, h('option', { value: 'serif' }, 'Serif'), h('option', { value: 'sans' }, 'Sans'), h('option', { value: 'mono' }, 'Mono'))),
            thisRange(t('fontSize'), c.fontSize, 36, 120, v => set('fontSize', v)),
            thisRange(t('tracking'), c.tracking, -0.08, 0.2, v => set('tracking', v)),
            thisRange(t('weight'), c.weight, 300, 800, v => set('weight', v)),
            thisRange(t('captionSize'), c.captionSize, 10, 20, v => set('captionSize', v)),
            thisRange(t('captionTracking'), c.captionTracking, -0.02, 0.2, v => set('captionTracking', v)),
            h('label', null, t('background'), h('input', { type: 'color', value: c.background, onChange: e => set('background', e.target.value) })),
            h('label', null, t('text'), h('input', { type: 'color', value: c.text, onChange: e => set('text', e.target.value) }))),
          status && h('div', { className: 'lb-status', role: 'status', 'aria-live': 'polite' }, status)));
    }

    function thisRange(label, value, min, max, onChange) {
      return h('label', null, `${label}: ${value}`, h('input', { type: 'range', min, max, step: 1, value, onChange: e => onChange(Number(e.target.value)) }));
    }

    const css = [
      '.lb-root{display:flex;flex-direction:column;height:100%;min-height:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}',
      '.lb-top{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '.lb-title h1{font-size:17px;margin:0}',
      '.lb-title p{margin:3px 0 0;font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.lb-btn-primary{border:0;border-radius:7px;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-bg-base);padding:9px 14px;font-size:13px;cursor:pointer}',
      '.lb-btn-primary:disabled{opacity:.45;cursor:not-allowed}',
      '.lb-import{width:100%;margin-bottom:10px}',
      '.lb-body{display:grid;grid-template-columns:280px 1fr 260px;flex:1;min-height:0}',
      '.lb-side,.lb-settings{padding:14px;overflow:auto;background:var(--dsw-alias-bg-layer-1)}',
      '.lb-side{border-right:1px solid var(--dsw-alias-border-l1)}',
      '.lb-settings{border-left:1px solid var(--dsw-alias-border-l1)}',
      '.lb-side h3,.lb-settings h3,.lb-main h2{margin:0 0 8px;font-size:13px}',
      '.lb-strip{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:12px}',
      '.lb-thumb{position:relative;aspect-ratio:1;border:2px solid transparent;border-radius:5px;overflow:hidden;padding:0;background:var(--dsw-alias-bg-layer-2);cursor:pointer}',
      '.lb-thumb.active{border-color:var(--dsw-alias-brand-primary)}',
      '.lb-thumb img{width:100%;height:100%;object-fit:contain}',
      '.lb-thumb span{position:absolute;left:3px;bottom:2px;color:#fff;font-size:9px;text-shadow:0 1px 4px #000}',
      '.lb-empty{font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '.lb-fields label,.lb-settings label{display:block;font-size:12px;color:var(--dsw-alias-label-secondary);margin:10px 0}',
      '.lb-fields input,.lb-fields textarea,.lb-settings input:not([type=color]):not([type=range]),.lb-settings textarea,.lb-settings select{box-sizing:border-box;width:100%;margin-top:5px;padding:7px;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit}',
      '.lb-fields textarea,.lb-settings textarea{min-height:60px;resize:vertical}',
      '.lb-settings input[type=range]{width:100%;margin-top:6px}',
      '.lb-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:12px}',
      '.lb-btn{border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);padding:6px 9px;font-size:12px;cursor:pointer}',
      '.lb-btn:disabled{opacity:.4;cursor:not-allowed}',
      '.lb-danger{color:var(--dsw-alias-state-error-primary)}',
      '.lb-main{padding:16px;overflow:auto;display:flex;flex-direction:column}',
      '.lb-preview-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}',
      '.lb-preview{flex:1;min-height:0;border-radius:8px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border:1px solid var(--dsw-alias-border-l1)}',
      '.lb-preview img{max-width:100%;max-height:100%;object-fit:contain;display:block}',
      '.lb-preview-empty{font-size:13px;color:var(--dsw-alias-label-secondary)}',
      '.lb-preview-caption{position:absolute;left:14px;bottom:14px;right:14px;background:rgba(0,0,0,.55);color:#fff;border-radius:8px;padding:10px 14px}',
      '.lb-preview-caption strong{display:block;font-size:13px}',
      '.lb-preview-caption span{display:block;margin-top:3px;font-size:12px;opacity:.85}',
      '.lb-status{margin:0 20px 12px;font-size:12px;color:var(--dsw-alias-label-secondary)}',
      '@media(max-width:900px){.lb-body{grid-template-columns:1fr;grid-template-rows:auto 1fr auto}.lb-side,.lb-settings{border:0;max-height:40vh}.lb-side{border-bottom:1px solid var(--dsw-alias-border-l1)}.lb-settings{border-top:1px solid var(--dsw-alias-border-l1)}}'
    ].join('');

    if (typeof globalThis !== 'undefined' && globalThis.__LOOKBOOK_TEST__) globalThis.__lookbookTest = { buildBookSite, buildGallerySite, makeZip };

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
      disposers.push(ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({ name: 'sidebar.panellist', id: PANEL, order: 30, label: () => t('launcher') }, PanelIcon)));
      disposers.push(ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL }, () => h(React.Fragment, null, h('style', null, css), h(StudioPanel, { t, getLang })))));
      return () => disposers.reverse().forEach(d => d && d());
    }

    return { inject: ['slots', 'locale'], apply };
  }
});
