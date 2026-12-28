"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
} from "@/features/interview-prep/components/Breadcrumb";
import {
  QuestionItem,
  stripQuestionPrefix,
} from "@/features/interview-prep/data";
import { cn } from "@/lib/utils";

interface TechQnAPageProps {
  title: string;
  breadcrumbLabel: string;
  description: string;
  questions: QuestionItem[];
  parents?: BreadcrumbItem[];
  startNumber?: number;
}

export function TechQnAPage({
  title,
  breadcrumbLabel,
  description,
  questions,
  parents,
  startNumber = 1,
}: TechQnAPageProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(
    () => new Set(questions.map((q) => q.id))
  );

  useEffect(() => {
    const openFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const match = questions.find((q) => q.id === hash);
      if (!match) return;

      setOpenIds((prev) => {
        if (prev.has(match.id)) return prev;
        const next = new Set(prev);
        next.add(match.id);
        return next;
      });

      const el = document.getElementById(match.id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    const frame = requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [questions]);

  const allOpen =
    questions.length > 0 && questions.every((q) => openIds.has(q.id));

  const toggleQuestion = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(questions.map((q) => q.id)));
    }
  };

  const handleJumpToQuestion = (id: string) => {
    setOpenIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  return (
    <article>
      <Breadcrumb
        currentLabel={breadcrumbLabel}
        parents={parents}
        rightText={`${questions.length} ${
          questions.length === 1 ? "Question" : "Questions"
        }`}
      />

      <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground mb-4">
        {title}
      </h1>

      <p className="text-[16px] leading-[1.65] text-muted-foreground mb-8">
        {description}
      </p>

      {questions.length > 0 && (
        <nav
          aria-label="Questions in this section"
          className="mb-8 rounded-lg border border-border bg-card p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Questions ({questions.length})
            </span>
            {questions.length > 1 && (
              <button
                type="button"
                onClick={toggleAll}
                className="text-xs font-medium text-primary hover:text-primary-hover hover:underline cursor-pointer"
              >
                {allOpen ? "Collapse all" : "Expand all"}
              </button>
            )}
          </div>
          <ol className="space-y-2 text-sm">
            {questions.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => handleJumpToQuestion(item.id)}
                  className="group inline-flex items-start gap-2.5 text-foreground/90 hover:text-primary"
                >
                  <span className="mt-0.5 shrink-0 rounded bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-primary">
                    Q{startNumber + index}
                  </span>
                  <span className="group-hover:underline">
                    {stripQuestionPrefix(item.question)}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="space-y-3">
        {questions.map((item, index) => {
          const isOpen = openIds.has(item.id);

          return (
            <section
              key={item.id}
              id={item.id}
              className={cn(
                "scroll-mt-20 rounded-lg border bg-card transition-colors overflow-hidden",
                isOpen ? "border-primary/40 shadow-xs" : "border-border"
              )}
            >
              <button
                type="button"
                onClick={() => toggleQuestion(item.id)}
                aria-expanded={isOpen}
                aria-controls={`answer-${item.id}`}
                className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left sm:px-5 cursor-pointer group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="mt-1 shrink-0 rounded bg-primary/10 px-2 py-0.5 font-mono text-xs font-semibold text-primary">
                    Q{startNumber + index}
                  </span>
                  <h2 className="font-serif text-[18px] sm:text-[19px] font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
                    {stripQuestionPrefix(item.question)}
                  </h2>
                </div>
                <ChevronDown
                  className={cn(
                    "mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                    isOpen ? "rotate-180 text-primary" : "rotate-0"
                  )}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={`answer-${item.id}`}
                  className="border-t border-border/70 px-4 py-5 sm:px-5"
                >
                  {item.blocks.map((block, idx) => {
                    if (block.type === "paragraph") {
                      return (
                        <p
                          key={idx}
                          className="text-[16px] leading-[1.7] text-foreground/90 mb-3.5 last:mb-0"
                        >
                          {block.text}
                        </p>
                      );
                    }

                    if (block.type === "bullets") {
                      return (
                        <ul
                          key={idx}
                          className="list-disc pl-6 space-y-2 text-[16px] leading-[1.7] text-foreground/90 my-3.5 last:mb-0"
                        >
                          {block.items.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>
                      );
                    }

                    return (
                      <pre
                        key={idx}
                        className="bg-code-bg border border-border rounded-lg p-4 text-[13.5px] leading-[1.55] font-mono text-code-foreground overflow-x-auto my-4 last:mb-0"
                      >
                        <code>{block.code}</code>
                      </pre>
                    );
                  })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </article>
  );
}
