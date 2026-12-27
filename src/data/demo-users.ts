export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: string;
  avatarUrl?: string;
}

export type PublicUser = Omit<DemoUser, "password">;

export const DEMO_USERS: DemoUser[] = [
  {
    id: "demo-1",
    name: "Alex Mercer",
    email: "demo@interviewqna.dev",
    password: "demo1234",
    role: "Fullstack Candidate",
  },
  {
    id: "demo-2",
    name: "Samira Khan",
    email: "samira@interviewqna.dev",
    password: "samira1234",
    role: "AI Engineer",
  },
];
