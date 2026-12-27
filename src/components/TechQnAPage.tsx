import { Breadcrumb, BreadcrumbItem } from "@/components/Breadcrumb";
import { QuestionItem } from "@/data";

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

      <h1 className="font-serif text-[28px] font-bold text-foreground mb-4 leading-tight">
        {title}
      </h1>

      <p className="text-[16px] leading-[1.65] text-foreground mb-8">
        {description}
      </p>

      <div className="divide-y divide-border">
        {questions.map((item) => (
          <section
            key={item.id}
            id={item.id}
            className="py-8 first:pt-0 last:pb-0"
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
