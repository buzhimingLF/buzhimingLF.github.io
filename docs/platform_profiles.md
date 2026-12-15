# 跨平台实名互链文案包

所有平台的 `Website` / `Homepage` 字段统一填写：**https://buzhimingLF.github.io/**
一处改、全网指向同一个中心节点，是"实名消歧"最有效的一步。

填写顺序建议：GitHub Pages 上线 → ORCID → Google Scholar → LinkedIn → 中文平台。
原因是 Scholar 和 ORCID 需要主页可访问才能绑定，而中文平台的文章需要引用主页链接。

---

## 1. Google Scholar

### 新建 / 认领主页

1. 打开 https://scholar.google.com/ ，登录 Google 账号，点右上角 **My profile**。
2. 三个必填字段按下表填写（**Name 必须和论文上的写法完全一致**，否则自动匹配会失败）：

| 字段 | 填写内容 |
|---|---|
| Name | `Haijun Huang` |
| Affiliation | `Central South University` |
| Email for verification | 你的公开学术邮箱（建议用学校邮箱，`.edu.cn` 域名权重更高） |

3. **Articles** 页签里按标题搜索 `An Improved Small Object Detection Method for Shuttlecock Activity Analysis`，
   勾选后点 **Add**。搜不到就点 **Add article manually**，按下表逐字填入：

| 字段 | 内容 |
|---|---|
| Title | An Improved Small Object Detection Method for Shuttlecock Activity Analysis |
| Authors | Xin Ma, Guiren Zhou, Haijun Huang, Jianwen Chen, Xiaoxu Shi, Yuxin Hong, Meng Sun, Xiao Zhang, Bo Yang, Jianlin Zhu |
| Publication date | 2026 |
| Journal / Conference | Advances in Computer Graphics (CGI 2025), Lecture Notes in Computer Science |
| Volume / Pages | pp. 92–103 |
| Publisher | Springer |

4. **Profile** 页签 → 编辑 → **Homepage** 填 `https://buzhimingLF.github.io/`，
   并在 **Interests** 里填 5 个标签（Scholar 会据此把同名作者区分开）：

```
Multimodal Learning
AI Agents
Vision-Language Models
LLM-based Agents
Computer Vision
```

5. 邮箱验证通过后，把主页地址里的 `user=` 参数复制出来，替换 `index.html` 中被注释的
   Google Scholar 链接。

> 如果 Scholar 上已经存在由出版商自动生成的同名条目（Haijun Huang 是常见姓名），
> 认领时只勾选自己那篇，**不要**勾选北航黄海军教授的论文——这是消歧最关键的一步。

### CGI 2025 论文 BibTeX（可直接粘贴到 Scholar / ORCID / 个人主页）

```bibtex
@inproceedings{ma2026shuttlecock,
  author    = {Ma, Xin and Zhou, Guiren and Huang, Haijun and Chen, Jianwen and
               Shi, Xiaoxu and Hong, Yuxin and Sun, Meng and Zhang, Xiao and
               Yang, Bo and Zhu, Jianlin},
  title     = {An Improved Small Object Detection Method for Shuttlecock Activity Analysis},
  booktitle = {Advances in Computer Graphics (CGI 2025)},
  series    = {Lecture Notes in Computer Science},
  pages     = {92--103},
  year      = {2026},
  publisher = {Springer Nature Switzerland},
  doi       = {10.1007/978-3-032-22264-0_8}
}
```

> LNCS 卷号在 Crossref 元数据里尚未给出，因此不写 `volume`，避免编造。

---

## 2. ORCID

### 注册与填写

1. https://orcid.org/register 注册（免费），**建议用学校邮箱**。
2. **Names**：Given names `Haijun`，Family name `Huang`；
   Published name 保持 `Haijun Huang`，在 *Also known as* 里加 `黄海军`（中文检索入口）。
3. **Emails**：添加公开邮箱，可见性设为 *Everyone*（ORCID 的公开邮箱是学术身份锚点之一）。
4. **Websites**：添加 `https://buzhimingLF.github.io/`（类型选 *Personal homepage*），
   再添加 `https://github.com/buzhimingLF`。
5. **Employment**：

| 字段 | 内容 |
|---|---|
| Organization | Central South University |
| City / Country | Changsha, China |
| Role | Graduate Student (M.S. in Computer Science) |
| Start date | 2026-09 |

6. **Education**：

