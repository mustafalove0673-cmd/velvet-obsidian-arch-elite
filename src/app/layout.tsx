import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "STONECRAFT | Doğal Taş & Premium Mimari Tasarım",
  description: "Stonecraft - Doğal taş ürünleri, premium mimari kaplamalar ve özel tasarım çözümleri. 25 yılı aşkın tecrübe ile doğanın zarafetini mekanlarınıza taşıyoruz.",
  keywords: ["doğal taş", "mermer", "granit", "mimari tasarım", "kaplama", "dekorasyon", "stonecraft"],
  icons: { icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#F5F2ED] text-[#2C2C2C] overflow-x-hidden`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
