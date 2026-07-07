# 集帅 — 开发执行计划

## 当前阶段：阶段 3 — 参考图搜索 + 打磨 🖼️

## 进度总览

| 阶段 | 状态 | 开始日期 | 完成日期 |
|------|------|---------|---------|
| 0. 项目基础设施 | ✅ 已完成 | 2026-07-07 | 2026-07-07 |
| 1. UI 骨架搭建 | ✅ 已完成 | 2026-07-07 | 2026-07-07 |
| 2. AI 分析集成 | ✅ 已完成 | 2026-07-07 | 2026-07-07 |
| 3. 参考图搜索 + 打磨 | ⚪ 未开始 | - | - |
| 4. 部署上线 | ⚪ 未开始 | - | - |

---

## 阶段 0：项目基础设施 ✅

<details>
<summary>全部完成</summary>

- [x] 创建文件夹结构（`docs/`、`dev-logs/`）
- [x] 编写 `docs/requirements.md` — 产品需求文档
- [x] 编写 `docs/tech-spec.md` — 技术规范
- [x] 编写 `docs/design-spec.md` — UI 设计规范
- [x] 编写 `docs/execution-plan.md` — 本文件
- [x] 编写 `CLAUDE.md` — Claude Code 工作指引
- [x] 编写 `.gitignore`
- [x] 编写 `dev-logs/2026-07-07.md` — 今日开发日志
- [x] 用 `create-next-app` 初始化 Next.js 项目
- [x] 安装 Tailwind CSS

</details>
- [ ] 验证项目能跑起来

---

## 阶段 1：UI 骨架搭建 ✅

<details>
<summary>全部完成</summary>

- [x] 配置 Tailwind 黑白主题色
- [x] 编写 `src/app/layout.tsx`
- [x] 编写 `src/app/page.tsx`
- [x] 编写 `Header.tsx`
- [x] 编写 `ImageUpload.tsx`（UI 层）
- [x] 编写 `LoadingSpinner.tsx`
- [x] 用模拟数据编写 `AnalysisResult.tsx`
- [x] 编写 `FeatureTags.tsx`
- [x] 编写 `AdviceCard.tsx`
- [x] 编写 `ReferenceImage.tsx`
- [x] 编写 `mock-data.ts`

</details>

---

## 阶段 2：AI 分析集成

### 任务清单

- [ ] 编写 `src/lib/claude.ts`
- [ ] 编写 `src/app/api/analyze/route.ts`
- [ ] 完善 `ImageUpload.tsx`（上传逻辑）
- [ ] 串联完整流程
- [ ] 真照片测试 2-3 次

---

## 阶段 3：参考图搜索 + 打磨

### 任务清单

- [ ] 编写 `src/lib/unsplash.ts`
- [ ] 编写 `src/app/api/images/route.ts`
- [ ] 编写 `ReferenceImage.tsx`
- [ ] 完善「重新分析」按钮
- [ ] 三种状态处理（加载/成功/失败）
- [ ] UI 细节打磨

---

## 阶段 4：部署上线

### 任务清单

- [ ] 创建 GitHub 仓库
- [ ] Vercel 关联部署
- [ ] 配置环境变量
- [ ] 手机真机测试
- [ ] （可选）自定义域名

---

## 工作约定

- 每个阶段完成后在 dev-logs 中记录
- 任务的完成状态在本文件中更新
- 遇到阻塞及时沟通，不憋着
