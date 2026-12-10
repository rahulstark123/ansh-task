import type { Metadata } from "next";
import { Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AppearanceProvider } from "@/context/AppearanceContext";
import { ToastProvider } from "@/context/ToastContext";
import { ResponsiveLayoutGuard } from "@/components/ResponsiveLayoutGuard";
import { buildSiteMetadata } from "@/lib/seo";
import { DEFAULT_TITLE, SITE_NAME } from "@/lib/site";

/** Rasim Labs type system: Instrument Sans for text and headings, JetBrains Mono for numbers. */
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  ...buildSiteMetadata(),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${instrument.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col antialiased text-zinc-900 bg-white dark:text-zinc-100 dark:bg-zinc-950 transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <AppearanceProvider>
            <ToastProvider>
              <ResponsiveLayoutGuard>
                {children}
              </ResponsiveLayoutGuard>
            </ToastProvider>
          </AppearanceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
