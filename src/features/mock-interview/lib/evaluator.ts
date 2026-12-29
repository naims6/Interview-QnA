import type {
  AnswerEntry,
  InterviewConfig,
  InterviewQuestion,
  InterviewReport,
  PillarScore,
  QuestionEvaluation,
} from "../types";

const HISTORY_STORAGE_KEY = "mock-interview-history-v1";

const FILLER_WORDS = [
  "um",
  "uh",
  "like",
  "basically",
  "actually",
  "literally",
  "you know",
  "sort of",
  "kind of",
];

const STRUCTURE_MARKERS = [
  "first",
  "second",
  "finally",
  "because",
  "therefore",
  "trade-off",
  "tradeoff",
  "however",
  "for example",
  "for instance",
  "specifically",
  "instead",
  "depends",
  "edge case",
  "complexity",
];

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function countMatches(text: string, terms: string[]): string[] {
  const lower = text.toLowerCase();
  return terms.filter((term) => lower.includes(term.toLowerCase()));
}

function evaluateSingleQuestion(
  question: InterviewQuestion,
  entry: AnswerEntry | undefined
): QuestionEvaluation {
  const answerText = entry?.answerText?.trim() ?? "";
  const words = countWords(answerText);

  if (words === 0) {
    return {
      questionId: question.id,
      questionPrompt: question.prompt,
      topic: question.topic,
      answerText: "",
      score: 25,
      matchedConcepts: [],
      missedConcepts: question.expectedConcepts,
      idealHighlights: question.idealHighlights,
      feedback:
        "No spoken or typed response was recorded for this question before moving on.",
      improvementTip: `Aim for a structured 45–90 second answer covering: ${question.expectedConcepts
        .slice(0, 4)
        .join(", ")}.`,
    };
  }

  const matchedConcepts = countMatches(answerText, question.expectedConcepts);
  const missedConcepts = question.expectedConcepts.filter(
    (c) => !matchedConcepts.includes(c)
  );
  const structureHits = countMatches(answerText, STRUCTURE_MARKERS);

  const conceptRatio =
    question.expectedConcepts.length > 0
      ? matchedConcepts.length / question.expectedConcepts.length
      : 0.5;

  const lengthScore =
    words >= 65 ? 25 : words >= 35 ? 20 : words >= 15 ? 13 : 6;
  const conceptScore = conceptRatio * 55;
  const structureScore = Math.min(20, structureHits.length * 5 + 5);

  const score = clamp(lengthScore + conceptScore + structureScore, 30, 98);

  const feedbackParts: string[] = [];
  if (matchedConcepts.length >= 3) {
    feedbackParts.push(
      `Strong coverage of core concepts (${matchedConcepts.slice(0, 4).join(", ")}).`
    );
  } else if (matchedConcepts.length > 0) {
    feedbackParts.push(
      `Touched on ${matchedConcepts.join(", ")}, but left several deeper details unexplored.`
    );
  } else {
    feedbackParts.push(
      "Your response stayed high-level and missed key technical terminology expected for this topic."
    );
  }

  if (words < 30) {
    feedbackParts.push("The answer was quite brief—expanding with concrete examples would help.");
  } else if (structureHits.length >= 2) {
    feedbackParts.push("Clear reasoning flow with explicit trade-offs or examples.");
  }

  const improvementTip =
    missedConcepts.length > 0
      ? `Strengthen depth by explicitly discussing ${missedConcepts
          .slice(0, 3)
          .join(", ")} and walking through a real-world trade-off.`
      : "Great technical coverage—sharpen conciseness by leading with the core takeaway first.";

  return {
    questionId: question.id,
    questionPrompt: question.prompt,
    topic: question.topic,
    answerText,
    score,
    matchedConcepts,
    missedConcepts,
    idealHighlights: question.idealHighlights,
    feedback: feedbackParts.join(" "),
    improvementTip,
  };
}

