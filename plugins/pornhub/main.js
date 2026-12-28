// Pornhub（https://www.pornhub.com）i短剧 idj1 插件（video / adult）
// 由 adult-plugin-automation 流水线按通用 tube 站模板生成，站点差异在 CONFIG 里。
// 分类/标签在生成时从站点分类页抓全并内嵌；播放时重新抓详情页提取流地址，不缓存签名。
// 付费/登录内容不绕过；年龄限制仅靠 manifest 的 adult:true 标记。

const CONFIG = {"slug":"pornhub","name":"Pornhub","base":"https://www.pornhub.com","detailPattern":"href=\"(/view_video\\.php\\?viewkey=[^\"&]+)\"","homeCategories":[{"id":"home:new","name":"最新","pageUrl":"/video?page={page}","url":"/video"},{"id":"home:viewed","name":"最多观看","pageUrl":"/video?o=mv&page={page}","url":"/video?o=mv"},{"id":"home:rated","name":"评分最高","pageUrl":"/video?o=tr&page={page}","url":"/video?o=tr"}],"categoryPageStyle":"query","searchUrl":"/video/search?search={kw}","searchPageUrl":"/video/search?search={kw}&page={page}","searchSlug":false,"streamType":"mediaDefinitions","categories":[{"id":"/categories/teen","name":"18-25"},{"id":"/video?c=105","name":"60FPS"},{"id":"/video/search?search=ai","name":"Ai"},{"id":"/video?c=3","name":"Amateur"},{"id":"/video?c=35","name":"Anal"},{"id":"/video?c=98","name":"Arab"},{"id":"/video?c=1","name":"Asian"},{"id":"/categories/babe","name":"Babe"},{"id":"/video?c=89","name":"Babysitter (18+)"},{"id":"/video?c=6","name":"BBW"},{"id":"/video?c=141","name":"Behind The Scenes"},{"id":"/video?c=4","name":"Big Ass"},{"id":"/video?c=7","name":"Big Dick"},{"id":"/video?c=8","name":"Big Tits"},{"id":"/video?c=76","name":"Bisexual Male"},{"id":"/video?c=9","name":"Blonde"},{"id":"/video?c=13","name":"Blowjob"},{"id":"/video?c=10","name":"Bondage"},{"id":"/video?c=102","name":"Brazilian"},{"id":"/video?c=96","name":"British"},{"id":"/video?c=11","name":"Brunette"},{"id":"/video?c=14","name":"Bukkake"},{"id":"/video?c=86","name":"Cartoon"},{"id":"/video?c=90","name":"Casting"},{"id":"/video?c=12","name":"Celebrity"},{"id":"/video?c=732","name":"Closed Captions"},{"id":"/categories/college","name":"College (18+)"},{"id":"/video?c=57","name":"Compilation"},{"id":"/video?c=241","name":"Cosplay"},{"id":"/video?c=15","name":"Creampie"},{"id":"/video?c=242","name":"Cuckold"},{"id":"/video?c=16","name":"Cumshot"},{"id":"/video?c=100","name":"Czech"},{"id":"/video/search?search=deepthroat","name":"Deepthroat"},{"id":"/described-video","name":"Described Video"},{"id":"/video?c=72","name":"Double Penetration"},{"id":"/video?c=17","name":"Ebony"},{"id":"/video?c=55","name":"Euro"},{"id":"/video?c=115","name":"Exclusive"},{"id":"/video?c=93","name":"Feet"},{"id":"/video?c=502","name":"Female Orgasm"},{"id":"/video?c=18","name":"Fetish"},{"id":"/video?c=592","name":"Fingering"},{"id":"/video?c=19","name":"Fisting"},{"id":"/video?c=94","name":"French"},{"id":"/video?c=32","name":"Funny"},{"id":"/video?c=881","name":"Gaming"},{"id":"/video?c=80","name":"Gangbang"},{"id":"/video?c=95","name":"German"},{"id":"/video?c=20","name":"Handjob"},{"id":"/video?c=21","name":"Hardcore"},{"id":"/hd","name":"HD Porn"},{"id":"/categories/hentai","name":"Hentai"},{"id":"/video?c=101","name":"Indian"},{"id":"/interactive","name":"Interactive"},{"id":"/video?c=25","name":"Interracial"},{"id":"/video?c=97","name":"Italian"},{"id":"/video?c=111","name":"Japanese"},{"id":"/video?c=103","name":"Korean"},{"id":"/video?c=26","name":"Latina"},{"id":"/video?c=27","name":"Lesbian"},{"id":"/video?c=78","name":"Massage"},{"id":"/video?c=22","name":"Masturbation"},{"id":"/video?c=28","name":"Mature"},{"id":"/video?c=29","name":"MILF"},{"id":"/video?c=512","name":"Muscular Men"},{"id":"/video?c=121","name":"Music"},{"id":"/video?c=181","name":"Old/Young (18+)"},{"id":"/video?c=2","name":"Orgy"},{"id":"/video?c=201","name":"Parody"},{"id":"/video?c=53","name":"Party"},{"id":"/video?c=211","name":"Pissing"},{"id":"/video?c=891","name":"Podcast"},{"id":"/popularwithwomen","name":"Popular With Women"},{"id":"/categories/pornstar","name":"Pornstar"},{"id":"/video?c=41","name":"POV"},{"id":"/video?c=24","name":"Public"},{"id":"/video?c=131","name":"Pussy Licking"},{"id":"/video/search?search=reaction","name":"Reaction"},{"id":"/video?c=31","name":"Reality"},{"id":"/video?c=42","name":"Red Head"},{"id":"/video?c=81","name":"Role Play"},{"id":"/video?c=522","name":"Romantic"},{"id":"/video?c=67","name":"Rough Sex"},{"id":"/video?c=99","name":"Russian"},{"id":"/video?c=88","name":"School (18+)"},{"id":"/sfw","name":"SFW"},{"id":"/video?c=59","name":"Small Tits"},{"id":"/video?c=91","name":"Smoking"},{"id":"/video?c=492","name":"Solo Female"},{"id":"/video?c=92","name":"Solo Male"},{"id":"/video?c=69","name":"Squirt"},{"id":"/video?c=444","name":"Step Fantasy"},{"id":"/video?c=542","name":"Strap On"},{"id":"/video?c=33","name":"Striptease"},{"id":"/video?c=562","name":"Tattooed Women"},{"id":"/video?c=65","name":"Threesome"},{"id":"/video?c=23","name":"Toys"},{"id":"/transgender","name":"Transgender"},{"id":"/video?c=138","name":"Verified Amateurs"},{"id":"/video?c=482","name":"Verified Couples"},{"id":"/video?c=139","name":"Verified Models"},{"id":"/video?c=43","name":"Vintage"},{"id":"/vr","name":"Virtual Reality"},{"id":"/video?c=61","name":"Webcam"},{"id":"/video/incategories/anal/cartoon","name":"Cartoon Anal"},{"id":"/video/incategories/cartoon/lesbian","name":"Cartoon Lesbian"},{"id":"/video/incategories/cartoon/hentai","name":"Cartoon Hentai"},{"id":"/video/incategories/big-tits/cartoon","name":"Cartoon Big Tits"},{"id":"/video/incategories/cartoon/creampie","name":"Cartoon Creampie"},{"id":"/video/incategories/cartoon/transgender","name":"Cartoon Transgender"},{"id":"/video/incategories/big-dick/cartoon","name":"Cartoon Big Dick"},{"id":"/video/incategories/cartoon/compilation","name":"Cartoon Compilation"},{"id":"/video/incategories/cartoon/rough-sex","name":"Cartoon Rough Sex"},{"id":"/video?c=712","name":"Cartoon Uncensored"},{"id":"/video/incategories/anal/hentai","name":"Hentai Anal"},{"id":"/video/incategories/hentai/lesbian","name":"Hentai Lesbian"},{"id":"/video/incategories/big-tits/hentai","name":"Hentai Big Tits"},{"id":"/video/incategories/bondage/hentai","name":"Hentai Bondage"},{"id":"/video/incategories/creampie/hentai","name":"Hentai Creampie"},{"id":"/video/incategories/hentai/transgender","name":"Hentai Transgender"},{"id":"/video/incategories/gangbang/hentai","name":"Hentai Gangbang"},{"id":"/video/incategories/hentai/rough-sex","name":"Hentai Rough Sex"},{"id":"/video?c=722","name":"Hentai Uncensored"},{"id":"/video/incategories/18-25/lesbian","name":"Lesbian 18-25"},{"id":"/video/incategories/lesbian/milf","name":"Lesbian MILF"},{"id":"/video/incategories/anal/lesbian","name":"Lesbian Anal"},{"id":"/video/incategories/big-tits/lesbian","name":"Lesbian Big Tits"},{"id":"/video/incategories/lesbian/popular-with-women","name":"Lesbian Popular With Women"},{"id":"/video?c=532","name":"Lesbian Scissoring"},{"id":"/video/incategories/amateur/lesbian","name":"Lesbian Amateur"},{"id":"/video/incategories/18-25/threesome","name":"Threesome 18-25"},{"id":"/video/incategories/milf/threesome","name":"Threesome MILF"},{"id":"/video/incategories/anal/threesome","name":"Threesome Anal"},{"id":"/video/incategories/lesbian/threesome","name":"Threesome Lesbian"},{"id":"/video/incategories/big-tits/threesome","name":"Threesome Big Tits"},{"id":"/video/incategories/babysitter-18/threesome","name":"Threesome Babysitter (18+)"},{"id":"/video/incategories/popular-with-women/threesome","name":"Threesome Popular With Women"},{"id":"/video?c=761","name":"Threesome FFM"},{"id":"/video/incategories/amateur/threesome","name":"Threesome Amateur"},{"id":"/video/incategories/big-dick/transgender","name":"Transgender Big Dick"},{"id":"/video/incategories/compilation/transgender","name":"Transgender Compilation"},{"id":"/video/incategories/transgender/vr","name":"Transgender Virtual Reality"},{"id":"/video?c=572","name":"Transgender Trans With Girl"},{"id":"/video/incategories/18-25/vr","name":"Virtual Reality 18-25"},{"id":"/video/incategories/anal/vr","name":"Virtual Reality Anal"},{"id":"/video/incategories/threesome/vr","name":"Virtual Reality Threesome"},{"id":"/video/incategories/hentai/vr","name":"Virtual Reality Hentai"},{"id":"/video/incategories/big-tits/vr","name":"Virtual Reality Big Tits"},{"id":"/video/incategories/60fps-1/vr","name":"Virtual Reality 60FPS"},{"id":"/video?c=612","name":"Virtual Reality 360°"}]};
const UA = 'Mozilla/5.0 (Linux; Android 14; vivo V2244A) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';

