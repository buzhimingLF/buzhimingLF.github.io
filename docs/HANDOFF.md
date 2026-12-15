# 交接文档 / HANDOFF

给接手润色和修改的 AI 或工程师。读完这一份就能开工，不需要翻历史对话。

---

## 0. 一句话背景

这是 **黄海军（Haijun Huang）** 的个人学术主页，纯静态 HTML + CSS，无构建步骤、无 JavaScript。
目的是让 Google / Bing / 百度 和联网 AI 在检索「中南大学 黄海军」「中南民族大学 黄海军」
「Haijun Huang CSU」时命中正确的人，并与北京航空航天大学同名教授区分开。

**当前阶段：内容已定稿，等待视觉润色。**

---

## 1. 三个位置

| 类型 | 位置 |
|---|---|
| 线上 | https://buzhiminglf.github.io/ |
| GitHub 仓库 | https://github.com/buzhimingLF/buzhimingLF.github.io （Public，Pages 源 = `main` / root） |
| 本地工作目录 | `/Users/huanghaijun.kevin/Desktop/jd_project/haijun-site` |

本地 git 已初始化，分支 `main`，有 6 个提交，**但没有配置 remote**（之前是靠 GitHub 网页上传发布的）。
所以要 `git push` 之前，先执行：

```bash
git remote add origin https://github.com/buzhimingLF/buzhimingLF.github.io.git
```

推送需要用户本人的 GitHub 凭据，不要自行索要或写入。

---

## 2. 文件清单

| 路径 | 大小 | 作用 |
|---|---|---|
| `index.html` | 19038 B | 唯一页面，全部内容 |
| `assets/style.css` | 12034 B | 全部样式 |
| `assets/og.png` | 43563 B | 1200×630 社交分享卡，副标题需与 hero 的 `.focus` 一致 |
| `assets/favicon.svg` | 268 B | 站点图标（朱红底 + 白色 H） |
| `robots.txt` | 75 B | `Allow: /` + sitemap 指针 |
| `sitemap.xml` | 273 B | 单 URL sitemap |
| `.nojekyll` | 59 B | 跳过 Jekyll |
| `google03f8b13e3c5e706d.html` | 53 B | **Google Search Console 验证文件，永久不可删** |
| `f4356bffcffb9b8f73ac0debfa5263a7.txt` | 33 B | **IndexNow key 文件，永久不可删** |
| `README.md` | 1703 B | 仓库说明 |
| `docs/github-profile-README.md` | 1910 B | 待粘贴到 `buzhimingLF/buzhimingLF` 仓库的 Profile README |
| `docs/platform_profiles.md` | 3147 B | Google Scholar 主页搭建步骤（唯一在做的平台） |
| `docs/launch-checklist.md` | 6665 B | 上线与搜索引擎提交核对清单 |

---

## 3. 绝对不要做的事

### 3.1 事实不可编造

页面上的每一句经历都来自本人简历与公开报道。以下数字是**已核实**的，可以搬位置、改措辞，但不能改数值：

| 事实 | 值 |
|---|---|
| 本科排名 / 绩点 | 1/74，GPA 4.10/5.0 |
| 论文 | CGI 2025，LNCS pp. 92–103，DOI `10.1007/978-3-032-22264-0_8`，CCF-C，第三作者 |
| ACL 稿件 | `Haijun Huang (first author) · ACL` |
| 大创 | 国家级，优秀结项，计数准确率 96.2%，软著《基于边缘智能的多模态智慧毽球服务平台》 |
| 女书 | 负责交互与纠错开发，识别准确率 92%，论文被 CG 会议录用（非论文署名作者，**但页面上不要写这句说明**） |
| LexBenchServer | 4017 条任务，3 档难度，98.7% 标注准确率，并发 10×，排队 32 min → 1.8 min，冷启动 58 s |
| 荣誉 | 校长奖学金（全校 9 人）、国家奖学金、国家励志奖学金、优秀毕业生、泰迪杯国家级一等奖等，本科累计 31 项其中国家级 5 项 |

不确定的信息，**留空或去问本人**，不要写 approximate / likely 这类模糊化处理。

### 3.2 隐私红线

- **不出现手机号** `19941417697`（线上实测 0 次，必须保持）
- 不出现身份证号、住址、出生日期、学号
- 不出现公司未公开的业务指标：Momenta 的 mIoU / 延迟 / 显存数字，字节的 92.3% / 95.7% / 触达率 / −32%
  这些**已按本人要求从页面移除**，润色时不要顺手补回去
- 邮箱只用公开学术邮箱 `264712142@csu.edu.cn`

### 3.3 两个验证文件不可删

