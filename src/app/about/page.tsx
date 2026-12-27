import type { Metadata } from "next";
import { InfoPageShell } from "@/components/InfoPageShell";

export const metadata: Metadata = {
  title: "About | Career Track",
};

export default function AboutPage() {
  return (
    <InfoPageShell title="About">
      <p>
        Career Track is a clean, minimal interview preparation and career
        tracking platform developed by Naim Sorke.
      </p>
    </InfoPageShell>
  );
}
