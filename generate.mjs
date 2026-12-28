#!/usr/bin/env node
// adult-plugin-automation 流水线：读 sites.json -> 逐站抓完整分类 -> 生成 i短剧插件
// -> Node mock host 全流程测试（home/category/search/detail/play + 封面/流头部验证）
// -> 通过的进 dist/ + index.json，全部结果写 report.md。增量：配置+模板未变且上次通过则跳过。
// 用法：node generate.mjs [--force] [--only slug1,slug2]
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36';
const args = process.argv.slice(2);
const FORCE = args.includes('--force');
const onlyArg = args.find(a => a.startsWith('--only='));
const ONLY = onlyArg ? onlyArg.slice(7).split(',') : null;

const config = JSON.parse(readFileSync(join(ROOT, 'sites.json'), 'utf8'));
const template = readFileSync(join(ROOT, 'template.js'), 'utf8');
const limits = config.limits || {};
const DELAY = limits.requestDelayMs ?? 700;
const MAX_REQ = limits.maxRequestsPerSite ?? 40;
const TIMEOUT = limits.requestTimeoutMs ?? 25000;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const sha256 = s => createHash('sha256').update(s).digest('hex');
const sha256b64 = s => 'sha256-' + createHash('sha256').update(s).digest('base64');

let requestCount = 0;
let lastRequestAt = 0;
async function politeFetch(url, opts = {}) {
  if (requestCount >= MAX_REQ) throw new Error(`超过单站请求上限 ${MAX_REQ}`);
  const wait = lastRequestAt + DELAY - Date.now();
  if (wait > 0) await sleep(wait);
  lastRequestAt = Date.now();
  requestCount++;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT);
  try {
    return await fetch(url, {
      redirect: 'follow',
      ...opts,
      signal: ctrl.signal,
      headers: { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9', ...(opts.headers || {}) },
    });
  } finally {
    clearTimeout(timer);
  }
}
async function fetchText(url, referer) {
  const res = await politeFetch(url, { headers: referer ? { Referer: referer } : {} });
  const text = await res.text();
  return { status: res.status, url: res.url, text };
}

