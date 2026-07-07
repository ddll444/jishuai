"use client";

import type { AnalysisData } from "@/lib/mock-data";
import FeatureTags from "./FeatureTags";
import AdviceCard from "./AdviceCard";
import ReferenceImage from "./ReferenceImage";

interface Props {
  data: AnalysisData;
  imageUrl: string;
  onRetry: () => void;
}

export default function AnalysisResult({ data, imageUrl, onRetry }: Props) {
  return (
    <div className="pb-10 space-y-10">
      {/* 用户照片 */}
      <div className="px-5">
        <div className="mx-auto max-w-sm overflow-hidden rounded-xl border border-gray-200">
          <img
            src={imageUrl}
            alt="你的照片"
            className="w-full object-cover"
          />
        </div>
      </div>

      {/* 外貌特征 */}
      <FeatureTags features={data.features} />

      {/* 发型建议 */}
      <section>
        <AdviceCard
          type="hairstyle"
          items={data.hairstyleAdvice.map((h) => ({
            ...h,
            name: h.name,
          }))}
        />
        {/* 参考图 */}
        <div className="mt-3 px-5">
          <div className="grid grid-cols-2 gap-2">
            {data.hairstyleAdvice.map((h, i) => (
              <ReferenceImage
                key={i}
                keyword={h.searchKeyword}
                label={`${h.name}参考`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 穿搭建议 */}
      <section>
        <AdviceCard
          type="fashion"
          items={data.fashionAdvice.map((f) => ({
            ...f,
            name: f.style,
          }))}
        />
        {/* 参考图 */}
        <div className="mt-3 px-5">
          <div className="grid grid-cols-2 gap-2">
            {data.fashionAdvice.map((f, i) => (
              <ReferenceImage
                key={i}
                keyword={f.searchKeyword}
                label={`${f.style}参考`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 小贴士 */}
      <div className="px-5">
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
          <h3 className="text-sm font-medium text-gray-500">💡 整体建议</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-gray-500">
            {data.tips}
          </p>
        </div>
      </div>

      {/* 重新分析 */}
      <div className="px-5">
        <button
          onClick={onRetry}
          className="w-full rounded-xl border border-gray-300 bg-white py-[18px] text-[15px] font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          ⟳ 重新分析
        </button>
      </div>

      {/* Footer */}
      <p className="text-center text-xs text-gray-300">
        集帅 © 2026 · AI 建议仅供参考
      </p>
    </div>
  );
}
