import { Breadcrumb, BreadcrumbItem } from "@/features/interview-prep/components/Breadcrumb";
import { QuestionItem } from "@/features/interview-prep/data";

interface TechQnAPageProps {
  title: string;
  breadcrumbLabel: string;
  description: string;
  questions: QuestionItem[];
  parents?: BreadcrumbItem[];
}

export function TechQnAPage({
  title,
  breadcrumbLabel,
  description,
  questions,
  parents,
}: TechQnAPageProps) {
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

      {questions.length > 3 && (
        <nav
          aria-label="Questions in this section"
          className="mb-10 rounded-lg border border-border bg-card p-4 sm:p-5"
        >
          <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Questions ({questions.length})
          </div>
          <ol className="space-y-1.5 text-sm">
            {questions.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="inline-flex gap-2 text-foreground/85 hover:text-primary hover:underline"
                >
                  <span className="font-mono text-xs text-muted-foreground pt-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.question}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="divide-y divide-border">
        {questions.map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="scroll-mt-20 py-8 first:pt-0 last:pb-0"
          >
            <h2 className="font-serif text-[20px] font-bold text-foreground leading-snug mb-3.5">
              {item.question}
            </h2>

            {item.blocks.map((block, idx) => {
              if (block.type === "paragraph") {
                return (
                  <p
                    key={idx}
                    className="text-[16px] leading-[1.7] text-foreground/90 mb-3.5"
                  >
                    {block.text}
                  </p>
                );
              }

              if (block.type === "bullets") {
                return (
                  <ul
                    key={idx}
                    className="list-disc pl-6 space-y-2 text-[16px] leading-[1.7] text-foreground/90 my-3.5"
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
                  className="bg-code-bg border border-border rounded-lg p-4 text-[13.5px] leading-[1.55] font-mono text-code-foreground overflow-x-auto my-4"
                >
                  <code>{block.code}</code>
                </pre>
              );
            })}
          </section>
        ))}
      </div>
    </article>
  );
}