| 字段 | 内容 |
|---|---|
| Organization | South-Central Minzu University |
| City / Country | Wuhan, China |
| Role | B.Eng. in Network Engineering |
| Start / End | 2022-09 / 2026-06 |

7. **Works** → *Add works* → *Search & link* → 选 **Crossref**，搜 DOI
   `10.1007/978-3-032-22264-0_8`，一键导入，作者顺序会自动带出来。
8. 拿到 ORCID iD 后，回到 `index.html` 取消 ORCID 链接的注释并替换 ID。

### 英文单位写法（Scholar / ORCID / 论文署名统一用这一套）

```
Haijun Huang
M.S. Student, School of Computer Science, Central South University, Changsha 410083, China
```

中文场景统一写：`中南大学计算机学院 硕士研究生`。

---

## 3. LinkedIn（领英）

### Headline（限 220 字符）

英文：

```
M.S. Student in Computer Science @ Central South University | Multimodal AI & AI Agents | Ex-ByteDance, Momenta, JD.com
```

中文：

```
中南大学计算机学院硕士生｜多模态 AI 与 AI Agent｜曾于字节跳动、Momenta、京东实习
```

### About

英文：

```
I am an M.S. student in Computer Science at Central South University, advised by Prof. Minlie Huang (Tsinghua University), working on multimodal AI and AI agents. My focus is multimodal representation learning, vision-language models, and agents that plan, call tools and act over long horizons. I built a 4017-task browser-agent benchmark (LexBenchServer), a multi-agent platform for ADHD families, and an AI standardised-patient platform for clinical teaching, and at ByteDance I shipped a RAG assistant and AI image generation for merchant tools.

I completed my B.Eng. in Network Engineering at South-Central Minzu University, graduating ranked 1/74 in my major with a GPA of 4.10/5.0. I was recommended for graduate admission to Central South University and received the university's President's Scholarship (2025), the National Scholarship (2023-2024) and the National Inspirational Scholarship (2024-2025). As project lead of a national undergraduate innovation program, I built an edge-intelligent shuttlecock analysis platform that reached 96.2% counting accuracy; related work was published at CGI 2025 (CCF-C).

In industry I have worked on camera-only 3D occupancy prediction and LiDAR segmentation at Momenta, and as an AI application development intern at ByteDance, where I received a return offer. I have also interned at JD.com.

Homepage: https://buzhimingLF.github.io/
```

中文：

```
我是中南大学计算机学院硕士研究生（导师：清华大学黄民烈教授），研究方向为多模态人工智能与 AI Agent，关注多模态表征学习、视觉-语言大模型，以及具备规划、工具调用与长程执行能力的智能体。已搭建 4017 条任务的浏览器 Agent 基准评测平台（LexBenchServer）、面向 ADHD 儿童家庭的多智能体平台与面向临床教学的 AI 标准化病人平台，并在字节跳动落地经营平台 RAG 问答机器人与直播间 AI 生图能力。

本科就读于中南民族大学网络工程专业，学分绩点 4.10/5.0，专业排名 1/74，获推免资格保研至中南大学；曾获校长奖学金（2025）、国家奖学金（2023-2024 学年）与国家励志奖学金（2024-2025 学年）。作为国家级大创项目负责人，研发基于边缘智能的多模态智慧毽球服务平台，计数准确率达到 96.2%，相关成果发表于 CGI 2025（CCF-C 类会议）。

在工业界，我在 Momenta 从事纯视觉 3D 占用预测与激光雷达语义分割，在字节跳动负责经营平台 RAG 问答机器人与直播间 AI 生图并获转正 Offer，也曾在京东实习。

个人主页：https://buzhimingLF.github.io/
```

### Experience（每段 2–3 条，动词开头，写结果不写职责）

**ByteDance — AI Application Development Intern (Shanghai)**
- Built and iterated AI application features as an intern starting in my second undergraduate year.
- Passed the return-offer review at the end of the internship.
- 中文版：大二起参与 AI 应用开发，负责功能实现与迭代，实习结束通过转正答辩。

**Momenta — Autonomous Driving Algorithm Intern**
- Worked on autonomous-driving algorithms with a multimodal focus.
- 中文版：参与偏多模态方向的自动驾驶算法研发。

**JD.com — Algorithm Engineering Intern (Beijing)**
- Worked on algorithm deployment and AI engineering.
- 中文版：负责算法落地与 AI 工程化相关工作。

