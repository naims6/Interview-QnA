import Link from "next/link";
import { Breadcrumb } from "@/features/interview-prep/components/Breadcrumb";
import { getTopicQuestionCount, getTrackById, TechTopic } from "@/features/interview-prep/data";

interface TechOverviewPageProps {
  topic: TechTopic;
}

export function TechOverviewPage({ topic }: TechOverviewPageProps) {
  const track = getTrackById(topic.track);
  const sections = topic.sections ?? [];
  const totalQuestions = getTopicQuestionCount(topic);

  return (
    <article>
      <Breadcrumb
        currentLabel={topic.name}
        parents={[{ label: track.label, href: `/${track.id}` }]}
        rightText={`${totalQuestions} Questions`}
      />

      <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground mb-4">
        {topic.name} Interview Q&amp;A
      </h1>

      <p className="text-[16px] leading-[1.65] text-foreground mb-8">
        {topic.description}
      </p>

      <h2 className="font-serif text-[22px] font-bold text-foreground mb-4">
        Sections
      </h2>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <section
            key={section.slug}
            className="border-b border-border pb-5 last:border-b-0"
          >
            <h3 className="font-serif text-[19px] font-bold text-foreground mb-1.5">
              <Link
                href={`/${track.id}/${topic.slug}/${section.slug}`}
                className="text-primary hover:text-primary-hover hover:underline"
              >
                Section {idx + 1}: {section.name}
              </Link>{" "}
              <span className="text-[14px] font-sans font-normal text-muted-foreground">
                ({section.questions.length} questions)
              </span>
            </h3>
            <p className="text-[15.5px] leading-[1.6] text-foreground">
              {section.description}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
