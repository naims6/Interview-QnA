import type { ReactNode } from "react";
import { DocShell } from "@/components/DocShell";

export default function DocsLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <DocShell>{children}</DocShell>;
}
