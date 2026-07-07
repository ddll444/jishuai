import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "集帅 — AI 男士形象建议",
  description: "上传照片，AI 分析你的外貌特征，提供发型和穿搭建议",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full bg-white text-gray-950 antialiased">
        {/* ★ beforeInteractive: 在 React 水合之前执行，确保原生监听器就绪 */}
        <Script
          id="jishuai-native-bridge"
          strategy="beforeInteractive"
        >{`
          window.__jishuai_pendingFile = null;

          // 供 iframe 调用的全局回调
          window.__onFileSelected = function(base64, fileName, fileType) {
            window.__jishuai_pendingFile = {
              base64: base64,
              fileName: fileName,
              fileType: fileType,
              source: 'callback'
            };
          };

          // 供 iframe postMessage 的监听器
          window.addEventListener('message', function(e) {
            if (!e.data || typeof e.data !== 'object') return;
            if (e.data.type === 'file' && e.data.base64) {
              window.__jishuai_pendingFile = {
                base64: e.data.base64,
                fileName: e.data.fileName,
                fileType: e.data.fileType,
                source: 'postMessage'
              };
            }
          });
        `}</Script>
        {children}
      </body>
    </html>
  );
}
