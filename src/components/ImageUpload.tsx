"use client";

import { useRef, useEffect, useCallback, useState } from "react";

interface Props {
  onImageSelect: (file: File) => void;
  disabled?: boolean;
  selectedImage: string | null;
  onRetake: () => void;
}

const CHANNEL_NAME = "jishuai_upload";

export default function ImageUpload({
  onImageSelect,
  disabled = false,
  selectedImage,
  onRetake,
}: Props) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [debugMsg, setDebugMsg] = useState("初始化…");
  const processedRef = useRef(false);

  const onImageSelectRef = useRef(onImageSelect);
  onImageSelectRef.current = onImageSelect;
  const onRetakeRef = useRef(onRetake);
  onRetakeRef.current = onRetake;

  const base64ToFile = useCallback(
    (dataUrl: string, fileName: string, mimeType: string): File => {
      const arr = dataUrl.split(",");
      const mime = arr[0].match(/:(.*?);/)?.[1] || mimeType || "image/jpeg";
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) u8arr[n] = bstr.charCodeAt(n);
      return new File([u8arr], fileName, { type: mime });
    },
    []
  );

  // 统一处理接收到的文件数据
  const handleFileData = useCallback(
    (base64: string, fileName: string, fileType: string, source: string) => {
      if (processedRef.current) return;
      processedRef.current = true;

      // 红色信号 — 绕过 React state
      try {
        const signal = document.createElement("div");
        signal.textContent = "✅ 收到文件! (via " + source + ")";
        signal.style.cssText =
          "position:fixed;top:0;left:0;right:0;z-index:99999;background:#dc2626;color:#fff;padding:16px;font-size:16px;text-align:center;font-weight:bold;";
        document.body.appendChild(signal);
        setTimeout(function () {
          if (signal.parentNode) signal.parentNode.removeChild(signal);
        }, 5000);
      } catch (_) {}

      setDebugMsg(
        (prev) => prev + "\n📩 收到文件 (via " + source + "): " + fileName
      );

      try {
        const file = base64ToFile(base64, fileName, fileType);
        onImageSelectRef.current(file);
      } catch (err) {
        setDebugMsg(
          (prev) => prev + "\n❌ 转换失败: " + (err as Error).message
        );
        processedRef.current = false;
      }
    },
    [base64ToFile]
  );

  // ★ 方式1: BroadcastChannel（跨 context 通信，不依赖 window.parent 引用）
  useEffect(() => {
    let bc: BroadcastChannel | null = null;

    try {
      bc = new BroadcastChannel(CHANNEL_NAME);
      setDebugMsg((prev) => prev + "\n✅ BroadcastChannel 已打开");

      bc.onmessage = (e: MessageEvent) => {
        if (!e.data || typeof e.data !== "object") return;

        setDebugMsg(
          (prev) =>
            prev + "\n📨 BC消息 type=" + (e.data.type || "?")
        );

        if (e.data.type === "file" && e.data.base64) {
          handleFileData(
            e.data.base64,
            e.data.fileName || "photo.jpg",
            e.data.fileType || "image/jpeg",
            "BroadcastChannel"
          );
        }
      };
    } catch (err) {
      setDebugMsg(
        (prev) =>
          prev + "\n❌ BroadcastChannel 失败: " + (err as Error).message
      );
    }

    return () => {
      if (bc) {
        try { bc.close(); } catch (_) {}
      }
    };
  }, [handleFileData]);

  // ★ 方式2: 全局回调
  useEffect(() => {
    (window as any).__onFileSelected = (
      base64: string,
      fileName: string,
      fileType: string
    ) => {
      handleFileData(base64, fileName, fileType, "全局回调");
    };
    setDebugMsg((prev) => prev + "\n✅ 全局回调已注册");

    return () => {
      // 不清理，保持可用
    };
  }, [handleFileData]);

  // ★ 方式3: postMessage 兜底
  useEffect(() => {
    const handleMessage = (e: MessageEvent) => {
      if (!e.data || typeof e.data !== "object") return;
      if (e.data.type === "debug") {
        setDebugMsg((prev) => prev + "\n" + e.data.msg);
        return;
      }
      if (e.data.type === "file" && e.data.base64) {
        handleFileData(
          e.data.base64,
          e.data.fileName || "photo.jpg",
          e.data.fileType || "image/jpeg",
          "postMessage"
        );
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [handleFileData]);

  // ★ 方式4: 轮询 __jishuai_pendingFile（beforeInteractive 脚本兜底）
  useEffect(() => {
    const interval = setInterval(() => {
      if (processedRef.current) return;
      const win = window as any;
      const pending = win.__jishuai_pendingFile;
      if (!pending) return;
      win.__jishuai_pendingFile = null;
      if (pending.base64 && pending.base64.startsWith("data:")) {
        handleFileData(
          pending.base64,
          pending.fileName || "photo.jpg",
          pending.fileType || "image/jpeg",
          "轮询兜底"
        );
      }
    }, 500);

    return () => clearInterval(interval);
  }, [handleFileData]);

  const handleRetake = useCallback(() => {
    processedRef.current = false;
    (window as any).__jishuai_pendingFile = null;
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ type: "retry" }, "*");
    }
    onRetakeRef.current();
  }, []);

  if (selectedImage) {
    return (
      <div className="px-5">
        <div className="mx-auto max-w-sm">
          <img
            src={selectedImage}
            alt="你的照片"
            className="w-full rounded-xl border border-gray-200 object-cover"
            style={{ maxHeight: "60vh" }}
          />
          <button
            onClick={handleRetake}
            disabled={disabled}
            className="mt-3 w-full rounded-xl border border-gray-300 bg-white py-3 text-sm text-gray-500 disabled:opacity-50"
          >
            重新选择照片
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="px-5 space-y-3">
      <iframe
        ref={iframeRef}
        src="/upload.html"
        style={{
          width: "100%",
          height: "220px",
          border: "none",
          background: "transparent",
        }}
        title="文件上传"
      />

      {/* 调试 */}
      <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-xs text-gray-400 whitespace-pre-wrap break-all font-mono max-h-32 overflow-y-auto">
        {debugMsg}
      </div>
    </div>
  );
}
