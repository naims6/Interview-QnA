import type { Metadata } from "next";
import { InfoPageShell } from "@/components/InfoPageShell";

export const metadata: Metadata = {
  title: "Terms | Career Track",
};

export default function TermsPage() {
  return (
    <InfoPageShell title="Terms">
      <p>
        By using Career Track, you agree to use the platform for personal
        learning and interview preparation purposes.
      </p>
      <p>
        All content is provided as-is for educational reference.
      </p>
    </InfoPageShell>
  );
}
