import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "[姓名占位] | 集团信息化主管",
  description: "集团信息化主管与 AI 技术关注者的 Apple 风格个人主页。",
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
