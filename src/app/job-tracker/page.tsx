"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { JobTrackerWorkspace } from "@/features/job-tracker/components/JobTrackerWorkspace";
import { useAuth } from "@/features/auth/context/AuthContext";

export default function JobTrackerPage() {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login?reason=auth-required");
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
        Loading workspace...
      </div>
    );
  }

  return <JobTrackerWorkspace />;
}
