# DevinNest 开发与发布规范

本项目采用**主干发布 + 短生命周期特性/热修分支 + PR 合并**工作流。`master` 分支对应生产环境（`https://devinnest.top`），合入 `master` 会自动触发 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 构建并发布至生产服务器。

## 1. 分支模型

| 分支类型 | 命名规范 | 来源分支 | 合入目标 | 生命周期 |
| --- | --- | --- | --- | --- |
| 主干发布分支 | `master` | — | — | 长期存在，严禁直接提交开发代码 |
| 新需求分支 | `feature/<简短英文主题>` | `master` | `master`（通过 PR） | 合并后立即删除远程与本地分支 |
| 线上热修分支 | `hotfix/<简短问题描述>` | `master` | `master`（通过 PR） | 合并后立即删除远程与本地分支 |

命名示例：
- 新需求：`feature/cocktail-filter`、`feature/blog-search`
- 热修：`hotfix/article-loading-blank`、`hotfix/404-mobile`

## 2. 新需求开发流程（`feature/*`）

1. **同步最新主干**
   ```bash
   git checkout master
   git pull --prune origin
   ```
2. **从 `master` 拉取新的 `feature` 分支**（每次新需求都必须重新开分支，不复用已合并的旧分支）
   ```bash
   git checkout -b feature/<topic>
   ```
3. **开发与本地校验**
   ```bash
   pnpm install --frozen-lockfile
   pnpm dev                  # 本地开发预览
   pnpm exec astro check     # Astro / TypeScript 类型检查
   node --test tests/*.mjs   # 回归测试
   ```
4. **提交代码并推送远程**
   ```bash
   git add <files>
   git commit -m "feat(<scope>): <描述>"
   git push -u origin feature/<topic>
   ```
5. **发起 Pull Request 合入 `master`**
   - 确认 PR 检查工作流（`PR Check`）全部通过。
   - 使用 GitHub PR 合并（默认已启用合并后自动删除源分支 `deleteBranchOnMerge`）。
6. **合并后清理本地分支**
   ```bash
   git checkout master
   git pull --prune origin
   git branch -d feature/<topic>
   ```

## 3. 线上热修流程（`hotfix/*`）

当生产环境出现紧急缺陷需要快速修复时，按以下流程执行：

1. **从最新 `master` 拉取 `hotfix` 分支**
   ```bash
   git checkout master
   git pull --prune origin
   git checkout -b hotfix/<issue>
   ```
2. **最小化修复并补充测试**
   - 控制改动范围，避免夹带无关重构或新需求。
   - 补充或更新 `tests/*.mjs` 回归测试，并运行：
     ```bash
     node --test tests/*.mjs
     pnpm exec astro check
     ```
3. **推送并发起 PR 合入 `master`**
   ```bash
   git commit -m "fix(<scope>): <热修说明>"
   git push -u origin hotfix/<issue>
   ```
   通过 PR 检查后合并到 `master`，合并时自动删除远程 `hotfix/<issue>` 分支。
4. **确认上线与本地清理**
   - 关注 GitHub Actions 中 `Deploy to production` 工作流执行结果，确认健康检查通过。
   - 清理本地热修分支：
     ```bash
     git checkout master
     git pull --prune origin
     git branch -d hotfix/<issue>
     ```

## 4. 提交信息规范

遵循 Conventional Commits 约定：

- `feat(<scope>): ...` — 新增功能
- `fix(<scope>): ...` — 缺陷修复 / 线上热修
- `docs(<scope>): ...` — 文档与规范更新
- `refactor(<scope>): ...` — 代码重构（不改变外部行为）
- `perf(<scope>): ...` — 性能优化
- `test(<scope>): ...` — 测试补充或修正
- `chore(<scope>): ...` — 构建、依赖、CI 配置维护

## 5. 发布与自动部署说明

- PR 合并进 `master` 后，GitHub Actions 会自动执行 `.github/workflows/deploy.yml`：
  1. 安装依赖（`pnpm install --frozen-lockfile`）并开启受指纹校验的构建期 API SSH 隧道。
  2. 运行回归测试（`node --test tests/*.mjs`）。
  3. 执行 `npm run build` 与 `node build/validate-static-articles.js` 校验静态文章路由。
  4. 打包产物并上传服务器，通过 `scripts/activate-release.sh` 切换 `current` 并做健康检查（失败时回滚至已固定镜像）。
- 仓库已开启 **Automatically delete head branches**，PR 合并后会自动删除远程 `feature/*` / `hotfix/*` 分支；本地请定期执行 `git pull --prune origin` 并删除已合并本地分支，保持仓库整洁。
