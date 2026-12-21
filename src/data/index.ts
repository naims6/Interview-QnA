import { htmlTopic } from "./html";
import { cssTopic } from "./css";
import { javascriptTopic } from "./javascript";
import { TechSection, TechTopic } from "./types";

export type { AnswerBlock, QuestionItem, TechSection, TechTopic } from "./types";
export { htmlTopic } from "./html";
export { cssTopic } from "./css";
export { javascriptTopic } from "./javascript";

export const TECH_TOPICS: TechTopic[] = [
  htmlTopic,
  cssTopic,
  javascriptTopic,
];

export function getTopicBySlug(slug: string): TechTopic | undefined {
  return TECH_TOPICS.find((topic) => topic.slug === slug);
}

export function getSectionBySlug(
  topic: TechTopic,
  sectionSlug: string
): TechSection | undefined {
  return topic.sections?.find((section) => section.slug === sectionSlug);
}

export function getTopicQuestionCount(topic: TechTopic): number {
  if (topic.sections) {
    return topic.sections.reduce(
      (total, section) => total + section.questions.length,
      0
    );
  }
  return topic.questions?.length ?? 0;
}
