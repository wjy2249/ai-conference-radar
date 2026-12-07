# AI Infra会议雷达

供团队共享阅读的 AI 框架相关会议目录，含 22 个会议。以 AI 系统为主，兼顾机器学习、系统、并行计算、编译器和体系结构。

- 中文简介、研究契合点、官网与 CFP 来源。
- 原始截止时区与北京时间，摘要与全文、多轮投稿分别列示。
- 关键词搜索、研究方向与截止状态筛选、排序、会议详情分享链接。
- Markdown、PDF、可打印 HTML 和 JSON 下载；适配电脑与手机。
- 最后人工核验：2026-12-07。没有自动同步日期；网页状态随当前时间计算。

## 运行与更新

需要 Node.js 22、npm；PDF 构建使用 Playwright Chromium。

```bash
npm ci
npx playwright install chromium
npm run dev
```

编辑 `src/data.json` 更新资料，核验官网后修改对应 `checkedOn`。不要把未核实日期当成确定日期，也不要把终稿、修订或 workshop 日期当成主会首次投稿日期。`scripts/seed-data.py` 是最初数据生成脚本，日常更新无需运行，避免覆盖手动修改。

```bash
npm test
npm run build
npm run preview
```

生产输出在 `dist/`，只发布此目录。PDF 每次构建从同一数据源生成，避免与网站内容不一致。日期仅给出 AoE 的条目采用当日 23:59，未明确时区则不换算。

## GitHub Pages

仓库默认分支 `main`。Settings → Pages → Source 选择 GitHub Actions。
`.github/workflows/deploy.yml` 在推送后构建、测试并发布，网址为 `https://<GitHub 用户名>.github.io/<仓库名>/`。

本地验证仓库子路径：

```bash
VITE_BASE_PATH=/ai-conference-radar/ npm run build
```

## 验证

`npm test` 覆盖 AoE／UTC 换算、摘要前置要求、多赛道状态和排序。`npm run test:browser` 对运行于本机 4173 端口的站点检查搜索、筛选、分享、下载与移动端。该脚本优先使用本机 Chrome（可设 `CHROME_PATH`），否则使用 Playwright Chromium；设置 `QA_SCREENSHOTS=1` 可生成临时截图。

设计和交互检查记录见 `QA.md`。来源核验说明见 `SOURCES.md`。
