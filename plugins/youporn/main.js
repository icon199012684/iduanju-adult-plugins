// YouPorn（https://www.youporn.com）i短剧 idj1 插件（video / adult）
// 由 adult-plugin-automation 流水线按通用 tube 站模板生成，站点差异在 CONFIG 里。
// 分类/标签在生成时从站点分类页抓全并内嵌；播放时重新抓详情页提取流地址，不缓存签名。
// 付费/登录内容不绕过；年龄限制仅靠 manifest 的 adult:true 标记。

const CONFIG = {"slug":"youporn","name":"YouPorn","base":"https://www.youporn.com","detailPattern":"href=\"(/watch/\\d+/)\"","homeCategories":[{"id":"home:new","name":"最新","pageUrl":"/?page={page}","url":"/"},{"id":"home:viewed","name":"最多观看","pageUrl":"/mostviewed/?page={page}","url":"/mostviewed/"}],"categoryPageStyle":"query","searchUrl":"/search/?query={kw}","searchPageUrl":"/search/?query={kw}&page={page}","searchSlug":false,"streamType":"mediaDefinitions","categories":[{"id":"/category/bigdick/","name":"Bigdick"},{"id":"/category/bigtits/","name":"Bigtits"},{"id":"/category/youngandold/","name":"Youngandold"},{"id":"/category/gangbang/","name":"Gangbang"},{"id":"/category/blowjob/","name":"Blowjob"},{"id":"/category/bondage/","name":"Bondage"},{"id":"/category/asian/","name":"Asian"},{"id":"/category/blonde/","name":"Blonde"},{"id":"/category/threesome/","name":"Threesome"},{"id":"/category/stepfantasy/","name":"Stepfantasy"},{"id":"/category/bigass/","name":"Bigass"},{"id":"/category/compilation/","name":"Compilation"},{"id":"/category/transgender/","name":"Transgender"},{"id":"/category/anal/","name":"Anal"},{"id":"/category/amateur/","name":"Amateur"},{"id":"/category/lesbian/","name":"Lesbian"},{"id":"/category/mature/","name":"Mature"},{"id":"/category/milf/","name":"MILF"},{"id":"/category/doublepenetration/","name":"Doublepenetration"},{"id":"/category/creampie/","name":"Creampie"},{"id":"/category/teens/","name":"Teens"},{"id":"/category/squirting/","name":"Squirting"},{"id":"/category/verifiedamateurs/","name":"Verifiedamateurs"},{"id":"/category/hardcore/","name":"Hardcore"},{"id":"/category/masturbation/","name":"Masturbation"},{"id":"/category/small-tits/","name":"Small Tits"},{"id":"/category/arab/","name":"Arab"},{"id":"/category/bbw/","name":"BBW"},{"id":"/category/bisexual/","name":"Bisexual"},{"id":"/category/brazilian/","name":"Brazilian"},{"id":"/category/brunette/","name":"Brunette"},{"id":"/category/bts/","name":"Bts"},{"id":"/category/bukkake/","name":"Bukkake"},{"id":"/category/cartoon/","name":"Cartoon"},{"id":"/category/casting/","name":"Casting"},{"id":"/category/celebrity/","name":"Celebrity"},{"id":"/category/college/","name":"College"},{"id":"/category/cosplay/","name":"Cosplay"},{"id":"/category/cuckold/","name":"Cuckold"},{"id":"/category/cumshot/","name":"Cumshot"},{"id":"/category/ebony/","name":"Ebony"},{"id":"/category/european/","name":"European"},{"id":"/category/facials/","name":"Facials"},{"id":"/category/feet/","name":"Feet"},{"id":"/category/femaleorgasm/","name":"Femaleorgasm"},{"id":"/category/fetish/","name":"Fetish"},{"id":"/category/fingering/","name":"Fingering"},{"id":"/category/fisting/","name":"Fisting"},{"id":"/category/french/","name":"French"},{"id":"/category/funny/","name":"Funny"},{"id":"/category/german/","name":"German"},{"id":"/category/group/","name":"Group"},{"id":"/category/handjob/","name":"Handjob"},{"id":"/category/hd/","name":"HD"},{"id":"/category/hentai/","name":"Hentai"},{"id":"/category/indian/","name":"Indian"},{"id":"/category/interracial/","name":"Interracial"},{"id":"/category/japanese/","name":"Japanese"},{"id":"/category/latina/","name":"Latina"},{"id":"/category/lingerie/","name":"Lingerie"},{"id":"/category/massage/","name":"Massage"},{"id":"/category/muscle/","name":"Muscle"},{"id":"/category/orgy/","name":"Orgy"},{"id":"/category/parody/","name":"Parody"},{"id":"/category/party/","name":"Party"},{"id":"/category/pissing/","name":"Pissing"},{"id":"/category/popular-with-women/","name":"Popular With Women"},{"id":"/category/pov/","name":"POV"},{"id":"/category/public/","name":"Public"},{"id":"/category/pussy-licking/","name":"Pussy Licking"},{"id":"/category/reality/","name":"Reality"},{"id":"/category/redhead/","name":"Redhead"},{"id":"/category/romantic/","name":"Romantic"},{"id":"/category/rough/","name":"Rough"},{"id":"/category/solo-girl/","name":"Solo Girl"},{"id":"/category/solomale/","name":"Solomale"},{"id":"/category/striptease/","name":"Striptease"},{"id":"/category/tattoos/","name":"Tattoos"},{"id":"/category/toys/","name":"Toys"},{"id":"/category/vintage/","name":"Vintage"},{"id":"/category/virtualreality/","name":"Virtualreality"},{"id":"/category/webcam/","name":"Webcam"}]};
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
