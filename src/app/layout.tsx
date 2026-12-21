import type { Metadata } from "next";
import { Lato, Roboto_Slab } from "next/font/google";
import { DocShell } from "@/components/DocShell";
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
  title: "Interview QnA",
  description: "Clean, minimal interview preparation Q&A documentation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lato.variable} ${robotoSlab.variable}`}>
      <body className="antialiased">
        <DocShell>{children}</DocShell>
      </body>
    </html>
  );
}
