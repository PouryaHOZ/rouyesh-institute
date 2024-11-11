import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import 'video.js/dist/video-js.css';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from "@vercel/analytics/react"
import {Header, Footer} from '@/app/ui/header-footer-main'
import Visibility from "./ui/main-layout-visibility";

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
        <Visibility><Header/>
        <div className="h-16 w-full"/></Visibility>
           <main className="min-h-screen max-w-screen">{children}</main>
        <Visibility><Footer/></Visibility>
       <SpeedInsights />
       <Analytics />
      </body>
    </html>
  );
}
