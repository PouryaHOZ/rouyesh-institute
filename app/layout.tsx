import type { Metadata } from "next/types";
import localFont from "next/font/local";
import "./globals.css";
import { SpeedInsights } from '@vercel/speed-insights/next';
import {Header, Footer} from '@/app/ui/header-footer-main'
import Visibility from "./ui/main-layout-visibility";
import './utils/consoleErrorOverride';
import { GoogleAnalytics } from '@next/third-parties/google'
import CanonicalUrl from "./ui/canonical-url";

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
  title:{
    template: "%s | آموزشگاه رویش",
    default: "ترجمه یا تدریس حرفه ای زبان میخوای؟ | آموزشگاه زبان خارجه رویش"
  },
  openGraph:{
    siteName:"آموزشگاه زبان خارجه رویش",

  },
  keywords: 'آموزشگاه رویش, دوره‌های زبان‌های خارجی, تدریس زبان انگلیسی, تدریس زبان آلمانی, تدریس زبان فرانسوی, تدریس زبان ترکی استانبولی, کلاس‌های زبان آنلاین, آموزش زبان در ساوه, ترجمه انگلیسی, خدمات ترجمه انگلیسی, آموزش زبان آنلاین, دوره‌های خصوصی زبان, کلاس‌های گروهی زبان, یادگیری زبان خارجی, آموزشگاه زبان, آموزش زبان در ایران',
  description: "آموزشگاه زبان خارجه رویش ساوه، جایی برای یادگیری و پیشرفت! تدریس زبان‌های انگلیسی، آلمانی، فرانسوی و ترکی استانبولی. خدمات ترجمه انگلیسی با کیفیت عالی. به هدف‌های علمی و شغلی‌تان نزدیک‌تر شوید. در کنار ما رشد کنید!",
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
      <GoogleAnalytics gaId="G-EH8HEM0KWT"/>
      <CanonicalUrl/>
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
