import { Suspense } from "react";
import { ReviewHistoryWorkspace } from "@/features/mock-interview/components/ReviewHistoryWorkspace";

async function ReviewDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ReviewHistoryWorkspace initialReportId={decodeURIComponent(id)} />;
}

export default function MockInterviewReviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
          Loading review...
        </div>
      }
    >
      <ReviewDetailContent params={params} />
    </Suspense>
  );
}