function base() { return CONFIG.base; }
function headers(extra) {
  const h = { 'User-Agent': UA, 'Accept-Language': 'en-US,en;q=0.9', Referer: base() + '/' };
  if (extra) for (const k in extra) h[k] = extra[k];
  return h;
}
async function getText(url, referer) {
  const res = await host.http.request({
    method: 'GET', url,
    headers: headers(referer ? { Referer: referer } : null),
    timeout: 25000,
  });
  if (!res || res.status !== 200) {
    throw host.error('E_HTTP', CONFIG.name + ' 返回 HTTP ' + (res ? res.status : '无响应') + '，稍后再试');
  }
  return String(res.body || '');
}
function decodeEntities(s) {
  return String(s || '')
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ').replace(/&period;/g, '.')
    .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(parseInt(n, 10)))
    .replace(/&amp;/g, '&');
}
function stripTags(s) { return decodeEntities(String(s || '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim(); }
function absUrl(u) {
  u = decodeEntities(u || '').trim().replace(/\\\//g, '/');
  if (!u) return '';
  if (u.indexOf('//') === 0) return 'https:' + u;
  if (/^https?:\/\//.test(u)) return u;
  if (u.charAt(0) === '/') return base() + u;
  return base() + '/' + u;
}
function pathOf(u) {
  u = decodeEntities(u || '').trim();
  const m = u.match(/^https?:\/\/[^/]+(\/.*)$/);
  return m ? m[1] : (u.charAt(0) === '/' ? u : '/' + u);
}
function slugTitle(href) {
  const parts = pathOf(href).split('/').filter(Boolean);
  let slug = parts[parts.length - 1] || '';
  slug = slug.replace(/\.html$/, '').replace(/[_-]+/g, ' ').trim();
  if (!slug || /^\d+$/.test(slug)) return '';
  return slug.charAt(0).toUpperCase() + slug.slice(1);
}

// ---- 列表解析：详情链接锚点 + 前后窗口找标题/封面 ----
function parseList(html) {
  const items = [];
  const seen = {};
  const re = new RegExp(CONFIG.detailPattern, 'g');
  let m;
  while ((m = re.exec(html))) {
    const href = m[1];
    const id = pathOf(href);
    if (!id || seen[id]) continue;
    const before = html.slice(Math.max(0, m.index - 900), m.index);
    const after = html.slice(m.index, m.index + 1600);
    // 标题：卡片 aria-label（取窗口内最后一个）> 锚点 title > img alt > slug
    let title = '';
    const aria = before.match(/aria-label="([^"]+)"/g);
    if (aria && aria.length) title = decodeEntities(aria[aria.length - 1].match(/aria-label="([^"]+)"/)[1]).trim();
    if (!title) {
      const tm = after.match(/^[^>]*title="([^"]+)"/);
      if (tm) title = decodeEntities(tm[1]).trim();
    }
    if (!title) {
      const am = after.match(/<img[^>]+alt="([^"]+)"/);
      if (am) title = decodeEntities(am[1]).trim();
    }
    if (!title) title = slugTitle(href);
    if (!title) continue;
    seen[id] = 1;
    const item = { id, title };
    // 封面：锚点后第一张有效图（data-src/data-o_thumb/srcset/src）
    const imgRe = /(?:data-o_thumb|data-src|data-original|data-srcset|src)="([^"]+)"/g;
    let im;
    while ((im = imgRe.exec(after))) {
      let u = decodeEntities(im[1]).split(',')[0].trim().split(' ')[0];
      if (!u || u.indexOf('data:') === 0) continue;
      if (/\.svg(\?|$)|logo|blank\.gif|lightbox-blank/i.test(u)) continue;
      if (!/\.(jpe?g|png|webp|mp4)(\?|$)/i.test(u) && u.indexOf('/videos/') < 0) continue;
      item.cover = absUrl(u);
      item.coverHeaders = { Referer: base() + '/', 'User-Agent': UA };
      break;
    }
    const dur = after.match(/(\d{1,3}:\d{2}(?::\d{2})?)/);
    if (dur) item.remarks = dur[1];
    items.push(item);
  }
  return items;
}
function fillTemplate(tpl, page, kw) {
  return tpl
    .replace(/\{page0\}/g, String(Math.max(0, page - 1)))
    .replace(/\{page\}/g, String(page))
    .replace(/\{kw\}/g, kw || '');
}
async function listAt(url, page) {
  const html = await getText(absUrl(url), base() + '/');
  const items = parseList(html);
  if (!items.length && page === 1) {
    throw host.error('E_PARSE', CONFIG.name + ' 列表解析不到视频，源站结构可能变了');
  }
  return { items, page, hasMore: items.length >= 20 };
}
function categoryUrl(id, page) {
  const home = (CONFIG.homeCategories || []).filter(c => c.id === id)[0];
  if (home) return page <= 1 ? home.url : fillTemplate(home.pageUrl, page);
  if (page <= 1) return id;
  const style = CONFIG.categoryPageStyle;
  if (style === 'path') return id.replace(/\/?$/, '/') + page + '/';
  if (style === 'path0') return id.replace(/\/$/, '') + '/' + (page - 1);
  // query
  return id + (id.indexOf('?') >= 0 ? '&' : '?') + 'page=' + page;
}
function allCategories() {
  const home = (CONFIG.homeCategories || []).map((c, i) => ({
    id: c.id, name: c.name, group: '推荐', isHome: i === 0,
  }));
  const cats = (CONFIG.categories || []).map(c => ({ id: c.id, name: c.name, group: '分类' }));
  return home.concat(cats);
}

