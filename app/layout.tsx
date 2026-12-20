import "../globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "إدارة الجودة - الفصل 1",
  description: "الاتجاهات الحديثة في تقنيات الذكاء الاصطناعي لتحسين إدارة جودة المشروعات",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
      <body>{children}</body>
    </html>
  );
}
