// 阶段 1 模拟数据 — 用于验证 UI 布局
// 阶段 2 接入 Claude API 后会被真实数据替换

export interface AnalysisFeatures {
  faceShape: string;
  skinTone: string;
  bodyType: string;
  hairStatus: string;
  features: string[];
  styleVibe: string;
}

export interface HairstyleAdvice {
  name: string;
  reason: string;
  maintenance: string;
  searchKeyword: string;
}

export interface FashionAdvice {
  style: string;
  reason: string;
  occasions: string[];
  avoid: string[];
  brands: string[];
  searchKeyword: string;
}

export interface AnalysisData {
  features: AnalysisFeatures;
  hairstyleAdvice: HairstyleAdvice[];
  fashionAdvice: FashionAdvice[];
  tips: string;
}

export const mockAnalysis: AnalysisData = {
  features: {
    faceShape: "椭圆脸",
    skinTone: "暖白皮",
    bodyType: "标准偏瘦",
    hairStatus: "当前短发",
    features: ["浓眉", "双眼皮", "鼻梁适中"],
    styleVibe: "偏休闲运动",
  },
  hairstyleAdvice: [
    {
      name: "纹理短发",
      reason:
        "你的椭圆脸型几乎适合所有发型，纹理短发能增加头顶的蓬松感和层次感，让整体造型更精神、更时尚。两侧渐变剪短，顶部留3-5cm做纹理烫，日常用发蜡随手一抓就能出门。",
      maintenance: "低至中等打理，需要发蜡或哑光发泥，每3-4周修剪一次",
      searchKeyword: "textured crop hairstyle men asian",
    },
    {
      name: "韩式微卷中分",
      reason:
        "你的五官偏柔和，暖白皮搭配韩式微卷中分会有很好的少年感。刘海自然分开露出部分额头，不会显脸大，反而修饰额头比例，整体气质从运动感转向温柔干净。",
      maintenance: "中等打理，需要吹风机+卷发棒定型，每月修剪一次",
      searchKeyword: "korean middle part hairstyle men soft waves",
    },
  ],
  fashionAdvice: [
    {
      style: "极简通勤风",
      reason:
        "你体型偏瘦，暖白皮适合穿深色系和大地色系来增加稳重感。极简通勤风的核心是「合身不紧身」——直筒裤、纯色T恤/衬衫、简约外套，避开大面积印花和Logo。叠穿可以增加视觉体量，让偏瘦的身材看起来更有型。",
      occasions: ["上班通勤", "日常出行", "朋友聚会"],
      avoid: ["过于宽松的Oversize", "大面积的亮色/荧光色", "紧身牛仔裤"],
      brands: ["优衣库 U系列", "COS", "Muji 无印良品", "Massimo Dutti"],
      searchKeyword: "minimalist men outfit smart casual asian",
    },
    {
      style: "日系City Boy风",
      reason:
        "City Boy风格以宽松舒适为主调，但对偏瘦身材可以通过叠穿（衬衫外加工装马甲/卫衣）来营造层次感，视觉上不显单薄。配色以黑白灰、藏蓝、卡其为基底，你的暖白皮完全能驾驭。",
      occasions: ["周末休闲", "约会", "逛街拍照"],
      avoid: ["过于紧身的裤型", "过于花哨的图案", "荧光色单品"],
      brands: ["BEAMS", "Uniqlo U", "Nautica JP", "Niko and..."],
      searchKeyword: "city boy style men japanese fashion casual",
    },
  ],
  tips:
    "你的基础条件很好——椭圆脸型不挑发型，暖白皮穿深色和大地色都很出彩。核心建议是：发型上尝试增加顶部高度和纹理感，穿搭上用合身剪裁+叠穿来增加视觉体量，配色以黑白灰、藏蓝、卡其为主，你会发现自己完全可以驾驭更多风格。",
};
