import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Amiri } from "next/font/google";
import { withBasePath } from "@/lib/paths";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070b14",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "أُفق | كل مشروع عظيم يبدأ بفكرة",
  description:
    "رحلة بناء معمارية سينمائية تتحكم بها بالتمرير — من قطعة أرض فارغة إلى صرح معماري فاخر يجسد رؤية طموحة ويصنع قيمة تدوم.",
  openGraph: {
    title: "أُفق | كل مشروع عظيم يبدأ بفكرة",
    description:
      "اكتشف رحلة بناء برج أُفق عبر تجربة تفاعلية سينمائية متزامنة مع حركة التمرير.",
    images: [withBasePath("/images/tower-twilight.jpg")],
    locale: "ar_EG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${amiri.variable} scroll-smooth`}
    >
      <body className="bg-[#070b14] text-[#f6f4ef] font-sans antialiased overflow-x-clip selection:bg-[#d4b26c]/30 selection:text-[#f6f4ef]">
        {children}
      </body>
    </html>
  );
}