`google03f8b13e3c5e706d.html` 和 `f4356bffcffb9b8f73ac0debfa5263a7.txt` 删掉会分别导致
Search Console 失效和 IndexNow 失效。它们放在根目录是刻意为之。

### 3.4 不要加的东西

- 任何 JS（当前全站只有 1 个 `<script>`，是 JSON-LD，不是可执行代码）
- 外部字体、CDN、统计脚本（Google Analytics、百度统计、Umami 都不行）
- 圆角卡片、投影、渐变按钮、emoji、装饰性插图
- 轮播、tab、滚动劫持、视差
- 个人自述式元话语，例如「以上信息来自本人提供」「本页与某某不是同一人」——**已删除，不要加回**
- ORCID / LinkedIn / 知乎入口（本人明确只做 Google Scholar）

---

## 4. 结构

单页，8 个 section，顺序与 `id` 固定（右侧索引与内部锚点都依赖它）：

| 编号 | id | 标题 |
|---|---|---|
| 01 | `about` | About |
| 02 | `research` | Research（三条具体研究问题） |
| 03 | `education` | Education |
| 04 | `experience` | Experience |
| 05 | `work` | Selected work（5 张卡片，1px 缝隙网格） |
| 06 | `publications` | Publications |
| 07 | `honors` | Honors |
| 08 | `elsewhere` | Elsewhere（链接列表，无说明段落） |

页面骨架：

```html
<div class="progress">          阅读进度条（纯 CSS，animation-timeline）
<div class="shell">             内容容器，max-width 48rem
  <header class="hero">         姓名 / 身份 / 两段简介 / 链接
  <nav class="index">           右侧竖向索引，仅 >=1184px 显示
  <main id="main">
    <section id="..."><h2><span class="num">01</span>About</h2><div class="body">...</div></section>
  <footer>                      署名 + 一行 colophon
```

导语段落用 `.lede`，中文段落再加 `.zh`；行式条目用 `<ol class="rows">`，每条
`<p class="when">` + `<div class="what">`；论文用 `<ol class="pubs">`；
卡片用 `<div class="body cards">` + `<article class="card">`。

---

## 5. 设计系统（改样式前先读）

```css
--paper: #fcfbf9;      /* 米白底，不是纯白 */
--ink: #17181c;        /* 正文 */
--ink-soft: #3d4148;   /* 段落 */
--muted: #6d7480;      /* 副标题 */
--faint: #9aa0aa;      /* 日期、元信息 */
--rule: #e7e3db;       /* 区块分隔线 */
--rule-soft: #f1eee8;  /* 条目之间的细线 */
--accent: #8c2f21;     /* 朱红，只用于 hover 与选中，不做大面积色块 */

--serif: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
--cjk-serif: "Songti SC", "Source Han Serif SC", "Noto Serif CJK SC", "SimSun", serif;
--sans: -apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", Helvetica, Arial, sans-serif;
--mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;

--measure: 38rem;      /* 正文行宽，约 62 字符 */
--pad: clamp(1.25rem, 4vw, 2.5rem);
```

排版规则：

| 层级 | 字体 | 用法 |
|---|---|---|
| 姓名 h1 | serif | `clamp(2.5rem, 6.2vw, 3.9rem)`，字重 400，负字距 |
| 中文名 | cjk-serif | 0.40em，字距 .08em，颜色 `--muted`，另起一行 |
| 章节 h2 | sans | .71rem，600，全大写，字距 .15em |
| 章节编号 | mono | .67rem，`--faint` |
| 正文 | sans | .93–1rem，行高 1.7–1.78 |
| 日期 | mono | .72rem，`nowrap`（防折行） |

**核心版式约束：单一左轴。** Hero、所有 section、footer 共用同一条左边线，正文最大 38rem。
之前用「左侧 rail + 右移正文」的双栏，会在 Hero 右侧留下 L 形空白，已被否决。
新增内容必须落在这条左轴上，不要引入第二个对齐基线。

动效（全部 CSS，无 JS）：

- `.hero-copy > *` 逐行入场，40 ms 递增，`cubic-bezier(.2,.7,.2,1)`
- `section > *` 用 `animation-timeline: view()` 滚动渐显，包在 `@supports` 里
- `.progress` 用 `animation-timeline: scroll(root block)`
- 链接：细下划线 `text-underline-offset .2em`，hover 变朱红
- `.card:hover` 上浮 2px，`.index a:hover` 左移 2px
- 全站有 `prefers-reduced-motion: reduce` 兜底

---
## 6. 常见修改怎么做

### 6.1 改 hero 的一句话简介

```html
<p class="lede">I build multimodal models and AI agents ...</p>
<p class="lede zh" lang="zh-CN">我是中南大学计算机学院硕士研究生 ...</p>
```