**OxSci (Hangzhou) — Research Team Member**
- Research on DeepResearch and agentic retrieval at the Hangzhou subsidiary of an Oxford University enterprise.
- 中文版：在牛津大学校企 OxSci 杭州子公司从事 DeepResearch 与智能体式检索推理相关研究。

> 时间列留空，等确认后再填。**不要**填写未公开的起止月份。

### 资料栏其余字段

| 字段 | 填写内容 |
|---|---|
| Custom URL | `linkedin.com/in/haijun-huang`（能抢到就用；被占用再换） |
| Website | `https://buzhimingLF.github.io/`（类型选 Personal Website） |
| Location | Changsha, Hunan, China |
| Open to | Internship / Full-time（按当前实际情况） |

---

## 4. 中文平台：知乎（推荐）

选择知乎的理由：百度对知乎的收录速度与权重都高于 CSDN / 掘金，且文章可以长期稳定挂外链。

### 一句话简介（个人资料"一句话介绍"，限 60 字内）

```
中南大学计算机学院硕士生，多模态 AI 与 AI Agent 方向；专业第一（1/74）保研；主页 buzhimingLF.github.io
```

### 资料页填写

| 字段 | 内容 |
|---|---|
| 姓名 | 黄海军 |
| 一句话介绍 | 见上 |
| 所在行业 | 计算机 / 人工智能 |
| 教育经历 | 中南大学 · 计算机科学与技术 · 硕士；中南民族大学 · 网络工程 · 本科 |
| 个人主页 | `https://buzhimingLF.github.io/` |

### 文章框架

标题（二选一）：

1. `从中南民族大学专业第一到中南大学：我的保研、科研与三段大厂实习复盘`
2. `专业排名 1/74 保研中南大学：一个普通本科生的四年时间表与踩坑记录`

小标题结构：

1. 先把"专业第一"这件事讲清楚
2. 保研：信息差比努力更早决定结果
3. 科研：从跑实验到 CCF-C 论文
4. 实习：大二进字节，后来 Momenta 和京东
5. 给学弟学妹的 5 条建议
6. 写在最后（放主页与 GitHub 链接）

### 正文初稿（可直接发布，按自己口吻再改）

