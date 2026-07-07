import type { AnalysisFeatures } from "@/lib/mock-data";

const LABEL_MAP: Record<string, string> = {
  faceShape: "脸型",
  skinTone: "肤色",
  bodyType: "体型",
  hairStatus: "发型",
  styleVibe: "气质",
};

export default function FeatureTags({ features }: { features: AnalysisFeatures }) {
  // 将特征转为标签数组
  const mainTags: string[] = [
    features.faceShape,
    features.skinTone,
    features.bodyType,
    features.hairStatus,
    features.styleVibe,
  ];

  const detailTags: string[] = features.features || [];

  return (
    <div className="px-5">
      <h2 className="text-sm font-medium text-gray-400 mb-3">外貌特征</h2>
      <div className="flex flex-wrap gap-2">
        {mainTags.map((tag) => (
          <span
            key={tag}
            className="inline-flex rounded-full bg-gray-100 px-3 py-1.5 text-[13px] text-gray-700"
          >
            {tag}
          </span>
        ))}
        {detailTags.map((tag) => (
          <span
            key={tag}
            className="inline-flex rounded-full border border-gray-200 px-3 py-1.5 text-[13px] text-gray-500"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
