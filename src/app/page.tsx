import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { getTopicQuestionCount, TECH_TOPICS } from "@/data";

export default function HomePage() {
  return (
    <article>
      <Breadcrumb
        currentLabel="Welcome to Interview QnA"
        rightText={`${TECH_TOPICS.length} Technologies`}
      />

      <h1 className="font-serif text-[28px] font-bold text-[#404040] mb-6 leading-tight">
        Welcome to Interview QnA
      </h1>

      <p className="text-[16px] leading-[1.65] text-[#404040] mb-4">
        A simple, focused interview preparation reference. Use the search bar in
        the left sidebar to filter technologies by name (such as{" "}
        <code className="bg-[#f3f6f6] border border-[#e1e4e5] px-1.5 py-0.5 text-[13.5px] font-mono text-[#e74c3c]">
          html
        </code>
        ,{" "}
        <code className="bg-[#f3f6f6] border border-[#e1e4e5] px-1.5 py-0.5 text-[13.5px] font-mono text-[#e74c3c]">
          css
        </code>
        , or{" "}
        <code className="bg-[#f3f6f6] border border-[#e1e4e5] px-1.5 py-0.5 text-[13.5px] font-mono text-[#e74c3c]">
          js
        </code>
        ), or select a topic directly below.
      </p>

      <h2 className="font-serif text-[22px] font-bold text-[#404040] mt-9 mb-4">
        Available Technologies
      </h2>

      <ul className="list-disc pl-6 space-y-2.5 text-[16px] leading-[1.6] text-[#404040]">
        {TECH_TOPICS.map((topic) => (
          <li key={topic.slug}>
            <Link
              href={`/${topic.slug}`}
              className="text-[#2980b9] hover:text-[#3091d1] hover:underline font-bold"
            >
              {topic.name}
            </Link>{" "}
            <span className="text-[#666]">
              — {getTopicQuestionCount(topic)} interview questions
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}
