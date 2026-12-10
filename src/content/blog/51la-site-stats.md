---
title: '基于 51.LA 实现网站数据统计'
description: '使用 51.LA、Cloudflare Worker 和 KV 给 Astro 博客增加运行天数、访客数与访问量，并记录接入过程中的排错思路。'
date: '2026-11-17'
draft: true
tags:
  - Astro
  - Cloudflare
  - 网站统计
categories:
  - 技术笔记
series:
  - 方法与工具
comments: true
sidebar:
  enable: true
  toc: true
  relatedPosts: true
---

想要查看自己网站的访问情况：访问量、在线人数、用户规模这些数据，需要一个能提供这些指标的统计服务。

梳理了以下几类可选方案：

**自建统计**：其实就是在自己的服务器部署独立统计服务，但我的服务器目前磁盘余量紧张，也不太想再为这个额外承担一套服务工作，这条路也没走。

**第三方平台托管分析**：我之前一直用的是Cloudflare Web Analytics。因为我多个项目网站本身接入 Cloudflare，开启几乎零配置，也是免费的。但这次想把统计数据拉到本站首页展示，而Cloudflare官方没有开放对外数据 API，数据只能在仪表盘里看，所以不合适。最后用了国内的 51.LA，是一个老牌 SaaS 统计平台。免费额度够用，国内访问稳定。目前免费额度包括应用数 30 个、统计每月 300 万 PV、API 每月 100 次请求，具体以官方信息为准。

接下来记录一下关于“51.LA”的使用和接入过程。





最近给博客首页增加了一个“站点信息”区域，用来展示站点运行时间、累计访客数和累计访问量。

运行时间可以直接计算，访客数和访问量则来自 51.LA。这个博客本身通过 Cloudflare Worker 部署，因此我把 51.LA 的统计接口放进同一个 Worker 中，并使用 Workers KV 缓存统计结果。这样既能复用现有部署结构，也能让 AccessKey 和 SecretKey 留在服务端，不出现在浏览器里。

最后的数据链路是：

~~~text
首页 → Cloudflare Worker → Workers KV
                         ↓ 缓存过期
                    51.LA OpenAPI
~~~

整个功能看起来只是显示三个数字，实际接入时却涉及统计 SDK、服务端密钥、Worker 路由、KV 缓存和前端渲染。这里记录最终的实现方式，以及过程中比较容易遇到的问题。

## 关于 51.LA 平台


## 展示内容

首页目前显示三项信息：

- **站点运行**：从配置的起始日期计算运行天数。
- **访客人数**：51.LA 返回的累计独立访客数 `totalUv`。
- **访问量**：51.LA 返回的累计页面浏览量 `totalPv`。

UV 表示独立访客数，同一位访客多次浏览通常只计算为一个访客；PV 表示页面浏览量，每次打开或切换页面都可能产生新的浏览记录。

## 接入 51.LA 统计代码

首先在 51.LA V6 中创建网站应用，填写实际使用的域名，然后获取异步统计代码。

由于博客使用 Astro 的客户端页面切换，需要开启“单页面（SPA）应用支持”。统计 SDK 放在站点公共的 `<head>` 中，让首页、文章、项目等页面都能记录访问数据。

这里需要区分三个容易混淆的值：

| 名称 | 用途 |
|------|------|
| 统计 ID | 51.LA 后台用于标识应用的数字 ID |
| `maskId` | OpenAPI 请求所需的掩码 ID，也会出现在统计 SDK 中 |
| AccessKey / SecretKey | OpenAPI 的身份校验参数，只能保存在服务端 |

统计 ID 不能直接当作 `maskId` 使用。我的第一次请求就是因为混用了这两个值，导致接口一直返回鉴权错误。

## 为什么需要 Cloudflare Worker

如果前端直接请求 51.LA OpenAPI，就需要把 AccessKey 和 SecretKey 放到浏览器可访问的代码或请求中。任何人都能从浏览器网络面板或构建产物中看到这些值，因此统计请求更适合放在当前已经存在的 Worker 运行时里。

Worker 在服务端读取 Cloudflare Secret，生成签名后调用 51.LA，再把前端需要的 `totalUv` 和 `totalPv` 返回给首页：

~~~ts
interface Env {
  SITE_STATS_CACHE: StatsCache;
  ACCESS_KEY: string;
  SECRET_KEY: string;
}

const API_URL = 'https://v6-open.51.la/open/overview/get';
const MASK_ID = '这里填写应用的 maskId';
~~~

前端永远不会接触 SecretKey，也不需要知道 51.LA 的完整响应结构。

## 中等安全性签名

51.LA OpenAPI 支持低、中、高三种校验方式。最终选择的是中等安全性：请求携带 AccessKey，同时使用 SecretKey 生成签名，但返回结果不额外加密。

签名原文需要按照字典顺序拼接：

~~~text
accessKey=value1&nonce=value2&secretKey=value3&timestamp=value4
~~~

然后计算 SHA-256，并把结果转换为大写：

~~~ts
const signParams = new URLSearchParams({
  accessKey: env.ACCESS_KEY,
  nonce,
  secretKey: env.SECRET_KEY,
  timestamp,
});

const sortedParams = [...signParams.entries()].sort(([a], [b]) => a.localeCompare(b));
const sign = await sha256(new URLSearchParams(sortedParams).toString());
~~~

SHA-256 可以直接使用 Workers 提供的 Web Crypto API：

~~~ts
async function sha256(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);

  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}
~~~

