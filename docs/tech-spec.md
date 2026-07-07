# 集帅 — 技术规范

## 技术栈选型

| 层 | 选择 | 版本要求 | 选型理由 |
|----|------|---------|---------|
| 框架 | Next.js | 14+ (App Router) | Vercel 原生支持，API Routes 无需额外后端 |
| 语言 | TypeScript | 5.x | 类型安全，减少运行时错误 |
| 样式 | Tailwind CSS | 3.x | 快速开发，移动端响应式方便 |
| AI 分析 | 阿里百炼 qwen-vl-plus | openai SDK 兼容模式 | 国内直连、免费额度、Vision 能力满足需求 |
| 图片搜索 | Unsplash API | REST | 免费额度充足，图片质量高 |
| 部署 | Vercel | Hobby 免费计划 | 零配置部署，自动 HTTPS |

## 数据流

```
[手机浏览器]
    │
    │  POST /api/analyze (multipart/form-data, 照片文件)
    ▼
[Next.js API Route: /api/analyze]
    │
    │  1. 接收照片，转为 base64
    │  2. 调用 Claude Vision API，附带审美分析 Prompt
    │  3. 解析 Claude 返回的 JSON
    │  4. 对每条建议，调用 Unsplash API 搜索参考图
    │  5. 返回完整结果给前端
    ▼
[手机浏览器展示结果]
```

## API 路由规范

### POST /api/analyze
- Content-Type: `multipart/form-data`
- 字段：`image` (File)
- 响应：
```json
{
  "features": { "faceShape": "", "skinTone": "", ... },
  "hairstyleAdvice": [{ "name": "", "reason": "", "referenceImages": [] }],
  "fashionAdvice": [{ "style": "", "reason": "", "referenceImages": [] }],
  "tips": ""
}
```

### GET /api/images?query=xxx
- 代理 Unsplash 搜索，前端不直接调（保护 API Key）
- 返回：`{ "images": [{ "url": "", "alt": "", "photographer": "" }] }`

## 环境变量清单

| 变量名 | 说明 | 获取方式 |
|--------|------|---------|
| `ANTHROPIC_API_KEY` | Claude API 密钥 | [console.anthropic.com](https://console.anthropic.com) |
| `UNSPLASH_ACCESS_KEY` | Unsplash API 密钥 | [unsplash.com/developers](https://unsplash.com/developers) |

## Claude Vision Prompt 策略

1. 系统提示设定角色：「你是一位资深男性形象顾问，擅长根据外貌特征推荐发型和穿搭」
2. 要求返回 JSON 格式（方便前端解析）
3. 注入审美规则框架（脸型-发型映射、肤色-配色映射、体型-版型映射）
4. 每个建议必须附带搜索关键词（用于 Unsplash 搜索）

## 安全注意事项

- `.env.local` 不提交到 git
- API 路由中校验文件类型和大小（限制 < 10MB，仅图片格式）
- Unsplash API Key 放在服务端，前端通过代理调用
- 上传的图片不落盘（处理完即丢弃），不存储

## 浏览器兼容

- iOS Safari 15+
- Android Chrome 90+
- 依赖 API：`fetch`、`FileReader`、`FormData`、`<input capture>`
