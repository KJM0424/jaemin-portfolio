import type { Metadata, Viewport } from "next";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { profile } from "@/data/profile";

import "./globals.css";

// TODO: brand.md 확정 후 description을 한 줄 소개로 교체
export const metadata: Metadata = {
  title: {
    default: `${profile.name} | 포트폴리오`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.name} — ${profile.role} 포트폴리오`,
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: `${profile.name} | 포트폴리오`,
    description: `${profile.name} — ${profile.role} 포트폴리오`,
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-bg focus:px-3 focus:py-2"
        >
          본문으로 건너뛰기
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
