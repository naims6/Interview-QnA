export type AnswerBlock =
  | { type: "paragraph"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "code"; code: string };

export interface QuestionItem {
  id: string;
  question: string;
  blocks: AnswerBlock[];
}

export interface TechSection {
  slug: string;
  name: string;
  description: string;
  questions: QuestionItem[];
}

export interface TechTopic {
  slug: string;
  name: string;
  aliases: string[];
  description: string;
  questions?: QuestionItem[];
  sections?: TechSection[];
}