生成签名后，再发送 JSON 请求：

~~~ts
const response = await fetch(API_URL, {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({
    maskId: MASK_ID,
    accessKey: env.ACCESS_KEY,
    nonce,
    timestamp,
    sign,
  }),
});
~~~

## 使用 KV 控制调用次数

51.LA 免费套餐每月提供的 OpenAPI 调用次数有限。如果每位访客打开首页时都直接请求一次，很快就会用完额度。

这里按日期生成 KV 键，同一天所有访客共享一份缓存：

~~~ts
const today = new Date().toISOString().slice(0, 10);
const key = `site-stats:${today}`;
const cached = await env.SITE_STATS_CACHE.get(key, 'json');

if (cached) return cached;
~~~

当天没有缓存时才请求 51.LA，请求成功后保存结果：

~~~ts
const stats = {
  totalUv: result.bean.totalUv ?? 0,
  totalPv: result.bean.totalPv ?? 0,
  updatedAt: new Date().toISOString(),
};

await env.SITE_STATS_CACHE.put(key, JSON.stringify(stats), {
  expirationTtl: 172800,
});
~~~

另外保留一个 `site-stats:latest` 缓存。51.LA 临时不可用时，Worker 可以返回最近一次成功数据，避免首页立即变成空白。

## Worker 路由配置

博客和 Worker 使用同一个 Cloudflare 项目。静态资源来自 `dist`，API 请求则交给 `src/worker.ts`：

~~~json
{
  "main": "src/worker.ts",
  "assets": {
    "directory": "./dist",
    "binding": "ASSETS",
    "run_worker_first": ["/api/*"]
  }
}
~~~

`run_worker_first` 很关键。如果没有这一项，Cloudflare 静态资源系统可能先处理 `/api/site-stats`，找不到对应文件后直接返回博客的 404 页面，请求根本不会进入 Worker。

Worker 只拦截统计接口，其余请求继续交给静态资源：

~~~ts
export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/site-stats') {
      return json(await getSiteStats(env));
    }

    return env.ASSETS.fetch(request);
  },
};
~~~

## Cloudflare 密钥要放在运行时环境

这次排查时间最长的问题并不在签名代码，而是密钥放错了位置。

Cloudflare 中同时存在“构建变量和机密”与“运行时变量和密钥”。前者只在构建命令执行时可用，Worker 运行时读取不到；后者才会出现在 `env.ACCESS_KEY` 和 `env.SECRET_KEY` 中。

正确位置是：

~~~text
Workers 和 Pages
→ my-blog
→ 设置
→ 变量和密钥
→ 运行时变量和密钥
~~~

两个值都应设置为“密钥”：

~~~text
ACCESS_KEY
SECRET_KEY
~~~

密钥内容不应写入源码、前端配置、日志或文章。构建环境中如果存在重复的同名密钥，可以删除，减少不必要的暴露范围。

## 首页读取统计数据

首页只需要访问自己的 Worker 接口：

~~~js
fetch('/api/site-stats')
  .then((response) => (response.ok ? response.json() : Promise.reject()))
  .then((stats) => {
    uv.textContent = stats.totalUv.toLocaleString('zh-CN');
    pv.textContent = stats.totalPv.toLocaleString('zh-CN');
  });
~~~

运行天数不依赖远程接口，可以直接由起始日期计算：

~~~js
const startedAt = new Date('2026-07-30T00:00:00+08:00');
const days = Math.max(1, Math.floor((Date.now() - startedAt.getTime()) / 86400000) + 1);
~~~

这样即使统计接口暂时失败，运行天数仍然可以正常显示。

## 排错记录

这次接入过程中，几个错误的表现很有区分度：

| 页面表现 | 实际原因 |
|----------|----------|
| `/api/site-stats` 显示博客 404 页面 | API 请求被静态 Assets 接管，Worker 没有运行 |
| 返回 `51la-http-401` | 请求已经进入 Worker，但 51.LA 鉴权失败 |
| Apifox 请求成功、Worker 请求失败 | 51.LA 参数有效，需要检查 Worker 的运行时环境 |
| Worker 配置看似有密钥，运行时仍然 401 | 密钥放在构建环境，而不是运行时环境 |

排查这类问题时，最好按数据链路逐层确认：

1. 先直接调用第三方 API，确认账号、参数和校验方式有效。
2. 再访问 Worker 接口，确认请求是否进入 Worker。
3. 检查运行时绑定，而不是只看构建环境变量。
4. 最后检查前端渲染，避免把后端错误误认为 UI 问题。

## 小结

这个功能最终只有三个展示数字，但背后涉及前端统计、服务端鉴权、缓存和部署路由。完成后，浏览器只读取公开的统计结果，密钥始终留在 Cloudflare Worker 运行环境中；Workers KV 又把 51.LA 的调用频率控制为每天最多一次。

这次最有价值的收获不是某一段代码，而是排错顺序：先确认第三方接口，再确认 Worker 路由，然后检查运行时绑定，最后处理前端展示。把每一层拆开验证，比反复修改签名或重新部署更容易找到真正的问题。

## 参考资料

- [51.LA V6 OpenAPI 文档](https://v6.51.la/doc/index.html)：接口参数、校验方式与返回字段说明。
- [Cloudflare Workers KV 文档](https://developers.cloudflare.com/kv/)：KV 绑定与读写方式。
- [Cloudflare Workers Static Assets 文档](https://developers.cloudflare.com/workers/static-assets/)：Worker 与静态资源的路由配置。
