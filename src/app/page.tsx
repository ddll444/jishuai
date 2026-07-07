"use client";

import { useState } from "react";
import Header from "@/components/Header";
import ImageUpload from "@/components/ImageUpload";
import LoadingSpinner from "@/components/LoadingSpinner";
import AnalysisResult from "@/components/AnalysisResult";
import type { AnalysisData } from "@/lib/mock-data";

type AppState = "idle" | "analyzing" | "done" | "error";

export default function Home() {
  const [state, setState] = useState<AppState>("idle");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");

  // 用户选择照片
  const handleImageSelect = (file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    // 选择照片后自动开始分析
    startAnalysis(file);
  };

  // 真实 API 分析（阶段 2：调用 Gemini API）
  const startAnalysis = async (file: File) => {
    setState("analyzing");
    setErrorMessage("");

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "分析失败");
      }

      const data: AnalysisData = await response.json();
      setResult(data);
      setState("done");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "分析失败，请检查网络后重试"
      );
      setState("error");
    }
  };

  // 重新选择照片
  const handleRetake = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    setErrorMessage("");
    setState("idle");
  };

  // 重新分析（保留当前照片，重新调用 API）
  const handleRetry = () => {
    if (selectedFile) {
      startAnalysis(selectedFile);
    }
  };

  return (
    <div className="mx-auto min-h-screen max-w-screen-sm">
      <Header />

      {/* idle: 上传区 */}
      {state === "idle" && (
        <ImageUpload
          onImageSelect={handleImageSelect}
          selectedImage={previewUrl}
          onRetake={handleRetake}
        />
      )}

      {/* analyzing: 加载中 */}
      {state === "analyzing" && (
        <>
          {/* 上传的照片缩略图 */}
          {previewUrl && (
            <div className="px-5 mb-8">
              <div className="mx-auto max-w-[200px] overflow-hidden rounded-xl border border-gray-200">
                <img
                  src={previewUrl}
                  alt="分析中"
                  className="w-full object-cover opacity-60"
                />
              </div>
            </div>
          )}
          <LoadingSpinner />
        </>
      )}

      {/* done: 展示结果 */}
      {state === "done" && result && previewUrl && (
        <AnalysisResult
          data={result}
          imageUrl={previewUrl}
          onRetry={handleRetry}
        />
      )}

      {/* error: 错误状态 */}
      {state === "error" && (
        <div className="px-5 text-center py-20">
          <p className="text-gray-400 text-[15px]">{errorMessage}</p>
          <button
            onClick={handleRetry}
            className="mt-4 inline-flex items-center gap-1 rounded-xl bg-gray-950 px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            ⟳ 重试
          </button>
        </div>
      )}
    </div>
  );
}
