import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import 'video.js/dist/video-js.css';
import { SpeedInsights } from '@vercel/speed-insights/next';
import {Header, Footer} from '@/app/ui/header-footer-main'
import Visibility from "./ui/main-layout-visibility";
import './utils/consoleErrorOverride';

export const experimental_ppr = true;

const IranSans = localFont({
  src: "./fonts/IRANSansXV.woff",
  variable: "--font-iransans"
});
const IranSansNum = localFont({
  src: "./fonts/IRANSansXFaNum-Regular.woff",
  variable: "--font-iransans-num"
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
      </head>
      <body
        className={`${IranSans.variable} ${IranSansNum.variable} font-iransans-num font-iransans antialiased`}
      >
        <Visibility><Header/>
        <div className="h-16 w-screen"/></Visibility>
           <main className="min-h-screen max-w-screen">{children}</main>
        <Visibility><Footer/></Visibility>
       <SpeedInsights />
      </body>
    </html>
  );
}
