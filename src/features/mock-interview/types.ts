export type InterviewDuration = 10 | 15 | 20 | 30;

export type InterviewTrack =
  | "frontend"
  | "backend"
  | "fullstack"
  | "system-design"
  | "dsa"
  | "behavioral";

export type ExperienceLevel = "junior" | "mid" | "senior";

export type InterviewerPersona = "mentor" | "standard" | "bar-raiser";

export type InterviewStage = "setup" | "lobby" | "room" | "report";

export interface InterviewConfig {
  duration: InterviewDuration;
  track: InterviewTrack;
  focusPrompt: string;
  level: ExperienceLevel;
  persona: InterviewerPersona;
}

export interface InterviewQuestion {
  id: string;
  track: InterviewTrack;
  topic: string;
  level: ExperienceLevel;
  prompt: string;
  followUp: string;
  expectedConcepts: string[];
  idealHighlights: string[];
}

export interface AnswerEntry {
  questionId: string;
  questionPrompt: string;
  topic: string;
  answerText: string;
  timeSpentSeconds: number;
  usedFollowUp: boolean;
}

export interface QuestionEvaluation {
  questionId: string;
  questionPrompt: string;
  topic: string;
  answerText: string;
  score: number;
  matchedConcepts: string[];
  missedConcepts: string[];
  idealHighlights: string[];
  feedback: string;
  improvementTip: string;
}

export interface PillarScore {
  id: "speaking" | "knowledge" | "performance" | "confidence";
  label: string;
  score: number;
  summary: string;
}

export interface InterviewReport {
  id: string;
  createdAt: string;
  config: InterviewConfig;
  durationUsedSeconds: number;
  overallScore: number;
  verdict:
    | "Strong Hire Signal"
    | "Hire Signal"
    | "Borderline — Needs Polish"
    | "Needs More Practice";
  pillars: PillarScore[];
  strengths: string[];
  improvements: string[];
  questionEvaluations: QuestionEvaluation[];
}
