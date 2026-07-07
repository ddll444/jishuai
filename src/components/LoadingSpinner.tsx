export default function LoadingSpinner({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      {/* 旋转动画 */}
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 animate-spin rounded-full border-[3px] border-gray-200 border-t-gray-950" />
      </div>
      <p className="mt-6 text-sm text-gray-400">
        {message || "正在分析你的外貌特征..."}
      </p>
    </div>
  );
}
