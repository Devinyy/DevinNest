## 变更类型

- [ ] 新需求（`feature/*` -> `master`）
- [ ] 线上热修（`hotfix/*` -> `master`）
- [ ] 文档 / 工程维护（`feature/*` 或 `hotfix/*` -> `master`）

## 变更内容摘要

<!-- 简要说明本次改动背景、核心实现或修复原因 -->

## 验证清单

- [ ] 已从最新 `master` 拉取对应 `feature/*` 或 `hotfix/*` 分支
- [ ] 已运行 `node --test tests/*.mjs` 全部通过
- [ ] 已运行 `pnpm exec astro check` 无新增错误
- [ ] 已知悉合并进 `master` 将触发生产环境自动部署，并自动删除源分支
