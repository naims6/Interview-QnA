import type { Metadata } from "next";
import { InfoPageShell } from "@/components/InfoPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy | Career Track",
};

export default function PrivacyPage() {
  return (
    <InfoPageShell title="Privacy Policy">
      <p>
        Career Track respects your privacy. Any account or progress data you
        enter is used solely to provide your interview preparation and job
        tracking experience.
      </p>
      <p>
        We do not sell or share your personal information with third parties.
      </p>
    </InfoPageShell>
  );
}
