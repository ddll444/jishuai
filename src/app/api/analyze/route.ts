import { NextRequest, NextResponse } from "next/server";
import { analyzeAppearance } from "@/lib/qwen";

// 限制文件大小：20MB（手机照片可能很大）
const MAX_FILE_SIZE = 20 * 1024 * 1024;

// 允许的图片类型（空字符串也放行——iOS Safari 拍照时可能返回空 type）
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", ""];

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("image") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "请上传一张照片" },
        { status: 400 }
      );
    }

    // 校验文件类型
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "仅支持 JPG、PNG、WebP 格式的照片" },
        { status: 400 }
      );
    }

    // 校验文件大小
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "照片大小不能超过 10MB" },
        { status: 400 }
      );
    }

    // 将文件转为 base64
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64 = buffer.toString("base64");

    // 调用百炼 Vision API 分析（iOS 拍照可能返回空 type，兜底为 jpeg）
    const mimeType = file.type || "image/jpeg";
    const analysis = await analyzeAppearance(base64, mimeType);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("分析失败:", error);
    const message =
      error instanceof Error ? error.message : "分析失败，请稍后重试";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
