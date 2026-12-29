import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { ConceptSwitcher } from "@/components/ui/ConceptSwitcher";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "TechPartner — Creative Technology & Software Development Studio",
    template: "%s | TechPartner",
  },
  description: SITE_CONFIG.positioning,
  keywords: [
    "TechPartner",
    "creative technology studio",
    "web design and development",
    "custom web applications",
    "CRM development",
    "animated websites",
    "e-commerce development",
    "AI automation",
    "UI/UX design",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.name,
    title: "TechPartner — Creative Technology & Software Development Studio",
    description: SITE_CONFIG.positioning,
    url: SITE_CONFIG.url,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "TechPartner — Creative Technology Studio",
    description: SITE_CONFIG.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#101014",
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('tp-theme');
    var theme = saved === 'light' || saved === 'dark' ? saved : 'dark';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-[#101014] text-[#F2F0EA] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#A5F36B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#0B0B0E]"
        >
          Skip to content
        </a>
        <ThemeProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <CustomCursor />
              <div className="relative flex min-h-screen flex-col">
                <Navigation />
                <main id="main-content" className="flex-1">
                  {children}
                </main>
                <Footer />
              </div>
              <ConceptSwitcher />
            </SmoothScrollProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
