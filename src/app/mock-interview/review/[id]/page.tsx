import { Suspense } from "react";
import { LogoLoader } from "@/components/LogoLoader";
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
    <Suspense fallback={<LogoLoader fullScreen />}>
      <ReviewDetailContent params={params} />
    </Suspense>
  );
}
