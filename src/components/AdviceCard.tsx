import type { HairstyleAdvice, FashionAdvice } from "@/lib/mock-data";

type AdviceItem = (HairstyleAdvice | FashionAdvice) & {
  name?: string;
};

interface Props {
  type: "hairstyle" | "fashion";
  items: AdviceItem[];
}

export default function AdviceCard({ type, items }: Props) {
  const isHairstyle = type === "hairstyle";

  return (
    <div className="px-5">
      <h2 className="flex items-center gap-2 text-sm font-medium text-gray-400 mb-3">
        {isHairstyle ? "💇" : "👔"}
        {isHairstyle ? "发型建议" : "穿搭建议"}
      </h2>
      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="rounded-xl border border-gray-200 bg-white p-4"
          >
            <h3 className="text-base font-medium text-gray-950">
              {idx + 1}. {item.name || (item as FashionAdvice).style}
            </h3>

            <p className="mt-2 text-[15px] leading-relaxed text-gray-500">
              {item.reason}
            </p>

            {/* 发型专属：打理建议 */}
            {isHairstyle && "maintenance" in item && (
              <p className="mt-2 text-[13px] text-gray-400">
                💡 {item.maintenance}
              </p>
            )}

            {/* 穿搭专属：场合 + 避雷 + 品牌 */}
            {!isHairstyle && "occasions" in item && (
              <div className="mt-3 space-y-1.5 text-[13px] text-gray-400">
                <p>
                  🏷 适合场合：{(item as FashionAdvice).occasions.join(" · ")}
                </p>
                <p>⚠️ 避雷：{(item as FashionAdvice).avoid.join("、")}</p>
                <p>
                  🏪 品牌参考：{(item as FashionAdvice).brands.join("、")}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
