import type { Metadata } from "next/types";
import localFont from "next/font/local";
import "./globals.css";
import { SpeedInsights } from '@vercel/speed-insights/next';
import {Header, Footer} from '@/app/ui/header-footer-main'
import Visibility from "./ui/main-layout-visibility";
import './utils/consoleErrorOverride';

const IranSans = localFont({
  src: "./fonts/IRANSansXV.woff",
  variable: "--font-iransans"
});
/*const IranSansNum = localFont({
  src: "./fonts/IRANSansXFaNum-Regular.woff",
  variable: "--font-iransans-num"
});*/
const Khodkar = localFont({
  src: "./fonts/far-khodkar.woff",
  variable: "--font-khodkar"
})
const BZiba = localFont({
  src: "./fonts/b-ziba.woff",
  variable: "--font-bziba"
})
const Morvarid = localFont({
  src: "./fonts/far-morvarid.woff",
  variable: "--font-morvarid"
})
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
      <meta name="google-site-verification" content="kwIp4Q-9Q6eXoZODnPlCbRND7mfVAkTQ6yiVUMqNAI0" />
      </head>
      <body
        className={`${IranSans.variable} ${Khodkar.variable} ${BZiba.variable} ${Morvarid.variable} font-iransans-num font-iransans antialiased`}
      >
        <Visibility><Header/>
        <div className="h-16 w-full"/></Visibility>
           <main className="min-h-screen">{children}</main>
        <Visibility><Footer/></Visibility>
       <SpeedInsights />
      </body>
    </html>
  );
}
