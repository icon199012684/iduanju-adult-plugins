# adult-plugin-automation

每天自动从 18+ tube 站榜单（https://theporndude.com/zh/top-porn-tube-sites）站点生成 i短剧插件（type=video、adult=true），mock-host 测试通过后上传到私有 GitHub 仓库 `iduanju-adult-plugins` 的流水线。第一阶段已完成：本地脚本 + 首批插件生成与测试；GitHub 上传与每日定时待仓库就绪后接上（见下）。

## 文件

- `sites.json` — 站点配置与抓取限额。榜单页被域名策略拦截、未绕过抓取，名单为人工整理的榜单常见站并逐站实测；`enabled:false` 的站带跳过原因。每个启用站配置：域名、详情链接正则、首页分类、分类页 URL 与分类链接正则、搜索 URL 模板、分页风格、流提取类型、manifest 域名白名单。
- `template.js` — 通用 tube 站插件模板。home=最新/热门，category=生成时从站点分类页抓全并内嵌的完整分类/标签，search，detail 单集，play 时现抓详情页提取流（不缓存签名）。封面带 Referer。站点差异只在配置里。
- `generate.mjs` — 流水线脚本（Node ≥18，无第三方依赖）。
- `plugins/<slug>/` — 生成的插件源码（manifest.json + main.js）。
- `dist/<slug>-<version>.idjplugin` — 测试通过的插件包（JSON：{manifest, files:{main.js}}）。
- `index.json` — 通过插件清单（名称、版本、站点、分类数、测试结果）。
- `report.md` — 每站成功/失败及原因。
- `state.json` — 增量状态（配置+模板哈希、版本、状态）。

## 运行

```bash
node generate.mjs                 # 增量：未变更且上次通过的站跳过
node generate.mjs --force         # 全部重新生成+测试
node generate.mjs --only=eporner,pornhub
```

每站流程：抓分类页收全分类 → 生成插件 → Node mock host 跑 home / 两个分类 / search / detail / play 全流程 → 封面带 Referer 取头部验证 → 流地址取 playlist 文本或媒体头部验证（不下载媒体本体）。全过才进 `dist/` 与 `index.json`；失败只进 `report.md` 并记录原因，下次运行自动重试。

抓取克制：`sites.json` 的 `limits` 控制请求间隔（默认 700ms）与单站请求上限（默认 40）。

版本号：首版 1.0.0；站点配置或模板变更导致重新生成时升 patch（如 1.0.1）；`sites.json` 里手动写更高版本则以配置为准。

## 加站点

1. 先人工实测：首页/分类/搜索/详情在 VM 网络下可达，详情页能提取正片流（不是预览 clip），封面带 Referer 可取。
2. 在 `sites.json` 加一条配置：`detailPattern`（详情链接正则，1 个捕获组）、`homeCategories`、`categoryPageStyle`（path / path0 / query）、`searchUrl`/`searchPageUrl`（{kw}、{page}、{page0} 占位）、`categories`（分类页 URL + 链接正则，或 pornhubJson 类型）、`streamType`（mediaDefinitions / kvs / eporner / xvideos，新结构需在 template.js 加提取函数）、`domains`（含封面/流 CDN 域名）。
3. `node generate.mjs --only=<slug>` 验证，通过后纳入每日运行。
4. Cloudflare/地区封锁/登录墙/付费内容：记 `enabled:false` + 原因跳过，不绕过验证、不绕付费。

## 每日定时 + GitHub 上传（待接）

仓库 `iduanju-adult-plugins`（私有）就绪并授权后，由主 agent 接上：

1. 每日 cron 调用 `node generate.mjs`（增量，未变更站跳过、失败站重试、新站生成）。
2. 把 `dist/`、`index.json`、`report.md`、`plugins/`、`sites.json`、`template.js`、`generate.mjs`、`README.md` 提交推送到私有仓库；无变更则不提交。
3. 榜单名单更新：脚本尝试合规抓取榜单页解析新站加入 `sites.json` 待测名单；抓不到（域名策略）就用现有名单并在 report.md 注明，不绕过。

凭据不写进任何文件：GitHub 推送走已连接的 GitHub 授权。

## 注意

- 全部测试为 VM 侧 mock-host 测试，未真机验证；封面显示与播放以手机导入后实测为准。
- 流地址多为短时签名，插件在 play 时现抓详情页提取，不要缓存。
- 分类/标签在生成时抓全内嵌，站点新增分类会在下一次重新生成（配置/模板变更或 --force）时更新。
