import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "سينك بريدج — تسليم سلس. بدون أي احتكاك.",
  description:
    "منصة الوساطة المُدارة للعمل الحر في تطوير الويب والبرمجيات. نحدد النطاق، نطابق المطورين، نضمن الأموال، وننفذ — حتى لا تضطر لإدارة المطورين بنفسك.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="font-sans antialiased bg-canvas text-ink">
        {children}
      </body>
    </html>
  );
}
