# adult-plugin-automation 运行报告 2026-12-28

站点来源：https://theporndude.com/zh/top-porn-tube-sites（榜单页被 browser.open 域名策略拦截，未绕过抓取；站点名单为人工整理的榜单常见 tube 站，逐站实测可达性后写入。每日运行时脚本可尝试合规抓取榜单更新名单，抓不到则用本配置名单并在 report.md 注明。）

## Eporner（eporner）— 未变更跳过

版本 1.0.0，分类 84 个，上次测试通过

## PornTrex（porntrex）— 未变更跳过

版本 1.0.0，分类 95 个，上次测试通过

## XVIDEOS（xvideos）— 未变更跳过

版本 1.0.0，分类 2000 个，上次测试通过

## Pornhub（pornhub）— 未变更跳过

版本 1.0.0，分类 151 个，上次测试通过

## YouPorn（youporn）— 未变更跳过

版本 1.0.0，分类 82 个，上次测试通过

## Thumbzilla（thumbzilla）— 未变更跳过

版本 1.0.0，分类 39 个，上次测试通过

## Tube8（tube8）— 未变更跳过

版本 1.0.0，分类 75 个，上次测试通过

## RedTube（redtube）— 未变更跳过

版本 1.0.0，分类 77 个，上次测试通过

## SpankBang（spankbang）— 跳过

VM 网络下首页 HTTP 403（Cloudflare/地区封锁），跳过不绕过

## Sxyprn（sxyprn）— 跳过

VM 网络下首页 HTTP 403，跳过不绕过

## Fuq（fuq）— 跳过

VM 网络下首页 HTTP 403，跳过不绕过

## HQporner（hqporner）— 跳过

VM 网络下连接超时/无响应，跳过

## VPorn（vporn）— 跳过

VM 网络下连接超时/无响应，跳过

## Beeg（beeg）— 跳过

首页为 JS 应用壳，静态 HTML 无列表/详情链接，未做

## HClips（hclips）— 跳过

首页静态 HTML 无列表链接（JS 渲染），未做

## Txxx（txxx）— 跳过

首页静态 HTML 无列表链接（JS 渲染），未做

## HDZog（hdzog）— 跳过

首页静态 HTML 无列表链接（JS 渲染），未做

## xHamster（xhamster）— 跳过

首页为 JS/年龄验证壳，静态 HTML 无列表，未做不绕过

## XNXX（xnxx）— 跳过

首页静态 HTML 几乎无列表链接，未做（结构与 XVIDEOS 相近，后续可按 xvideos 模板适配）

## PornDig（porndig）— 跳过

列表/分类可抓，但播放流在 JS 播放器接口里，详情页只有预览 clip，未提取到正片流，跳过不硬凑

## DrTuber（drtuber）— 跳过

列表可抓，播放流在 JS 播放器接口里，详情/embed 页无直链，跳过不硬凑

## FapVid（fapvid）— 跳过

首页未识别到详情链接结构，未做

---

注：全部为 VM 侧 mock-host 测试，未真机验证；封面与播放以用户手机导入后实测为准。
