import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import {Header, Footer} from '@/app/ui/header-footer-main'

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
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
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
		style={{direction:'rtl'}}
      >
		<Header/>
        {children}
		<Footer/>
      </body>
    </html>
  );
}