```markdown
## 先把"专业第一"这件事讲清楚

我是中南民族大学计算机学院（人工智能学院）2022 级网络工程专业的黄海军，2026 年推免到中南大学计算机学院读硕士，方向是多模态人工智能与 AI Agent。本科四年，学分绩点 4.10/5.0，专业排名 1/74，拿到过校长奖学金、国家奖学金和国家励志奖学金，也做过国家级大创、发过一篇 CCF-C 会议论文，在字节跳动、Momenta 和京东做过算法与 AI 工程实习。

写这篇不是卖课，也不做咨询。只是当年我在网上搜"双非怎么保研""大二能不能去大厂实习"时，看到的多数回答要么太玄，要么只讲结果不讲过程。所以我把能复现的部分写下来。

先说结论：我不是天赋型选手。大一时我的编程能力在班里只能算中等，真正拉开差距的是三件事——把课程当项目做、把实习当课程学、把每段经历都写成可验证的结果。

### 一、绩点：决定你能否进牌桌

专业第一不是靠熬夜堆出来的，是靠分配。我的做法很土：

第一节课一定记下考核方式。平时分、实验分、期末分各占多少，决定了这门课该投多少时间。有的课期末占 70%，那就把精力压到期末前两周；有的课实验占 50%，那实验报告就是主战场。

大作业一律当项目做。数据库课设我没有交一个"能跑就行"的系统，而是把索引、事务、慢查询都实际测了一遍，写进报告。这件事的直接收益是：后来面试问 MySQL 索引，我能讲出自己踩过的坑，而不是背八股。

期末用"目录回忆法"。合上书，把整本书的章节标题默写出来，再往下填每一节的核心公式和结论。填不出来的地方就是漏洞，比从头看第二遍效率高得多。

结果是 GPA 4.10/5.0，排名 1/74。这个排名最大的作用不是荣誉，而是它让我在大三下学期有资格去投夏令营和预推免——保研的第一道门槛是硬指标，进不去就谈不上后面的选择。

### 二、保研：信息差比努力更早决定结果

推免这件事，我最大的感受是：很多人不是能力不够，是时间线搞错了。

大致节奏是：大三下 3 到 5 月准备材料，6 到 8 月夏令营，9 月预推免，9 月底填系统。夏令营的报名往往在大三下就开始，那时候如果你的排名还没出来、英语还没考、项目还没做，就会很被动。

材料我准备了四样：成绩单和排名证明、科研与竞赛的材料、英语成绩、个人陈述。个人陈述我改了很多版，最后的版本只讲三件事——我做过什么、我为什么想做多模态、我能在导师组里承担什么。不写"从小热爱计算机"这类句子。

选导师我的判断标准是方向和组里的产出节奏，而不是学校牌子。多模态是我真正想做的方向，所以我在几个 offer 里选了中南大学。

### 三、科研：先复现，再谈创新

我的科研入门是从一个大创项目开始的：基于边缘智能的多模态智慧毽球服务平台，我是项目负责人。这个项目最实在的产出是一个计数引擎，把毽球活动的计数准确率做到了 96.2%，拿到了软件著作权，结项评为优秀。

后来做小目标检测，成果发在 CGI 2025（CCF-C 类会议），题目是 An Improved Small Object Detection Method for Shuttlecock Activity Analysis，我是第三作者。这段经历教了我两件事：

第一，先复现再创新。baseline 跑不通的时候谈改进都是空话，我花了很久才把数据管线和评测对齐。

第二，论文写作是另一门手艺。同样的实验，写清楚"为什么这么设计""消融证明了什么"，和只贴一张涨点表格，是两篇不同的论文。

我也参与过女书文字识别的相关工作，做交互方案和纠错功能。这类偏应用的题目让我意识到：模型指标之外，用户能不能用起来同样重要。

### 四、实习：大二进字节，后来 Momenta 和京东

大二开始投实习，是我做过的最不后悔的决定。

准备方式很朴素：把简历上的每个项目都拆成"背景—我的动作—结果"三句话，能讲清楚就算过关；算法题保持每周固定量；八股只背自己项目里真正用到的部分。

第一段是字节跳动的 AI 应用开发实习。进去之后才发现，工业界和课程作业的差别不在算法难度，而在工程约束：数据怎么来、效果怎么评、上线之后怎么回滚。实习结束时我通过了转正答辩，拿到了转正 Offer。

之后在 Momenta 做自动驾驶算法实习，偏多模态方向；在京东做算法工程实习，负责算法落地与 AI 工程化。我也在牛津大学校企 OxSci 的杭州子公司参与 DeepResearch 相关的研究。

关于"实习和课程冲突"：我的处理是把实习安排在寒暑假和课少学期，考试周一律回学校。绩点是门票，实习是筹码，两者都不能丢，但优先级要按时间点动态调整。

### 五、给学弟学妹的 5 条建议

1. 绩点是门票，项目是筹码。大一大二把绩点做上去，大三才有选择权。
2. 把"能跑通的代码"变成"能讲清楚的工作"。每做完一件事，写三行：做了什么、怎么做的、结果是多少。
3. 不要用"我在准备"代替"我投了"。简历改到 80 分就可以投，反馈比闭门造车有用。
4. 记录比记忆可靠。我现在能回忆起大创的准确率、论文的页码，是因为当时就写进了文档。
5. 让别人能搜到你。一个静态主页 + 一个公开代码仓库，成本很低，但它是你所有经历的锚点。

### 写在最后

四年下来，我最想说的其实是：路径可以被设计，但节奏不能被跳过。排名、论文、实习，都是时间堆出来的，只是有人堆得更有方向。

如果你也在准备保研或者找实习，欢迎通过主页联系我。

个人主页：https://buzhimingLF.github.io/
GitHub：https://github.com/buzhimingLF
论文：https://doi.org/10.1007/978-3-032-22264-0_8
```

### 发布设置

- 话题标签选 3–5 个：`保研`、`计算机专业`、`实习`、`人工智能`、`大学生活`。
- 文末链接保留完整 `https://` 前缀，知乎正文外链对收录更友好。
- 发布后把文章链接补进 `index.html` 的 Contact（可选），形成双向互链。
- 同一篇不要再原样发到 CSDN / 掘金（重复内容会稀释权重）；如果一定要多平台，改写标题与开头段落。

---

## 5. 互链检查表

发布完成后逐项确认（全部指向 `https://buzhimingLF.github.io/`）：

- [ ] GitHub 个人资料 Website 字段
- [ ] `buzhimingLF/buzhimingLF` 仓库 README
- [ ] Google Scholar Homepage 字段
- [ ] ORCID Websites
- [ ] LinkedIn Contact info → Website
- [ ] 知乎个人主页
- [ ] 主页 `sameAs` 里已加入上述链接（改完 `index.html` 后重新提交 sitemap）
