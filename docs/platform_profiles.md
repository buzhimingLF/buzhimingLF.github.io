# 平台档案：Google Scholar（唯一需要做的平台）

按你的要求，只做 Google Scholar。ORCID、LinkedIn、知乎都不做。

主页地址统一用 **https://buzhimingLF.github.io/**。

---

## 1. 创建 / 认领 Scholar 主页

1. 打开 https://scholar.google.com/ ，登录 Google 账号，右上角 **My profile**。
2. 三个必填字段（**Name 必须和论文上完全一致**，否则自动匹配失败）：

| 字段 | 填写内容 |
|---|---|
| Name | `Haijun Huang` |
| Affiliation | `Central South University` |
| Email for verification | `264712142@csu.edu.cn` |

3. **Articles** → 按标题搜 `An Improved Small Object Detection Method for Shuttlecock Activity Analysis`
   → 勾选 → **Add**。搜不到就点 **Add article manually**，逐字填：

| 字段 | 内容 |
|---|---|
| Title | An Improved Small Object Detection Method for Shuttlecock Activity Analysis |
| Authors | Xin Ma, Guiren Zhou, Haijun Huang, Jianwen Chen, Xiaoxu Shi, Yuxin Hong, Meng Sun, Xiao Zhang, Bo Yang, Jianlin Zhu |
| Publication date | 2026 |
| Journal / Conference | Advances in Computer Graphics (CGI 2025), Lecture Notes in Computer Science |
| Volume / Pages | pp. 92–103 |
| Publisher | Springer |

4. **Profile** → 编辑：
   - **Homepage**：`https://buzhimingLF.github.io/`
   - **Interests**（5 个标签，Scholar 用它把同名作者分开）：

```
Multimodal Learning
AI Agents
Vision-Language Models
LLM-based Agents
Computer Vision
```

5. 邮箱验证通过后，把主页 URL 里 `user=` 后面的 ID 复制出来，填进 `index.html` 被注释的
   Google Scholar 链接，然后取消注释。

> **同名消歧的关键一步**：Scholar 上会有出版商自动生成的 Haijun Huang 条目（很常见的姓名）。
> 认领时**只勾选自己那篇**，绝不要勾选北京航空航天大学黄海军教授的论文。

---

## 2. ACL 在投稿怎么放

Scholar 只收已发表/已录用的条目，**不要**在主页上加在投稿。
等中稿后再 Add；现在主页和 Scholar 之间靠 Homepage 字段 + 论文条目建立关联即可。

如果审稿期间需要在主页上标注作者身份，页面里已经写了
`Haijun Huang (first author) — manuscript in preparation, targeting ACL`，不需要动 Scholar。

---

## 3. CGI 2025 BibTeX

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

> LNCS 卷号在 Crossref 元数据里未给出，故不写 `volume`，避免编造。

---

## 4. 英文单位写法（全平台统一）

```
Haijun Huang
M.S. Student, School of Computer Science, Central South University, Changsha 410083, China
```

中文场景统一写：`中南大学计算机学院 硕士研究生`。
