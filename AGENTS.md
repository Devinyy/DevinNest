# AGENTS.md

## 项目概览

DevinNest 是基于 Astro v4 + Tailwind CSS + DaisyUI + TypeScript 构建的个人主页与博客静态站点，集成 alova 请求层、Marked / KaTeX / Mermaid / Highlight.js Markdown 渲染与静态文章构建校验，并通过 Docker + Nginx 与 GitHub Actions 自动部署到 `https://devinnest.top`。

核心目录：
- `src/pages/`：站点页面（首页 `index.astro`、博客归档 `bloglist.astro`、静态文章页 `blog/article/[id].astro`、动态回退详情页 `blog/detail.astro`、日常碎片 `fragmentlist.astro`、调酒配方 `cocktail.astro`、404 小游戏 `404.astro`）
- `src/components/`、`src/api/`、`src/data/`、`src/utils/`：组件、接口封装、静态配置/构建快照与工具函数
- `build/`：构建脚本（`prebuild.js`、`postbuild.js`、`fontmin.js`、`gen-thumbs.js`、`gen-remote-thumbs.js`、`validate-static-articles.js`）
- `scripts/activate-release.sh`：生产发布激活与回滚脚本
- `tests/*.mjs`：Node 原生测试（`node --test tests/*.mjs`）

## 开发与验证命令

- 包管理器优先使用 `pnpm`（`pnpm-lock.yaml` 为主锁文件）：
  - `pnpm install --frozen-lockfile`
  - `pnpm dev`
  - `pnpm exec astro check`
  - `node --test tests/*.mjs`
  - `npm run build`（生产构建会通过 `BLOG` API 抓取文章快照；无 `BUILD_API_BASE_URL` 时将请求 `PUBLIC_API_BASE_URL`）

## Git 与发布强制规范

遵循 [CONTRIBUTING.md](CONTRIBUTING.md)：
1. **禁止直接在 `master` 上提交代码**。推送 `master` 会直接触发 `.github/workflows/deploy.yml` 生产发布。
2. **新需求**：必须从最新 `master` 新建 `feature/<topic>` 分支，完成后通过 PR 合并到 `master`，并在合并后删除远程与本地源分支。
3. **热修**：必须从最新 `master` 新建 `hotfix/<issue>` 分支，完成后通过 PR 合并到 `master`，并在合并后删除远程与本地源分支。
4. **提交 PR 前必跑**：`node --test tests/*.mjs` 与 `pnpm exec astro check`。
