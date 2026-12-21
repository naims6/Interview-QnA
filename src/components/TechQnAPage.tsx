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

      <div className="space-y-9">
        {questions.map((item) => (
          <section key={item.id} id={item.id}>
            <h2 className="font-serif text-[21px] font-bold text-foreground mb-3 leading-snug">
              {item.question}
            </h2>

            {item.blocks.map((block, idx) => {
              if (block.type === "paragraph") {
                return (
                  <p
                    key={idx}
                    className="text-[16px] leading-[1.65] text-foreground mb-3"
                  >
                    {block.text}
                  </p>
                );
              }

              if (block.type === "bullets") {
                return (
                  <ul
                    key={idx}
                    className="list-disc pl-6 space-y-2 text-[16px] leading-[1.65] text-foreground my-3"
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
                  className="bg-code-bg border border-border p-4 text-[13.5px] leading-[1.5] font-mono text-code-foreground overflow-x-auto my-4"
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