改完记得同步三处，否则 SEO 会自相矛盾：
`<title>`、`<meta name="description">`、`og:description` / `twitter:description`。
当前 title 54 字符、description 146 字符，**description 控制在 150 字符内**。

### 6.2 加一次实习 / 一段经历

在 `#experience` 的 `<ol class="rows">` 里插入，保持时间倒序：

```html
<li>
  <p class="when">2026.09 &ndash; 2027.03</p>
  <div class="what">
    <h3>Company <span class="zh-inline" lang="zh-CN">公司中文名</span></h3>
    <p class="sub">Role &middot; team</p>
    <p>一句话说明做了什么、结果是什么。不要写公司内部指标。</p>
  </div>
</li>
```

### 6.3 加一篇论文

在 `#publications` 的 `<ol class="pubs">` 里插入：

```html
<li>
  <p class="tag">2026</p>
  <div>
    <h3>Paper title</h3>
    <p class="authors">Author list, with <strong>Haijun Huang</strong> bolded</p>
    <p><em>Venue</em>, pages. CCF-x.</p>
    <p class="note">一句话结果。</p>
    <p class="links"><a href="https://doi.org/...">DOI</a></p>
  </div>
</li>
```

### 6.4 加一个项目卡片

在 `#work` 的 `<div class="body cards">` 里追加 `<article class="card">`，结构照抄现有卡片：
`.tag`（时间）→ `h3`（英文名 + `<span class="zh-inline">` 中文名）→ `p.sub`（一句话定位）→
正文 → `p.stack`（技术栈）。

### 6.5 开通 Google Scholar 后

`index.html` 第 109 行有被注释的入口：

```html
<!-- <a href="https://scholar.google.com/citations?user=SCHOLAR_ID">Scholar</a> -->
```

把 `SCHOLAR_ID` 换成真实 id，去掉注释。同时在 JSON-LD 的 `sameAs` 数组里补一条 Scholar 链接。

### 6.6 加证件照（待做）

目前 Hero 是纯文字。加照片时：

1. 转成 3:4，宽 640px 左右，压到 80 KB 以内，存为 `assets/portrait.jpg`
2. Hero 改成 `grid-template-columns: minmax(0,1fr) clamp(11rem,22vw,15rem)`
3. `img` 加 `alt="Haijun Huang"`、`width` / `height`、`decoding="async"`，
   `object-fit: cover; object-position: 50% 22%`
4. 移动端（<=46rem）降为 6.5rem 宽的一栏，或直接隐藏
5. JSON-LD 里加 `"image": "https://buzhimingLF.github.io/assets/portrait.jpg"`

---

## 7. 本地预览与自检

```bash
cd /Users/huanghaijun.kevin/Desktop/jd_project/haijun-site
python3 -m http.server 8080
# 打开 http://localhost:8080
```

提交前跑这四条：

```bash
# 1. HTML 规范校验，期望 messages: 0
curl -s -H "Content-Type: text/html; charset=utf-8" \
  --data-binary @index.html "https://validator.w3.org/nu/?out=json" \
  | python3 -c "import sys,json;print('W3C:',len(json.load(sys.stdin)['messages']))"

# 2. JSON-LD 可解析
python3 -c "
import json,re,io
s=io.open('index.html',encoding='utf-8').read()
print(json.loads(re.search(r'application/ld\+json\">(.*?)</script>',s,re.S).group(1))['name'])
"

# 3. 隐私回归：三个数字都必须输出 0
grep -c "19941417697" index.html      # 手机号
grep -c "6.6%" index.html             # Momenta 指标
grep -c "92.3%" index.html            # 字节指标

# 4. 中文检索锚点仍在（每个都应 >=1）
for k in 中南大学 中南民族大学 多模态 推免 保研 校长奖学金 国家奖学金; do
  printf "%-12s %s\n" "$k" "$(grep -c "$k" index.html)"
done
```

移动端检查（真机，或 DevTools 的 390x844）：

```js
// 期望 scroll === client，wide 为空数组
JSON.stringify({
  client: document.documentElement.clientWidth,
  scroll: document.documentElement.scrollWidth,
  wide: [...document.querySelectorAll('body *')]
    .filter(el => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
    .map(el => el.tagName + '.' + el.className)
})
```

---

## 8. 发布

### 方式 A：git（推荐，需要本人凭据）

```bash
git add -A
git commit -m "Polish: <一句话>"
git remote add origin https://github.com/buzhimingLF/buzhimingLF.github.io.git   # 只需一次
git push -u origin main
```

Pages 会在 1–2 分钟内自动重建。

### 方式 B：GitHub 网页上传（无凭据时）

