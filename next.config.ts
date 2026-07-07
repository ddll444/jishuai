import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 允许手机通过局域网 IP 访问开发服务器
  allowedDevOrigins: ["192.168.101.37"],

  // 首页重定向到纯 HTML 页面（绕过 React，解决 Android 文件选择器兼容问题）
  async redirects() {
    return [
      {
        source: "/",
        destination: "/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
