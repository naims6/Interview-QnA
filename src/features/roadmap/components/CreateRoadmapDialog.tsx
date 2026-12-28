"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { RoadmapAccent } from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

const ACCENT_OPTIONS: { value: RoadmapAccent; label: string }[] = [
  { value: "sky", label: "Sky" },
  { value: "violet", label: "Violet" },
  { value: "amber", label: "Amber" },
];

interface CreateRoadmapDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialTitle?: string;
  initialAccent?: RoadmapAccent;
  mode?: "create" | "edit";
  onSubmit: (values: { title: string; accent: RoadmapAccent }) => void;
}

function CreateRoadmapForm({
  initialTitle,
  initialAccent,
  mode,
  onCancel,
  onSubmit,
}: {
  initialTitle: string;
  initialAccent: RoadmapAccent;
  mode: "create" | "edit";
  onCancel: () => void;
  onSubmit: (values: { title: string; accent: RoadmapAccent }) => void;
}) {
  const [title, setTitle] = useState(initialTitle);
  const [accent, setAccent] = useState<RoadmapAccent>(initialAccent);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onSubmit({ title: trimmed, accent });
  };

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>
          {mode === "edit" ? "Edit Roadmap" : "Create Custom Roadmap"}
        </DialogTitle>
        <DialogDescription>
          {mode === "edit"
            ? "Update your roadmap name or accent color."
            : "Give your roadmap a name like 2027, My Full Stack, or Cloud Prep."}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 py-4">
        <div className="space-y-1.5">
          <label
            htmlFor="roadmap-title"
            className="text-xs font-medium text-foreground"
          >
            Roadmap Name
          </label>
          <Input
            id="roadmap-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. 2027, My Full Stack"
            maxLength={60}
            autoFocus
            required
          />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-foreground">
            Accent Color
          </span>
          <div className="grid grid-cols-3 gap-2">
            {ACCENT_OPTIONS.map((option) => {
              const selected = accent === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setAccent(option.value)}
                  className={cn(
                    "flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors",
                    selected
                      ? "border-foreground bg-foreground/5 text-foreground"
                      : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      TRACK_ACCENT_META[option.value].dotClass
                    )}
                  />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!title.trim()}>
          {mode === "edit" ? "Save Changes" : "Create Roadmap"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function CreateRoadmapDialog({
  open,
  onOpenChange,
  initialTitle = "",
  initialAccent = "sky",
  mode = "create",
  onSubmit,
}: CreateRoadmapDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open && (
          <CreateRoadmapForm
            key={`${mode}-${initialTitle}-${initialAccent}`}
            initialTitle={initialTitle}
            initialAccent={initialAccent}
            mode={mode}
            onCancel={() => onOpenChange(false)}
            onSubmit={(values) => {
              onSubmit(values);
              onOpenChange(false);
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
