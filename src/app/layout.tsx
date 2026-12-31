import type { Metadata } from "next";
import { Lato, Roboto_Slab } from "next/font/google";
import { AuthProvider } from "@/features/auth/context/AuthContext";
import { ReadProgressProvider } from "@/features/interview-prep/context/ReadProgressContext";
import { CustomRoadmapsProvider } from "@/features/roadmap/context/CustomRoadmapsContext";
import { RoadmapProgressProvider } from "@/features/roadmap/context/RoadmapProgressContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Career Track",
  description: "Clean, minimal interview preparation Q&A",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Career Track",
  },
  icons: {
    apple: "/icons/icon-192x192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${lato.variable} ${robotoSlab.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AuthProvider>
            <ServiceWorkerRegistrar />
            <ReadProgressProvider>
              <RoadmapProgressProvider>
                <CustomRoadmapsProvider>{children}</CustomRoadmapsProvider>
              </RoadmapProgressProvider>
            </ReadProgressProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
