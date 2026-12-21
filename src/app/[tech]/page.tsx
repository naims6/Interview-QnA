import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/Breadcrumb";
import { getTopicBySlug, TECH_TOPICS } from "@/data/questions";

export function generateStaticParams() {
  return TECH_TOPICS.map((topic) => ({ tech: topic.slug }));
}

export default async function TechPage({
  params,
}: {
  params: Promise<{ tech: string }>;
}) {
  const { tech } = await params;
  const topic = getTopicBySlug(tech);

  if (!topic) {
    notFound();
  }

  return (
    <article>
      <Breadcrumb
        currentLabel={topic.name}
        rightText={`${topic.questions.length} Questions`}
      />

      <h1 className="font-serif text-[28px] font-bold text-[#404040] mb-4 leading-tight">
        {topic.name} Interview Q&amp;A
      </h1>

      <p className="text-[16px] leading-[1.65] text-[#404040] mb-8">
        {topic.description}
      </p>

      <div className="space-y-9">
        {topic.questions.map((item) => (
          <section key={item.id} id={item.id}>
            <h2 className="font-serif text-[21px] font-bold text-[#404040] mb-3 leading-snug">
              {item.question}
            </h2>

            {item.answer.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[16px] leading-[1.65] text-[#404040] mb-3"
              >
                {paragraph}
              </p>
            ))}

            {item.bullets && item.bullets.length > 0 && (
              <ul className="list-disc pl-6 space-y-2 text-[16px] leading-[1.65] text-[#404040] my-3">
                {item.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            )}

            {item.code && (
              <pre className="bg-[#f3f6f6] border border-[#e1e4e5] p-4 text-[13.5px] leading-[1.5] font-mono text-[#333333] overflow-x-auto my-4">
                <code>{item.code}</code>
              </pre>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
