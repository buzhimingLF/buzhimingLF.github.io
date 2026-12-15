# 5 分钟上线核对清单

前提：`index.html` 里的 `YOUR_PUBLIC_EMAIL` 已替换成真实公开邮箱，
并已取消 hero 与 Contact 两处 Email 的注释。如果暂时不公开邮箱，
保持注释即可，页面不会出现空链接或占位文字。

检查命令：

```bash
grep -n "YOUR_PUBLIC_EMAIL\|mailto:" index.html
```

输出里只允许出现 mailto 的真实地址；出现 `YOUR_PUBLIC_EMAIL` 就还没改完。

---

## 0. 本地预检（30 秒）

```bash
cd ~/Desktop/jd_project/haijun-site
python3 -m http.server 8080
```

浏览器打开 http://localhost:8080 ，确认：

- 首屏能看到 `Haijun Huang 黄海军`、Central South University
- 页面滚动到底部正常，无图片裂图
- 按 `Cmd + U` 查看源码，Education / Publications 的文字都在 HTML 里（不是 JS 渲染）

---

## 1. 建仓库并开启 Pages（2 分钟）

**方式 A：网页拖拽（不需要 Git）**

1. https://github.com/new → Repository name 必须精确填 `buzhimingLF.github.io` → Public → Create。
2. 进入空仓库，点 **uploading an existing file**，把 `index.html`、`robots.txt`、`sitemap.xml`、
   `.nojekyll`、`assets/`、`docs/`、`README.md` 全部拖进去 → Commit changes。
3. **Settings → Pages** → Source 选 **Deploy from a branch** → Branch 选 `main` / `/ (root)` → Save。
4. 等 1–2 分钟，访问 https://buzhimingLF.github.io/ 。

> `.nojekyll` 是隐藏文件，macOS 访达里按 `Cmd + Shift + .` 才会显示；拖拽时别漏掉。
> 漏了也不影响渲染，只是 Pages 会多跑一遍 Jekyll。

**方式 B：命令行**

```bash
cd ~/Desktop/jd_project/haijun-site
git init -b main
git add -A
git commit -m "Personal homepage: static HTML with Person JSON-LD"
git remote add origin https://github.com/buzhimingLF/buzhimingLF.github.io.git
git push -u origin main
```

然后按方式 A 的第 3 步开启 Pages。

**验证上线成功的硬指标**

```bash
curl -s -o /dev/null -w "%{http_code}\n" https://buzhimingLF.github.io/
curl -s https://buzhimingLF.github.io/ | grep -c "South-Central Minzu University"
curl -s https://buzhimingLF.github.io/sitemap.xml | head -3
```

三个命令分别应返回 `200`、`>=1`、正常的 XML。

---

## 2. 结构化数据验证（1 分钟）

1. 打开 https://search.google.com/test/rich-results ，输入 `https://buzhimingLF.github.io/`。
2. 预期结果：**无错误**；能识别出 `Person` 实体（该工具主要报"可用的增强功能"，
   `Person` 不在富媒体结果列表里，看到"未检测到问题"即可）。
3. 再做一次语法校验：https://validator.schema.org/ ，粘贴页面 URL，
   检查 `Person` 的 `name` / `affiliation` / `alumniOf` / `sameAs` 是否都被解析出来。
4. 本地也可以自查 JSON-LD 是否合法：

```bash
python3 - <<'PY'
import json, re, io
html = io.open("index.html", encoding="utf-8").read()
block = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S).group(1)
data = json.loads(block)
print(data["@type"], data["name"], data["alternateName"])
print(data["affiliation"]["name"], "|", data["alumniOf"]["name"])
PY
```

---

## 3. Google Search Console（1 分钟）

1. https://search.google.com/search-console → **添加资源** → 选 **网址前缀**，
   填 `https://buzhimingLF.github.io/`（不要填整个域名，GitHub 无法给你根域名 DNS 权限）。
