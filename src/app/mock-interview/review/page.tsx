import { Suspense } from "react";
import { LogoLoader } from "@/components/LogoLoader";
import { ReviewHistoryWorkspace } from "@/features/mock-interview/components/ReviewHistoryWorkspace";

export default function MockInterviewReviewPage() {
  return (
    <Suspense fallback={<LogoLoader fullScreen />}>
      <ReviewHistoryWorkspace />
    </Suspense>
  );
}