打开 `https://github.com/buzhimingLF/buzhimingLF.github.io/upload/main`，把改过的文件拖进去，Commit。

- 根目录文件与 `assets/` 要分别上传到对应目录
- **不要用网页编辑器直接改 `index.html`**，GitHub 的 CodeMirror 对大文件会静默截断
  （实测 27 KB 的文件只写进去 2.8 KB），务必上传文件而非粘贴

### 发布后验收

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://buzhiminglf.github.io/
curl -s https://buzhiminglf.github.io/ | grep -c "South-Central Minzu University"

# Pages 有缓存延迟（实测 10–30 秒，偶发 1–2 分钟），用 cmp 逐字节比对
curl -s https://raw.githubusercontent.com/buzhimingLF/buzhimingLF.github.io/main/index.html -o /tmp/remote.html
cmp index.html /tmp/remote.html && echo IDENTICAL
```

> 经验：刚 push 完第一次请求可能 404 或返回旧版本，这是 Pages 更新时序，不是配置错误。
> 等 15–30 秒再验，不要急着改配置。

---

## 9. SEO 不变量（改动时不能破坏）

| 项 | 当前值 / 要求 |
|---|---|
| `<title>` | `Haijun Huang (黄海军) — CS M.S., Central South University`（54 字符，<=60） |
| `description` | 146 字符，必须含 `4.10/5.0` 与 `1/74` |
| `keywords` | 保留中英文实体：黄海军、中南大学、中南民族大学、Haijun Huang CSU、multimodal AI、AI agents、黄民烈 |
| `canonical` | `https://buzhimingLF.github.io/` |
| JSON-LD | `@type: Person`，必须有 `name` / `alternateName`（含黄海军）/ `affiliation` / `alumniOf` / `knowsAbout` / `sameAs` / `email` |
| `disambiguatingDescription` | 与北航同名教授的区分**只在这里**，页面上不显示 |
| `og:image` | `https://buzhimingLF.github.io/assets/og.png`，1200x630 |
| `robots.txt` | 必须有 `Sitemap:` 行 |
| 语言标注 | 中文段落带 `lang="zh-CN"` |
| 纯 HTML 正文 | 所有经历都在 HTML 里，不能改成 JS 渲染，也不能只放 PDF |

`sameAs` 目前 4 条：GitHub、DBLP、学院官网报道、公众号推文。
新增平台账号时再往里加。

---

## 10. 待办（按优先级）

| # | 事项 | 说明 |
|---|---|---|
| 1 | **证件照** | 文件缺失，Hero 现在是纯文字。拿到照片后按 6.6 节接入 |
| 2 | **Google Scholar** | 主页还没建，入口在第 109 行被注释；步骤见 `docs/platform_profiles.md` |
| 3 | **GSC sitemap 重提交** | 首次提交返回 `Couldn't fetch`（Pages 尚未同步完），需在 Search Console 的 Sitemaps 页再提交一次 `sitemap.xml` |
| 4 | **Bing Webmaster** | 从 GSC 导入即可，导入后 Bing / Copilot 侧才会进索引 |

已完成、无需重做：GitHub Pages 上线、IndexNow 提交（HTTP 202）、
URL Inspection 的 `Indexing requested`、Google 站点验证文件就位。

---

## 11. 润色时的审美约束

目标是「编辑设计」，参照 jonbarron.info 与 karpathy.ai 的克制感，不是模板站，也不是作品集。判断标准：

- 去掉任何一处装饰，页面信息是否仍然成立？成立就说明那处装饰可以删
- 任意两个区块并排看，是否共用同一条左边线、同一种分隔逻辑？不共用说明版式失控
- 一段文字缩到 38rem 以内是否更易读？如果变差，说明行宽被破坏了
- 新增的动效，关掉之后信息是否无损？无损才允许保留

具体禁止：渐变背景、卡片投影、圆角超过 2px、彩色 Tag 药丸、图标字体、
「Learn more」类废话按钮、把经历写成 bullet 堆砌的营销腔。

允许的克制强调只有三种：**衬线体**（人名与论文标题）、**等宽体**（日期与元信息）、
**朱红**（hover 与选中）。

---

## 12. 给接手者的最短路径

1. 读本文件第 3 节（红线）与第 5 节（设计系统）
2. `cd /Users/huanghaijun.kevin/Desktop/jd_project/haijun-site && python3 -m http.server 8080`
3. 在 390 / 768 / 1024 / 1440 四个宽度各看一遍首页
4. 只改 `index.html` 与 `assets/style.css`，不要动 `robots.txt` / `sitemap.xml` / 两个验证文件
5. 跑第 7 节的四条自检，全绿
6. 按第 8 节发布，用 `cmp` 确认线上与本地逐字节一致
