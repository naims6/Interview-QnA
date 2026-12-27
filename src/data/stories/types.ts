export type StoryCategory =
  | "Web Foundations"
  | "Frontend & UI"
  | "Languages & Runtimes"
  | "DevOps & Cloud"
  | "Databases"
  | "Developer Tools";

export type StoryStatus = "published" | "coming-soon";

export interface StoryMilestone {
  year: string;
  title: string;
  description: string;
}

export interface StoryChapter {
  id: string;
  heading: string;
  paragraphs: string[];
  highlight?: string;
}

export interface TechStory {
  slug: string;
  name: string;
  year: number;
  category: StoryCategory;
  status: StoryStatus;
  tagline: string;
  creators: string[];
  origin: string;
  originalName?: string;
  problemSolved: string;
  readingTimeMinutes?: number;
  relatedPracticeHref?: string;
  relatedPracticeLabel?: string;
  chapters?: StoryChapter[];
  milestones?: StoryMilestone[];
  initialViews: number;
  initialLoves: number;
  initialComments: StoryComment[];
}

export interface StoryComment {
  id: string;
  storySlug: string;
  authorId: string;
  authorName: string;
  content: string;
  createdAt: string;
}

export interface StoryEngagementState {
  views: number;
  loves: number;
  isLoved: boolean;
  comments: StoryComment[];
}
