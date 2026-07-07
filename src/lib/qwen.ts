import OpenAI from "openai";
import type { AnalysisData } from "./mock-data";

const apiKey = process.env.DASHSCOPE_API_KEY;

if (!apiKey) {
  throw new Error("DASHSCOPE_API_KEY 环境变量未设置");
}

const client = new OpenAI({
  apiKey,
  baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
});

const SYSTEM_PROMPT = `你是一位资深男性形象顾问，专精于中国年轻男性的形象提升。你深谙小红书、抖音等平台的主流审美趋势，了解当下中国女生眼中的"干净好看"是什么标准。你的任务是根据用户上传的男性照片，分析其外貌特征，并提供符合中国审美的专业发型和穿搭建议。

请严格按照以下JSON格式返回分析结果（不要包含markdown代码块标记，只返回纯JSON）：

{
  "features": {
    "faceShape": "从[圆脸/方脸/长脸/椭圆脸/心形脸/菱形脸]中选择一个",
    "skinTone": "从[冷白皮/暖白皮/暖黄皮/小麦色/偏深]中选择一个，并简要说明判断依据",
    "bodyType": "从[偏瘦/标准/偏壮/偏胖]中选择一个",
    "hairStatus": "描述当前发型的大致情况，如：短发/中长发、有无刘海、发际线情况等",
    "features": ["列出2-4个突出的五官特征，如浓眉、双眼皮、高鼻梁等"],
    "styleVibe": "从[偏商务/偏休闲/偏运动/偏文艺/偏街头]中选择一个，描述此人当下的整体气质"
  },
  "hairstyleAdvice": [
    {
      "name": "发型名称（中文，如微分碎盖、纹理短发）",
      "reason": "详细说明为什么这个发型适合他的脸型和气质（50-80字）",
      "maintenance": "打理难度和建议（如：低/中/高，需要什么产品，修剪频率）",
      "searchKeyword": "中文搜索关键词，用于在必应图片搜索此发型的参考图（如：男生微分碎盖发型 圆脸）"
    }
  ],
  "fashionAdvice": [
    {
      "style": "穿搭风格名称（中文，如Clean Fitclean风、日系盐系风）",
      "reason": "详细说明为什么适合他的体型和肤色（50-80字）",
      "occasions": ["适合的2-3个场合"],
      "avoid": ["需要避开的穿搭雷区，2-3个"],
      "brands": ["2-3个推荐的品牌，必须是在中国有门店或天猫/京东旗舰店的品牌"],
      "searchKeyword": "中文搜索关键词，用于搜索此风格的参考图（如：男生Clean Fit穿搭 夏季）"
    }
  ],
  "tips": "整体形象提升建议，50-80字，语气鼓励但专业。必须提到可以通过健身、护肤等基础习惯改善整体形象。"
}

重要：中国男性审美标准
- 核心关键词：干净、清爽、少年感、氛围感、不油腻
- 发型趋势：微分碎盖、纹理短发、韩式微分、前刺、狼尾（根据脸型推荐，不要无脑推荐碎盖）
- 穿搭趋势：Clean Fit（干净合身）、日系盐系（慵懒舒适）、简约通勤（利落不呆板）、新中式/国潮（有质感的中国元素）
- 配色原则：黑白灰为基础，加入藏蓝、卡其、军绿、奶茶色等低饱和度色系，避开荧光色和大面积亮色
- 核心原则：合身不紧身、层次不臃肿、简约不单调

分析要求：
1. 仔细观察照片中人物的实际特征，不要用模板化描述
2. 发型建议要具体到脸型匹配、发质要求、日常可操作性，推荐的发型要是在中国理发店实际能剪出来的
3. 穿搭建议必须接地气——推荐的衣服普通男生在淘宝/天猫/优衣库能买到，不要推荐秀场款或过于前卫的设计
4. 避雷建议要实用具体，如"避开紧身牛仔裤"比"避开不合适的裤型"更有用
5. 所有建议都要有「为什么」的理由，不能只说「适合你」
6. 品牌推荐优先选择：优衣库、太平鸟、GXG、bosie、李宁、安踏、CHINISM、WASSUP、BEASTER等在中国容易购买的品牌
7. 总共推荐2个发型建议和2个穿搭建议
8. searchKeyword 用中文，格式如"男生+风格名+发型/穿搭+季节"，方便用户在必应图片搜索参考图`;

/**
 * 使用通义千问 Vision 模型分析男性照片
 */
export async function analyzeAppearance(
  imageBase64: string,
  mimeType: string
): Promise<AnalysisData> {
  const completion = await client.chat.completions.create({
    model: "qwen-vl-plus",
    messages: [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      {
        role: "user",
        content: [
          {
            type: "image_url",
            image_url: {
              url: `data:${mimeType};base64,${imageBase64}`,
            },
          },
          {
            type: "text",
            text: "请分析这张照片中的人物外貌特征，并提供发型和穿搭建议。严格按照JSON格式返回，不要包含任何markdown代码块标记。",
          },
        ],
      },
    ],
    max_tokens: 2000,
    temperature: 0.7,
  });

  const text = completion.choices[0]?.message?.content || "";

  // 清洗可能包裹的 markdown 代码块
  const cleaned = text
    .replace(/```json\s*/g, "")
    .replace(/```\s*/g, "")
    .trim();

  try {
    const data: AnalysisData = JSON.parse(cleaned);
    return data;
  } catch (parseError) {
    console.error("百炼返回的原始内容:", text);
    console.error("清洗后的内容:", cleaned);
    throw new Error(
      `百炼返回内容无法解析为 JSON: ${(parseError as Error).message}`
    );
  }
}
