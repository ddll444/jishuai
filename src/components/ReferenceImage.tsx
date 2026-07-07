// 阶段 3 会接入 Unsplash 真实图片
// 阶段 1 用占位图展示布局

interface Props {
  keyword: string;
  label: string;
}

export default function ReferenceImage({ keyword, label }: Props) {
  // 阶段 1: 占位图 — 显示搜索关键词提示
  // 阶段 3: 替换为真实 Unsplash 图片
  return (
    <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-gray-100">
      <div className="flex h-full flex-col items-center justify-center px-2 text-center">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-gray-300"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        <p className="mt-2 text-[11px] text-gray-400 leading-tight">
          {label}
        </p>
      </div>
    </div>
  );
}
