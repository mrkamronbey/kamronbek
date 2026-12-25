import type { Metadata, Viewport } from "next";
import { Geologica } from "next/font/google";
import { getLocale } from "next-intl/server";
import { SITE_URL, SITE_NAME } from "@/shared/seo";
import "./globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* Runs before first paint so light-theme visitors never see a dark flash. */
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch{}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Komronbek Sunnatov — Frontend Engineer",
    template: `%s · ${SITE_NAME}`,
  },
  description: "Komronbek Sunnatov — Frontend Engineer portfolio",
  applicationName: SITE_NAME,
  authors: [{ name: "Komronbek Sunnatov", url: SITE_URL }],
  creator: "Komronbek Sunnatov",
  openGraph: { type: "website", siteName: SITE_NAME, images: ["/og.png"] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#0a2e22",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning data-scroll-behavior="smooth"
      className={geologica.variable}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
