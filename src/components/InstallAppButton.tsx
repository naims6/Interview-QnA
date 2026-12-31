"use client";

import { useState } from "react";
import { Download, MoreVertical, PlusSquare, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { usePwaInstall } from "@/hooks/usePwaInstall";
import { cn } from "@/lib/utils";

interface InstallAppButtonProps {
  className?: string;
}

type GuidePlatform = "ios" | "android" | null;

/**
 * Compact header button that triggers the browser's native PWA install prompt
 * on Chromium/Android or opens a platform-specific install guide dialog.
 */
export function InstallAppButton({ className }: InstallAppButtonProps) {
  const { canInstall, promptInstall } = usePwaInstall();
  const [guidePlatform, setGuidePlatform] = useState<GuidePlatform>(null);

  if (!canInstall) {
    return null;
  }

  const handleClick = async () => {
    const result = await promptInstall();
    if (result === "ios-instructions") {
      setGuidePlatform("ios");
    } else if (result === "android-instructions") {
      setGuidePlatform("android");
    }
  };

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={handleClick}
        aria-label="Install Career Track app"
        title="Install Career Track app"
        className={cn(
          "h-8 cursor-pointer px-2 text-muted-foreground hover:bg-accent/60 hover:text-foreground sm:border sm:border-border/70 sm:bg-card sm:px-2.5 sm:text-foreground sm:shadow-2xs sm:hover:bg-accent",
          className
        )}
      >
        <Download className="size-4 sm:size-3.5" />
        <span className="hidden sm:inline">Install App</span>
      </Button>

      <Dialog
        open={guidePlatform !== null}
        onOpenChange={(open) => {
          if (!open) setGuidePlatform(null);
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Install Career Track</DialogTitle>
            <DialogDescription>
              {guidePlatform === "ios"
                ? "Add Career Track to your iPhone or iPad home screen for quick, app-like access."
                : "Add Career Track to your Android home screen for quick, app-like access."}
            </DialogDescription>
          </DialogHeader>

          {guidePlatform === "ios" ? (
            <ol className="space-y-3 py-2 text-sm text-foreground">
              <li className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                  1
                </span>
                <span className="pt-0.5">
                  Tap the{" "}
                  <span className="inline-flex items-center gap-1 font-medium">
                    Share <Share className="inline size-3.5" />
                  </span>{" "}
                  button in Safari&apos;s toolbar.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                  2
                </span>
                <span className="pt-0.5">
                  Scroll down and tap{" "}
                  <span className="inline-flex items-center gap-1 font-medium">
                    Add to Home Screen{" "}
                    <PlusSquare className="inline size-3.5" />
                  </span>
                  .
                </span>
              </li>
            </ol>
          ) : (
            <ol className="space-y-3 py-2 text-sm text-foreground">
              <li className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                  1
                </span>
                <span className="pt-0.5">
                  Tap the browser{" "}
                  <span className="inline-flex items-center gap-0.5 font-medium">
                    Menu <MoreVertical className="inline size-3.5" />
                  </span>{" "}
                  button in the top-right corner.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                  2
                </span>
                <span className="pt-0.5">
                  Tap{" "}
                  <span className="font-medium">
                    Install app
                  </span>{" "}
                  or{" "}
                  <span className="font-medium">Add to Home screen</span>.
                </span>
              </li>
            </ol>
          )}

          <DialogFooter>
            <Button type="button" onClick={() => setGuidePlatform(null)}>
              Got it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
