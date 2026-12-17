import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers";

export const metadata: Metadata = {
  title: {
    default: "معجم المعاني والإعجاز البياني",
    template: "%s | معجم المعاني والإعجاز البياني",
  },
  description: "منصة معرفية وتعليمية متخصصة في اللغة العربية، مع التركيز على معاني الكلمات، الدلالات اللغوية، البلاغة، والإعجاز البياني في القرآن الكريم.",
  keywords: ["معجم", "لغة عربية", "إعجاز بياني", "بلاغة", "قرآن كريم", "تفسير", "مشتقات لغوية", "مرادفات", "أضداد"],
  authors: [{ name: "فريق مبادرة آية وحياة" }],
  creator: "مبادرة آية وحياة",
  publisher: "معجم المعاني والإعجاز البياني",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "ar_SA",
    url: "https://maajim-almaani.com",
    siteName: "معجم المعاني والإعجاز البياني",
    title: "معجم المعاني والإعجاز البياني",
    description: "منصة معرفية وتعليمية متخصصة في اللغة العربية، مع التركيز على معاني الكلمات، الدلالات اللغوية، البلاغة، والإعجاز البياني في القرآن الكريم.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "معجم المعاني والإعجاز البياني",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "معجم المعاني والإعجاز البياني",
    description: "منصة معرفية وتعليمية متخصصة في اللغة العربية والإعجاز البياني في القرآن الكريم.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://maajim-almaani.com",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F2" },
    { media: "(prefers-color-scheme: dark)", color: "#1A1815" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.youtube-nocookie.com" />
      </head>
      <body className="min-h-full flex flex-col bg-bg-main text-text-main">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}