// ---------- 分类抓取（完整分类/标签） ----------
function humanizeSlug(url) {
  const parts = url.replace(/\/$/, '').split('/').filter(Boolean);
  let slug = decodeURIComponent(parts[parts.length - 1] || '');
  slug = slug.replace(/[-_]+/g, ' ').trim();
  const acronyms = { hd: 'HD', pov: 'POV', vr: 'VR', bbw: 'BBW', milf: 'MILF', bdsm: 'BDSM', joi: 'JOI', asmr: 'ASMR', '4k': '4K' };
  return slug.split(' ').map(w => acronyms[w.toLowerCase()] || (w.charAt(0).toUpperCase() + w.slice(1))).join(' ');
}
function pathOf(u, base) {
  try { const x = new URL(u, base); return x.pathname + x.search; } catch { return u; }
}
async function fetchCategories(site) {
  const c = site.categories;
  const { status, text } = await fetchText(c.url, site.base + '/');
  if (status !== 200) throw new Error(`分类页 HTTP ${status}`);
  const out = [];
  const seen = new Set();
  const push = (id, name) => {
    id = pathOf(id, site.base);
    name = String(name || '').replace(/<[^>]+>/g, '').trim();
    if (!name) name = humanizeSlug(id);
    if (!id || id === '/' || !name || seen.has(id)) return;
    seen.add(id);
    out.push({ id, name });
  };
  if (c.type === 'pornhubJson') {
    const m = text.match(/allCategoriesCombined = JSON\.parse\('([\s\S]*?)'\);/);
    if (!m) throw new Error('分类页未找到 allCategoriesCombined');
    const data = JSON.parse(m[1].replace(/\\\//g, '/'));
    for (const item of data) if (item.url && item.name) push(item.url, item.name);
  } else {
    const re = new RegExp(c.regex, 'g');
    let m;
    while ((m = re.exec(text))) {
      const url = m[c.urlGroup];
      if (c.excludeSlugMaxLength) {
        const slug = url.replace(/\/$/, '').split('/').pop();
        if (slug.length <= c.excludeSlugMaxLength) continue;
      }
      const name = c.nameFromSlug ? humanizeSlug(url) : m[c.nameGroup];
      push(url, name);
    }
  }
  if (process.env.DEBUG) { console.log(`  [cats] ${site.slug} status=${status} len=${text.length} parsed=${out.length}`); writeFileSync(`/tmp/${site.slug}-cats-debug.html`, text); }
  if (!out.length) throw new Error('分类页解析到 0 个分类');
  return out;
}

// ---------- 插件生成 ----------
function buildPlugin(site, categories, version) {
  const pluginConfig = {
    slug: site.slug, name: site.name, base: site.base,
    detailPattern: site.detailPattern,
    homeCategories: site.homeCategories,
    categoryPageStyle: site.categoryPageStyle,
    searchUrl: site.searchUrl, searchPageUrl: site.searchPageUrl,
    searchSlug: !!site.searchSlug,
    streamType: site.streamType,
    categories,
  };
  const mainJs = template
    .replaceAll('__SITE_NAME__', site.name)
    .replaceAll('__SITE_BASE__', site.base)
    .replace('__CONFIG_JSON__', JSON.stringify(pluginConfig));
  const manifest = {
    schema: 1,
    id: `com.huangjunjie.${site.slug}`,
    name: site.name,
    version,
    author: { name: '黄俊杰' },
    description: `${site.name}（${new URL(site.base).hostname}）：最新/热门、完整分类/标签（${categories.length} 个）、搜索、详情播放；付费/登录内容不绕过`,
    type: 'video',
    adult: true,
    minAppVersion: '1.0.0',
    entry: 'main.js',
    capabilities: ['home', 'category', 'search', 'detail', 'play'],
    permissions: { http: site.domains, media: site.domains },
    integrity: { files: { 'main.js': sha256b64(mainJs) } },
  };
  return { manifest, mainJs };
}

// ---------- mock host ----------
function makeMockHost() {
  return {
    settings: {},
    log: (...a) => console.log('  [plugin]', ...a),
    error: (code, message) => { const e = new Error(message); e.code = code; return e; },
    http: {
      async request(opts) {
        const res = await politeFetch(opts.url, {
          method: opts.method || 'GET',
          headers: opts.headers || {},
          body: opts.body,
          redirect: opts.redirect === 'manual' ? 'manual' : 'follow',
        });
        const body = await res.text();
        const headers = {};
        res.headers.forEach((v, k) => { headers[k.toLowerCase()] = v; });
        return { status: res.status, headers, body: opts.responseType === 'json' ? safeJson(body) : body, url: res.url };
      },
    },
  };
}
function safeJson(s) { try { return JSON.parse(s); } catch { return s; } }

async function loadPlugin(mainJs) {
  globalThis.host = makeMockHost();
  const url = 'data:text/javascript;base64,' + Buffer.from(mainJs).toString('base64');
  const mod = await import(url);
  return mod.default;
}

// 封面/流头部验证：只取头部或首块，不下载媒体本体
async function verifyHead(url, headers, kind) {
  try {
    const res = await politeFetch(url, { headers: { ...(headers || {}), Range: 'bytes=0-2047' } });
    const ct = res.headers.get('content-type') || '';
    let ok = res.status === 200 || res.status === 206;
    if (ok && kind === 'media') ok = /video\/|octet-stream/.test(ct);
    if (ok && kind === 'image') ok = /image\//.test(ct);
    let note = `HTTP ${res.status} ${ct}`;
    if (ok && kind === 'playlist') {
      const text = await res.text();
      ok = text.includes('#EXTM3U') || text.includes('#EXT-X-');
      note += ok ? ' playlist OK' : ' 非 playlist 文本';
    } else if (res.body) {
      const reader = res.body.getReader();
      const { value } = await reader.read();
      note += ` 首块 ${value ? value.length : 0}B`;
      await reader.cancel().catch(() => {});
    }
    return { ok, note };
  } catch (e) {
    return { ok: false, note: String(e.message || e) };
  }
}

// ---------- 单站测试 ----------
async function testPlugin(site, mainJs, categories) {
  const plugin = await loadPlugin(mainJs);
  const steps = [];
  const step = (name, ok, note) => steps.push({ name, ok, note });

  const home = await plugin.home();
  step('home', home.items.length > 0 && home.categories.length > 2,
    `分类 ${home.categories.length} 个，列表 ${home.items.length} 条`);
  if (!home.items.length) throw new Error('home 列表为空');

  // 至少两个分类
  const catIds = categories.slice(0, 2).map(c => c.id);
  for (const cid of catIds) {
    const r = await plugin.category({ id: cid, page: 1 });
    step(`category ${cid}`, r.items.length > 0, `${r.items.length} 条`);
    if (!r.items.length) throw new Error(`分类 ${cid} 列表为空`);
  }

  const search = await plugin.search({ keyword: site.searchKeyword || 'anal', page: 1 });
  step('search', search.items.length > 0, `关键词 ${site.searchKeyword}，${search.items.length} 条`);
  if (!search.items.length) throw new Error('搜索结果为空');

  const first = home.items[0];
  const detail = await plugin.detail({ id: first.id });
  const ep = detail.lines?.[0]?.episodes?.[0];
  step('detail', !!ep, `标题「${String(detail.title).slice(0, 40)}」`);
  if (!ep) throw new Error('详情无选集');

  const cover = first.cover || detail.cover;
  if (cover) {
    const v = await verifyHead(cover, first.coverHeaders || detail.coverHeaders, 'image');
    step('cover', v.ok, v.note);
    if (!v.ok) throw new Error('封面抓取失败：' + v.note);
  } else {
    step('cover', false, '列表/详情均无封面');
    throw new Error('无封面');
  }

  const play = await plugin.play({ episodeId: ep.id });
  if (!play.streams?.length) throw new Error('play 无流地址');
  const stream = play.streams[0];
  const kind = stream.format === 'hls' ? 'playlist' : 'media';
  const v = await verifyHead(stream.url, stream.headers, kind);
  step('play', v.ok, `${play.streams.length} 条流，首选 ${stream.name} ${stream.format}，${v.note}`);
  if (!v.ok) throw new Error('流地址验证失败：' + v.note);

  return steps;
}

// ---------- 主流程 ----------
function bumpPatch(version) {
  const p = version.split('.').map(Number);
  p[2] = (p[2] || 0) + 1;
  return p.join('.');
}

async function main() {
  mkdirSync(join(ROOT, 'plugins'), { recursive: true });
  mkdirSync(join(ROOT, 'dist'), { recursive: true });
  const statePath = join(ROOT, 'state.json');
  const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, 'utf8')) : {};
  const templateHash = sha256(template);
  const index = [];
  const report = [];
  const today = new Date().toISOString().slice(0, 10);
  report.push(`# adult-plugin-automation 运行报告 ${today}`, '');
  report.push(`站点来源：${config.source}（${config.sourceNote}）`, '');

  for (const site of config.sites) {
    if (ONLY && !ONLY.includes(site.slug)) continue;
    if (!site.enabled) {
      report.push(`## ${site.name}（${site.slug}）— 跳过`, '', site.note || '未启用', '');
      continue;
    }
    requestCount = 0;
    const siteHash = sha256(JSON.stringify(site) + templateHash);
    const prev = state[site.slug];
    const distName = prev ? `${site.slug}-${prev.version}.idjplugin` : null;
    if (!FORCE && prev?.status === 'passed' && prev.hash === siteHash && distName && existsSync(join(ROOT, 'dist', distName))) {
      console.log(`= ${site.name} 未变更，跳过（${prev.version}，分类 ${prev.categories}）`);
      index.push(prev.indexEntry);
      report.push(`## ${site.name}（${site.slug}）— 未变更跳过`, '', `版本 ${prev.version}，分类 ${prev.categories} 个，上次测试通过`, '');
      continue;
    }
    console.log(`> ${site.name} 生成+测试中…`);
    try {
      const categories = await fetchCategories(site);
      // 版本：首版用配置版本；内容哈希变化且已有版本则升 patch
      let version = site.version || '1.0.0';
      if (prev?.version && prev.hash !== siteHash && prev.version >= version) version = bumpPatch(prev.version);
      const { manifest, mainJs } = buildPlugin(site, categories, version);
      const steps = await testPlugin(site, mainJs, categories);

      const pluginDir = join(ROOT, 'plugins', site.slug);
      mkdirSync(pluginDir, { recursive: true });
      writeFileSync(join(pluginDir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
      writeFileSync(join(pluginDir, 'main.js'), mainJs);
      const pkgName = `${site.slug}-${version}.idjplugin`;
      writeFileSync(join(ROOT, 'dist', pkgName),
        JSON.stringify({ manifest, files: { 'main.js': mainJs } }));
      const entry = {
        slug: site.slug, name: site.name, version, site: site.base,
        categories: categories.length, file: `dist/${pkgName}`,
        testedAt: today, requests: requestCount,
        tests: steps.map(s => `${s.name}: ${s.ok ? 'OK' : 'FAIL'} (${s.note})`),
      };
      index.push(entry);
      state[site.slug] = { hash: siteHash, version, status: 'passed', categories: categories.length, indexEntry: entry };
      report.push(`## ${site.name}（${site.slug}）— 通过`, '',
        `版本 ${version}，分类/标签 ${categories.length} 个，请求 ${requestCount} 次，包 dist/${pkgName}`, '',
        ...steps.map(s => `- ${s.name}：${s.ok ? 'OK' : 'FAIL'} — ${s.note}`), '');
      console.log(`  OK 分类 ${categories.length}，${steps.map(s => s.name).join('/')}`);
    } catch (e) {
      const reason = String(e.message || e);
      state[site.slug] = { hash: siteHash, version: prev?.version || site.version || '1.0.0', status: 'failed', reason, testedAt: today };
      report.push(`## ${site.name}（${site.slug}）— 失败`, '', `原因：${reason}（请求 ${requestCount} 次）`, '');
      console.log(`  FAIL ${reason}`);
    }
    writeFileSync(statePath, JSON.stringify(state, null, 2) + '\n');
  }

  writeFileSync(join(ROOT, 'index.json'), JSON.stringify({
    generatedAt: today, source: config.source, plugins: index,
  }, null, 2) + '\n');
  // i短剧订阅格式：{name, plugins:[{id,name,manifest,type,adult,version,description}]}
  // manifest 用相对路径，app 按订阅 URL 解析；仓库公开时订阅链接为 raw .../subscription.json，
  // 私有仓库 app 无鉴权拉不到，只能下载 .idjplugin 本地导入。
  writeFileSync(join(ROOT, 'subscription.json'), JSON.stringify({
    name: 'iduanju-adult-plugins',
    plugins: index.map(e => {
      const m = JSON.parse(readFileSync(join(ROOT, 'plugins', e.slug, 'manifest.json'), 'utf8'));
      return {
        id: m.id, name: m.name, manifest: `plugins/${e.slug}/manifest.json`,
        type: m.type, adult: m.adult, version: m.version, description: m.description,
      };
    }),
  }, null, 2) + '\n');
  report.push('---', '', '注：全部为 VM 侧 mock-host 测试，未真机验证；封面与播放以用户手机导入后实测为准。', '');
  writeFileSync(join(ROOT, 'report.md'), report.join('\n'));
  console.log(`\n完成：${index.length} 个插件通过，见 index.json / report.md`);
}

main().catch(e => { console.error(e); process.exit(1); });
