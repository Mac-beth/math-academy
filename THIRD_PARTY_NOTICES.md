# 第三方组件与许可

本网站的运行时只依赖以下两个本地 JavaScript 库；它们的文件已经放在 `assets/vendor/` 中，页面不会从 CDN 或任何远程地址加载资源。

| 组件 | 版本 | 用途 | 许可 | 本地位置 |
| --- | --- | --- | --- | --- |
| [KaTeX](https://katex.org/) | 0.19.4 | 把 LaTeX 数学公式渲染为 HTML 与 MathML | MIT | `assets/vendor/katex/` |
| [Marked](https://marked.js.org/) | 18.4.4 | 把课程正文从 Markdown 转为 HTML | MIT | `assets/vendor/marked/` |

许可全文：

- `assets/vendor/licenses/KaTeX-LICENSE.txt`
- `assets/vendor/licenses/Marked-LICENSE.md`

KaTeX 发行包中附带的字体文件（位于 `assets/vendor/katex/fonts/`）随 KaTeX 一同分发，其各自的版权与许可以 KaTeX 上游发行包为准。

网站中的课程正文、学习指南、界面文案与设计均为本项目原创内容，不来自上述第三方库。
