import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jieun's Portfolio.",
  applicationName: "Jieun's Portfolio.",
  openGraph: {
    title: "Jieun's Portfolio.",
    description: "장지은 포트폴리오.",
    type: "website",
  },
  description: "웹 개발 프로젝트와 경험을 정리한 개인 포트폴리오입니다.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
