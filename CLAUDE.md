# 集帅 — Claude Code 工作指引

## 项目简介

**集帅**是一款面向男性的 AI 审美提升网页工具。用户上传照片后，AI 分析外貌特征，提供发型和穿搭建议并展示网络参考图。

- 技术栈：Next.js 14+ (App Router) + TypeScript + Tailwind CSS
- AI 服务：Claude Vision API + Unsplash API
- 部署：Vercel
- 当前阶段：阶段 0 — 项目基础设施搭建

## 关键文件路径

### 项目文档（docs/）
| 文件 | 路径 | 说明 |
|------|------|------|
| 产品需求 | [docs/requirements.md](docs/requirements.md) | 做什么、不做什么、功能边界 |
| 技术规范 | [docs/tech-spec.md](docs/tech-spec.md) | 技术选型、数据流、API 设计、安全规则 |
| 设计规范 | [docs/design-spec.md](docs/design-spec.md) | 配色、字体、间距、组件规格、布局 |
| 执行计划 | [docs/execution-plan.md](docs/execution-plan.md) | 分阶段任务清单、当前进度 |

### 开发日志（dev-logs/）
| 说明 |
|------|
| 每天一个文件：`dev-logs/YYYY-MM-DD.md` |
| 包含 `## 已完成` 和 `## 待办` 两部分 |

### 代码（src/）
| 目录 | 说明 |
|------|------|
| `src/app/` | Next.js App Router 页面和 API |
| `src/components/` | React 组件 |
| `src/lib/` | 工具函数（Claude API、Unsplash 封装） |

### 配置文件
| 文件 | 说明 |
|------|------|
| `.env.local` | API Key（不提交 git） |
| `tailwind.config.ts` | Tailwind 主题配置 |
| `.gitignore` | Git 忽略规则 |

## 每次会话的工作流程

1. **开始工作前**：
   - 检查 [docs/execution-plan.md](docs/execution-plan.md) 了解当前进度
   - 检查今天是否有 `dev-logs/YYYY-MM-DD.md`，没有则创建
   - 读取 [docs/design-spec.md](docs/design-spec.md) 确保 UI 一致

2. **开发过程中**：
   - 严格遵循 [docs/tech-spec.md](docs/tech-spec.md) 中的技术规范
   - 每次只做 3-5 个小任务，做完验证再做下一批
   - 修改已有文件前先 Read
   - API Key 永远不写入代码或提交 git

3. **结束工作时**：
   - 更新 `dev-logs/YYYY-MM-DD.md`，记录已完成和待办
   - 更新 [docs/execution-plan.md](docs/execution-plan.md) 中的任务完成状态

## 开发原则

1. **渐进式推进**：一个阶段完成并验证后才开始下一阶段
2. **安全第一**：`.env.local` 不提交、文件类型校验、图片不落盘
3. **移动端优先**：所有 UI 以 375px 宽度为基准测试
4. **黑白极简**：不引入任何彩色，严格遵循设计规范
5. **及时沟通**：遇到阻塞立刻停下来问，不猜不硬撑
6. **验证驱动**：每个阶段有明确验证标准，达标才进入下一阶段

## 常用命令

```bash
# 开发
npm run dev          # 启动开发服务器（http://localhost:3000）

# 构建
npm run build        # 生产构建
npm start            # 启动生产服务器

# 代码检查
npm run lint         # ESLint
```

## 当前状态

- **阶段 0** 进行中 — 项目基础设施搭建
- 下一步：初始化 Next.js 项目 + 安装 Tailwind CSS
