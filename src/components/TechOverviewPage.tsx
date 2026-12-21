import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { getTopicQuestionCount, getTrackById, TechTopic } from "@/data";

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

      <h1 className="font-serif text-[28px] font-bold text-[#404040] mb-4 leading-tight">
        {topic.name} Interview Q&amp;A
      </h1>

      <p className="text-[16px] leading-[1.65] text-[#404040] mb-8">
        {topic.description}
      </p>

      <h2 className="font-serif text-[22px] font-bold text-[#404040] mb-4">
        Sections
      </h2>

      <div className="space-y-6">
        {sections.map((section, idx) => (
          <section
            key={section.slug}
            className="border-b border-[#e1e4e5] pb-5 last:border-b-0"
          >
            <h3 className="font-serif text-[19px] font-bold text-[#404040] mb-1.5">
              <Link
                href={`/${track.id}/${topic.slug}/${section.slug}`}
                className="text-[#2980b9] hover:text-[#3091d1] hover:underline"
              >
                Section {idx + 1}: {section.name}
              </Link>{" "}
              <span className="text-[14px] font-sans font-normal text-[#666]">
                ({section.questions.length} questions)
              </span>
            </h3>
            <p className="text-[15.5px] leading-[1.6] text-[#404040]">
              {section.description}
            </p>
          </section>
        ))}
      </div>
    </article>
  );
}
