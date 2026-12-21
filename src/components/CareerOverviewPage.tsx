import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import {
  CareerTrack,
  getTopicQuestionCount,
  getTopicsForTrack,
} from "@/data";

interface CareerOverviewPageProps {
  track: CareerTrack;
}

export function CareerOverviewPage({ track }: CareerOverviewPageProps) {
  const topics = getTopicsForTrack(track.id);

  return (
    <article>
      <Breadcrumb
        currentLabel={track.label}
        rightText={`${topics.length} ${
          topics.length === 1 ? "Technology" : "Technologies"
        }`}
      />

      <h1 className="font-serif text-[28px] font-bold text-[#404040] mb-4 leading-tight">
        {track.label} Interview Q&amp;A
      </h1>

      <p className="text-[16px] leading-[1.65] text-[#404040] mb-8">
        {track.description}
      </p>

      <h2 className="font-serif text-[22px] font-bold text-[#404040] mb-4">
        Technologies
      </h2>

      <ul className="list-disc pl-6 space-y-2.5 text-[16px] leading-[1.6] text-[#404040]">
        {topics.map((topic) => {
          const count = getTopicQuestionCount(topic);
          return (
            <li key={topic.slug}>
              <Link
                href={`/${track.id}/${topic.slug}`}
                className="text-[#2980b9] hover:text-[#3091d1] hover:underline font-bold"
              >
                {topic.name}
              </Link>{" "}
              <span className="text-[#666]">
                — {count}{" "}
                {count === 1 ? "interview question" : "interview questions"}
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