export function evaluateInterview(
  config: InterviewConfig,
  questions: InterviewQuestion[],
  entries: AnswerEntry[],
  durationUsedSeconds: number
): InterviewReport {
  const entryMap = new Map(entries.map((e) => [e.questionId, e]));
  const questionEvaluations = questions.map((q) =>
    evaluateSingleQuestion(q, entryMap.get(q.id))
  );

  const answeredEntries = entries.filter((e) => countWords(e.answerText) > 0);
  const completionRate =
    questions.length > 0 ? answeredEntries.length / questions.length : 0;

  const allText = answeredEntries.map((e) => e.answerText).join(" ");
  const totalWords = countWords(allText);
  const avgWords =
    answeredEntries.length > 0 ? totalWords / answeredEntries.length : 0;

  const fillerMatches = countMatches(allText, FILLER_WORDS);
  const structureMatches = countMatches(allText, STRUCTURE_MARKERS);

  const avgKnowledge =
    questionEvaluations.reduce((acc, q) => acc + q.score, 0) /
    Math.max(1, questionEvaluations.length);

  // 1. Speaking & Communication
  const speakingScore = clamp(
    55 +
      Math.min(25, avgWords * 0.35) +
      Math.min(15, structureMatches.length * 3) -
      fillerMatches.length * 2.5,
    30,
    97
  );

  // 2. Deep Knowledge
  const knowledgeScore = clamp(avgKnowledge, 28, 98);

  // 3. Problem Solving & Performance
  const performanceScore = clamp(
    completionRate * 50 +
      Math.min(30, structureMatches.length * 5) +
      avgKnowledge * 0.2,
    30,
    96
  );

  // 4. Confidence & Presence
  const confidenceScore = clamp(
    40 +
      completionRate * 38 +
      (avgWords >= 40 ? 15 : avgWords >= 20 ? 8 : 0) -
      fillerMatches.length * 2,
    32,
    96
  );

  const pillars: PillarScore[] = [
    {
      id: "speaking",
      label: "Speaking & Communication",
      score: speakingScore,
      summary:
        avgWords >= 45
          ? "Articulate pacing with clear explanations; keep trimming filler phrases."
          : "Answers were concise—try elaborating with a clear beginning, middle, and outcome.",
    },
    {
      id: "knowledge",
      label: "Deep Technical Knowledge",
      score: knowledgeScore,
      summary:
        knowledgeScore >= 75
          ? "Demonstrated solid grasp of underlying mechanisms and production concepts."
          : "Core fundamentals are present, but deeper internals and edge cases need reinforcement.",
    },
    {
      id: "performance",
      label: "Problem Solving & Performance",
      score: performanceScore,
      summary:
        structureMatches.length >= 3
          ? "Structured reasoning with good use of trade-offs and concrete examples."
          : "Use explicit frameworks (e.g., constraints → approach → trade-offs or STAR).",
    },
    {
      id: "confidence",
      label: "Confidence & Presence",
      score: confidenceScore,
      summary:
        completionRate >= 0.85
          ? "Steady composure across the session with consistent question completion."
          : "Completing every prompt—even with a high-level approach—improves interview presence.",
    },
  ];

  const overallScore = clamp(
    speakingScore * 0.25 +
      knowledgeScore * 0.35 +
      performanceScore * 0.25 +
      confidenceScore * 0.15
  );

  const verdict: InterviewReport["verdict"] =
    overallScore >= 82
      ? "Strong Hire Signal"
      : overallScore >= 68
        ? "Hire Signal"
        : overallScore >= 52
          ? "Borderline — Needs Polish"
          : "Needs More Practice";

  const strengths: string[] = [];
  if (completionRate >= 0.8) {
    strengths.push(
      `Completed ${answeredEntries.length} of ${questions.length} prompts within your ${config.duration}-minute session.`
    );
  }
  if (knowledgeScore >= 70) {
    strengths.push(
      "Connected answers to real engineering concepts rather than staying purely abstract."
    );
  }
  if (structureMatches.length >= 2) {
    strengths.push(
      "Used structured signposting (trade-offs, examples, and step-by-step reasoning)."
    );
  }
  if (fillerMatches.length <= 2 && totalWords > 30) {
    strengths.push("Maintained clean verbal delivery with minimal filler words.");
  }
  if (strengths.length === 0) {
    strengths.push(
      "Showed willingness to engage with challenging prompts under timed conditions."
    );
  }

  const improvements: string[] = [];
  const allMissed = questionEvaluations.flatMap((q) => q.missedConcepts);
  if (allMissed.length > 0) {
    const uniqueMissed = Array.from(new Set(allMissed)).slice(0, 5);
    improvements.push(
      `Deepen technical vocabulary around: ${uniqueMissed.join(", ")}.`
    );
  }
  if (avgWords < 40) {
    improvements.push(
      "Expand answers to ~60–100 words: state your direct answer first, then back it up with an example and trade-offs."
    );
  }
  if (fillerMatches.length > 2) {
    improvements.push(
      `Reduce filler words (${Array.from(new Set(fillerMatches)).slice(0, 3).join(", ")}) by pausing briefly before answering.`
    );
  }
  if (completionRate < 1) {
    improvements.push(
      "Ensure every question receives at least a structured outline before moving on."
    );
  }
  if (improvements.length === 0) {
    improvements.push(
      "Challenge yourself with the Bar Raiser persona and Senior-level follow-ups to push past 90+."
    );
  }

  return {
    id: `report-${Date.now()}`,
    createdAt: new Date().toISOString(),
    config,
    durationUsedSeconds,
    overallScore,
    verdict,
    pillars,
    strengths,
    improvements,
    questionEvaluations,
  };
}

