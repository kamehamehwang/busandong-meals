import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "부산동고 급식 알리미 | 오늘 뭐 나와?",
  description: "부산동고등학교 매일 중식/석식 실시간 급식 메뉴, 칼로리 및 알레르기 안심 정보 제공",
  keywords: ["부산동고등학교", "부산동고", "급식", "식단표", "중식", "석식", "알레르기"],
  openGraph: {
    title: "부산동고 급식 알리미",
    description: "오늘 부산동고 급식 메뉴를 실시간으로 확인해보세요!",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