2. 验证方式选 **HTML 标记**，复制它给的 `<meta name="google-site-verification" ...>`，
   粘到 `index.html` 里 `<!-- Search Console ... -->` 那一段的注释区，取消注释，推送，再点验证。
3. 验证通过后：左侧 **索引 → 站点地图** → 提交 `sitemap.xml` → 状态应为"成功"。
4. 左侧 **网址检查** → 粘贴首页 URL → **请求编入索引**。
5. 一周后在 Google 搜 `site:buzhimingLF.github.io` 与 `"Haijun Huang" 中南大学`，确认已收录。

> 验证用的 meta 标签会永久留在页面里，这是正常做法，不影响加载速度。

---

## 4. Bing Webmaster Tools（1 分钟，对 AI 联网检索最关键）

1. https://www.bing.com/webmasters → 用 Google 账号登录 → 选 **Import from Google Search Console**
   （已经做过第 3 步的话，这里一键导入，连 sitemap 一起带过来）。
2. 没有 GSC 就手动添加站点，验证方式同样选 meta 标签，粘到
   `<!-- <meta name="msvalidate.01" ...> -->` 位置。
3. **Sitemaps** → 提交 `https://buzhimingLF.github.io/sitemap.xml`。
4. **URL Submission** → 提交首页，每天有配额，够用。

> ChatGPT 的联网检索、Copilot、Perplexity 都重度依赖 Bing 索引，这一步比 Google 更容易见效。

## 5. 百度站长（可选，5 分钟，见效慢）

1. https://ziyuan.baidu.com → 添加站点 `https://buzhimingLF.github.io/`。
2. 验证方式选 **HTML 标签**，粘到 `<!-- <meta name="baidu-site-verification" ...> -->` 位置。
3. **普通收录 → sitemap** → 提交 `https://buzhimingLF.github.io/sitemap.xml`。
4. 百度对 GitHub Pages 的抓取速度不稳定，通常需要 2–6 周；知乎文章是百度侧更快的入口，
   所以第 4 步的平台文案要尽早发。

---

## 6. 隐私与合规核对（必做）

逐项打勾，任何一项不通过就不要发布：

- [ ] 没有手机号、身份证号、家庭住址、出生日期
- [ ] 没有未公开的公司内部业务名称、数据指标、系统架构细节
- [ ] 邮箱是专门用于公开的学术/工作邮箱，不是私人常用邮箱
- [ ] 实习经历只写公司名 + 通用方向，没有写具体项目代号或未公开成果
- [ ] 论文信息与 DOI / DBLP 一致（已用 Crossref 核对：标题、页码 92–103、2026、作者顺序）
- [ ] 荣誉表述可被公开材料支撑（校长奖学金、国家奖学金、泰迪杯奖项均有学院官网/公众号报道）
- [ ] 没有放身份证照片、学生证、offer letter 截图
- [ ] 页脚声明与实际一致：如果之后加了统计脚本（百度统计、GA），必须删掉
      footer 里"no trackers, no cookies"这句话

---

## 7. 上线后的 3 件事

1. **建 Profile 仓库**：新建 `buzhimingLF/buzhimingLF`（Public），
   把 `docs/github-profile-README.md` 的内容作为 `README.md` 提交，个人主页会自动展示。
2. **改 GitHub 资料栏**（Settings → Public profile）：
   - Name：`Haijun Huang (黄海军)`
   - Bio：`M.S. student @ Central South University · Multimodal AI, VLM, small object detection · Ex-ByteDance/Momenta/JD`
   - Company：`@Central South University`
   - Location：`Changsha, China`
   - Website：`https://buzhimingLF.github.io/`
3. **发平台文案**：按 `docs/platform_profiles.md` 的顺序填 ORCID → Scholar → LinkedIn → 知乎，
   每填完一个，回到 `index.html` 的 `sameAs` 数组里补一条链接。