const EMPTY_REPORTS: InterviewReport[] = [];
let cachedRawHistory: string | null | undefined;
let cachedParsedHistory: InterviewReport[] = EMPTY_REPORTS;
const historyListeners = new Set<() => void>();

function notifyHistoryListeners(): void {
  cachedRawHistory = undefined;
  historyListeners.forEach((listener) => listener());
}

export function saveReportToHistory(report: InterviewReport): void {
  if (typeof window === "undefined") return;
  try {
    const existing = loadReportHistory();
    const updated = [report, ...existing.filter((r) => r.id !== report.id)].slice(
      0,
      8
    );
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updated));
    notifyHistoryListeners();
  } catch {
    // Ignore storage quota errors
  }
}

export function loadReportHistory(): InterviewReport[] {
  if (typeof window === "undefined") return EMPTY_REPORTS;
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (raw === cachedRawHistory) {
      return cachedParsedHistory;
    }
    cachedRawHistory = raw;
    if (!raw) {
      cachedParsedHistory = EMPTY_REPORTS;
      return cachedParsedHistory;
    }
    const parsed = JSON.parse(raw);
    cachedParsedHistory = Array.isArray(parsed) ? parsed : EMPTY_REPORTS;
    return cachedParsedHistory;
  } catch {
    return EMPTY_REPORTS;
  }
}

export function deleteReportFromHistory(id: string): InterviewReport[] {
  if (typeof window === "undefined") return EMPTY_REPORTS;
  try {
    const next = loadReportHistory().filter((r) => r.id !== id);
    window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    notifyHistoryListeners();
    return next;
  } catch {
    return EMPTY_REPORTS;
  }
}

export function subscribeReportHistory(listener: () => void): () => void {
  historyListeners.add(listener);
  if (typeof window !== "undefined") {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === HISTORY_STORAGE_KEY) {
        notifyHistoryListeners();
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => {
      historyListeners.delete(listener);
      window.removeEventListener("storage", handleStorage);
    };
  }
  return () => {
    historyListeners.delete(listener);
  };
}

export function getReportHistoryServerSnapshot(): InterviewReport[] {
  return EMPTY_REPORTS;
}
