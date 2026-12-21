import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { cssTopic, getTopicQuestionCount } from "@/data";

export const metadata: Metadata = {
  title: "CSS | Interview QnA",
  description: cssTopic.description,
};

export default function CssPage() {
  const sections = cssTopic.sections ?? [];
  const totalQuestions = getTopicQuestionCount(cssTopic);

  return (
    <article>
      <Breadcrumb
        currentLabel={cssTopic.name}
        rightText={`${totalQuestions} Questions`}
      />

      <h1 className="font-serif text-[28px] font-bold text-[#404040] mb-4 leading-tight">
        CSS Interview Q&amp;A
      </h1>

      <p className="text-[16px] leading-[1.65] text-[#404040] mb-8">
        {cssTopic.description}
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
                href={`/css/${section.slug}`}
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
