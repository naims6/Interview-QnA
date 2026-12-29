import { Suspense } from "react";
import { ReviewHistoryWorkspace } from "@/features/mock-interview/components/ReviewHistoryWorkspace";

export default function MockInterviewReviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
          Loading review...
        </div>
      }
    >
      <ReviewHistoryWorkspace />
    </Suspense>
  );
}