// ---- 详情 ----
async function detailOf(id) {
  const path = pathOf(id);
  const url = base() + path;
  const html = await getText(url, base() + '/');
  let title = '';
  const og = html.match(/property="og:title" content="([^"]+)"/);
  if (og) title = decodeEntities(og[1]).trim();
  if (!title) {
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
    if (h1) title = stripTags(h1[1]);
  }
  if (!title) title = slugTitle(path) || CONFIG.name + ' 视频';
  title = title.replace(/\s*[|\-–]\s*(EPORNER|PornTrex|XVIDEOS\.COM|Pornhub|YouPorn|Thumbzilla|Tube8|RedTube).*$/i, '').trim();
  const out = { title };
  const ogi = html.match(/property="og:image" content="([^"]+)"/);
  if (ogi) { out.cover = absUrl(ogi[1]); out.coverHeaders = { Referer: url, 'User-Agent': UA }; }
  const desc = html.match(/name="description" content="([^"]*)"/);
  if (desc) out.desc = decodeEntities(desc[1]).trim().slice(0, 500);
  out.lines = [{ name: CONFIG.name, episodes: [{ id: path, name: '正片' }] }];
  return out;
}

// ---- 播放流提取（播放时现抓详情页） ----
function extractJsonArray(html, key) {
  const idx = html.indexOf('"' + key + '"');
  if (idx < 0) return null;
  const start = html.indexOf('[', idx);
  if (start < 0) return null;
  let depth = 0, inStr = false, esc = false;
  for (let i = start; i < html.length; i++) {
    const ch = html[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
    } else if (ch === '"') inStr = true;
    else if (ch === '[') depth++;
    else if (ch === ']') { depth--; if (depth === 0) {
      try { return JSON.parse(html.slice(start, i + 1)); } catch (e) { return null; }
    } }
  }
  return null;
}
async function streamsFromMediaDefinitions(html, pageUrl) {
  const streams = [];
  const defs = extractJsonArray(html, 'mediaDefinitions');
  if (!defs) return streams;
  const seen = {};
  const addDef = d => {
    if (!d || !d.videoUrl) return;
    const url = absUrl(d.videoUrl);
    if (seen[url]) return;
    seen[url] = 1;
    const fmt = d.format === 'hls' || /\.m3u8/.test(url) ? 'hls' : 'mp4';
    const name = d.quality ? String(d.quality) + 'p' : (fmt === 'hls' ? 'HLS' : 'MP4');
    streams.push({ name, url, format: fmt, headers: { Referer: pageUrl, 'User-Agent': UA } });
  };
  for (const d of defs) {
    if (!d || !d.videoUrl) continue;
    // MindGeek remote 定义：/media/hls|mp4 端点返回各清晰度 JSON，需播放时现取
    if (d.remote || /\/media\/(hls|mp4)/.test(d.videoUrl)) {
      try {
        const text = await getText(absUrl(d.videoUrl), pageUrl);
        const arr = JSON.parse(text);
        if (Array.isArray(arr)) arr.forEach(addDef);
        continue;
      } catch (e) { /* 单个格式失败不挡其他 */ }
    }
    addDef(d);
  }
  // 高清在前，HLS 优先于同清晰度 MP4
  streams.sort((a, b) => ((parseInt(b.name, 10) || 0) - (parseInt(a.name, 10) || 0))
    || (a.format === b.format ? 0 : a.format === 'hls' ? -1 : 1));
  return streams;
}
function streamsFromKvs(html, pageUrl) {
  const streams = [];
  const fields = ['video_url', 'video_alt_url', 'video_alt_url2', 'video_alt_url3'];
  fields.forEach(f => {
    const m = html.match(new RegExp(f + "\\s*:\\s*'([^']+)'"));
    if (!m) return;
    const url = absUrl(m[1]);
    const qm = url.match(/_(\d{3,4})p\.mp4/);
    const tm = html.match(new RegExp(f + "_text\\s*:\\s*'([^']+)'"));
    streams.push({
      name: tm ? tm[1] : (qm ? qm[1] + 'p' : '原画'),
      url, format: 'mp4', headers: { Referer: pageUrl, 'User-Agent': UA },
    });
  });
  streams.sort((a, b) => (parseInt(b.name, 10) || 0) - (parseInt(a.name, 10) || 0));
  return streams;
}
function streamsFromEporner(html, pageUrl) {
  // contentUrl 的 gvideo 直链实测 403；详情页 dload h264 链接 302 到签名 CDN 可播（播放时现抓）
  const streams = [];
  const seen = {};
  const re = /href="(\/dload\/[^"]+?\/(\d{3,4})\/[^"]+?\.mp4)"/g;
  let m;
  while ((m = re.exec(html))) {
    if (/-av1\.mp4/.test(m[1])) continue;
    if (parseInt(m[2], 10) > 1080) continue; // 1440/2160 dload 实测返回 HTML（需登录），不收
    const q = m[2] + 'p';
    if (seen[q]) continue;
    seen[q] = 1;
    streams.push({ name: q, url: absUrl(m[1]), format: 'mp4', headers: { Referer: pageUrl, 'User-Agent': UA } });
  }
  streams.sort((a, b) => parseInt(b.name, 10) - parseInt(a.name, 10));
  return streams;
}
function streamsFromXvideos(html, pageUrl) {
  const streams = [];
  const hls = html.match(/setVideoHLS\('([^']+)'\)/);
  if (hls) streams.push({ name: 'HLS', url: absUrl(hls[1]), format: 'hls', headers: { Referer: pageUrl, 'User-Agent': UA } });
  const high = html.match(/setVideoUrlHigh\('([^']+)'\)/);
  if (high) streams.push({ name: '高清', url: absUrl(high[1]), format: 'mp4', headers: { Referer: pageUrl, 'User-Agent': UA } });
  const low = html.match(/setVideoUrlLow\('([^']+)'\)/);
  if (low) streams.push({ name: '标清', url: absUrl(low[1]), format: 'mp4', headers: { Referer: pageUrl, 'User-Agent': UA } });
  return streams;
}
async function playOf(episodeId) {
  const path = pathOf(episodeId);
  const pageUrl = base() + path;
  const html = await getText(pageUrl, base() + '/');
  let streams = [];
  if (CONFIG.streamType === 'mediaDefinitions') streams = await streamsFromMediaDefinitions(html, pageUrl);
  else if (CONFIG.streamType === 'kvs') streams = streamsFromKvs(html, pageUrl);
  else if (CONFIG.streamType === 'eporner') streams = streamsFromEporner(html, pageUrl);
  else if (CONFIG.streamType === 'xvideos') streams = streamsFromXvideos(html, pageUrl);
  if (!streams.length) {
    throw host.error('E_PARSE', CONFIG.name + ' 详情页提取不到播放流，源站结构可能变了或该视频需登录/付费');
  }
  return { streams };
}

export default {
  async home() {
    const first = await listAt(categoryUrl(CONFIG.homeCategories[0].id, 1), 1);
    return { categories: allCategories(), items: first.items };
  },
  async category(arg) {
    const page = Math.max(1, arg.page || 1);
    return listAt(categoryUrl(String(arg.id || CONFIG.homeCategories[0].id), page), page);
  },
  async search(arg) {
    const kw = String(arg.keyword || '').trim();
    const page = Math.max(1, arg.page || 1);
    if (!kw) return { items: [], page, hasMore: false };
    const encoded = CONFIG.searchSlug
      ? kw.toLowerCase().replace(/\s+/g, '-')
      : encodeURIComponent(kw);
    const tpl = page <= 1 ? CONFIG.searchUrl : CONFIG.searchPageUrl;
    return listAt(fillTemplate(tpl, page, encoded), page);
  },
  async detail(arg) {
    return detailOf(arg.id);
  },
  async play(arg) {
    return playOf(arg.episodeId);
  },
};
