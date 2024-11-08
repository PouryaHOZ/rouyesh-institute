import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import 'video.js/dist/video-js.css';
import { SpeedInsights } from '@vercel/speed-insights/next';
import {Header, Footer} from '@/app/ui/header-footer-main'

const nahid = localFont({
  src: "./fonts/Nahid.woff",
  variable: "--font-nahid"
});

export const metadata: Metadata = {
  title: "آموزشگاه رویش",
  description: "آموزش زبان های خارجه و ترجمه متون انگلیسی، فرانسوی، آلمانی، عربی",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="rtl">
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
      </head>
      <body
        className={`${nahid.variable} antialiased`}
      >
		<Header/>
        <main className="min-h-[100vh] pt-16 max-w-screen">{children}</main>
		<Footer/>
    <SpeedInsights />
      </body>
    </html>
  );
}
