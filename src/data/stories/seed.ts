import type { StoryCategory, TechStory } from "./types";

export const STORY_CATEGORIES: StoryCategory[] = [
  "Web Foundations",
  "Frontend & UI",
  "Languages & Runtimes",
  "DevOps & Cloud",
  "Databases",
  "Developer Tools",
];

export const TECH_STORIES: TechStory[] = [
  {
    slug: "html",
    name: "HTML",
    year: 1991,
    category: "Web Foundations",
    status: "published",
    tagline:
      "Born inside a Swiss physics lab so scientists wouldn't lose track of each other's papers.",
    creators: ["Tim Berners-Lee"],
    origin: "CERN, Geneva",
    originalName: "HTML Tags (18 elements)",
    problemSolved:
      "Sharing and linking research documents across incompatible computers without custom software.",
    readingTimeMinutes: 4,
    relatedPracticeHref: "/fullstack/html",
    relatedPracticeLabel: "Practice HTML Interview Questions",
    initialViews: 1240,
    initialLoves: 186,
    initialComments: [
      {
        id: "html-c1",
        storySlug: "html",
        authorId: "demo-1",
        authorName: "Tariq Hasan",
        content:
          "Wild to think the first spec only had 18 tags and most of them (like <p>, <a>, <h1>) are still what we write every day.",
        createdAt: "2026-11-12T10:20:00.000Z",
      },
    ],
    chapters: [
      {
        id: "why",
        heading: "Why It Was Needed",
        paragraphs: [
          "In the late 1980s, CERN was a crossroads for thousands of visiting physicists from universities around the world. Each team arrived with different computers, operating systems, and word processors. A paper written on one machine was often unreadable on another, and finding related work meant asking around in hallways or digging through unconnected network folders.",
          "Tim Berners-Lee, a British software engineer working as a contractor at CERN, kept seeing brilliant research get lost simply because there was no universal way to connect documents across machines.",
        ],
      },
      {
        id: "who",
        heading: "Who Made It",
        paragraphs: [
          "Back in 1980, Berners-Lee had built a personal hypertext notebook called ENQUIRE to remember who worked on which project at CERN. Nearly a decade later, in March 1989, he wrote a proposal titled 'Information Management: A Proposal'—a quiet document his manager famously marked 'Vague, but exciting.'",
          "With colleague Robert Cailliau, Berners-Lee turned that proposal into the World Wide Web. HTML (HyperText Markup Language) was one of its three foundational pieces, alongside HTTP and URLs.",
        ],
      },
      {
        id: "how",
        heading: "How It Was Built",
        paragraphs: [
          "Rather than inventing a complex binary file format, Berners-Lee borrowed syntax from SGML (Standard Generalized Markup Language), which CERN already used for technical manuals. He stripped it down to the bare essentials: plain text wrapped in angle-bracket tags.",
          "In late 1991, he published an informal document called 'HTML Tags' describing just 18 elements—including headings, paragraphs, lists, and the anchor tag <a> that turned static text into clickable links across the internet. He wrote the first browser and editor on a NeXTcube workstation, and in 1993 CERN placed the Web's core technology into the public domain so anyone could build on it royalty-free.",
        ],
        highlight:
          "11 of the original 18 tags from 1991—including <h1>, <p>, <ul>, <li>, and <a>—are still part of modern HTML.",
      },
      {
        id: "legacy",
        heading: "Legacy & Impact",
        paragraphs: [
          "Because HTML was plain text and forgiving of small mistakes, anyone with a text editor could publish a page. That low barrier turned an academic document-sharing tool into the open web.",
          "Even as frameworks compile components and browsers run full applications, every pixel on the web still lands inside an HTML document.",
        ],
      },
    ],
    milestones: [
      {
        year: "1989",
        title: "The CERN Proposal",
        description:
          "Tim Berners-Lee drafts 'Information Management: A Proposal', pitching a global hypertext system.",
      },
      {
        year: "1991",
        title: "HTML Tags Published",
        description:
          "First public description of HTML with 18 tags, including <a> for hypertext links.",
      },
      {
        year: "1995",
        title: "HTML 2.0 Standard",
        description:
          "The IETF formalizes HTML 2.0, adding forms and standardizing early web pages.",
      },
      {
        year: "2014",
        title: "HTML5 Recommendation",
        description:
          "W3C finalizes HTML5 with native <video>, <audio>, <canvas>, and semantic landmarks.",
      },
    ],
  },
  {
    slug: "css",
    name: "CSS",
    year: 1996,
    category: "Web Foundations",
    status: "published",
    tagline:
      "Created to rescue HTML from becoming a messy soup of <font> tags and layout tables.",
    creators: ["Håkon Wium Lie", "Bert Bos"],
    origin: "CERN / W3C",
    originalName: "Cascading HTML Style Sheets (CHSS)",
    problemSolved:
      "Separating visual presentation (fonts, colors, layout) from document structure.",
    readingTimeMinutes: 4,
    relatedPracticeHref: "/fullstack/css",
    relatedPracticeLabel: "Practice CSS Interview Questions",
    initialViews: 980,
    initialLoves: 142,
    initialComments: [
      {
        id: "css-c1",
        storySlug: "css",
        authorId: "demo-2",
        authorName: "Nadia Rahman",
        content:
          "The 'cascade' part makes so much more sense once you know it was designed so both authors and users could have a say in how a page renders.",
        createdAt: "2026-11-18T14:05:00.000Z",
      },
    ],
    chapters: [
      {
        id: "why",
        heading: "Why It Was Needed",
        paragraphs: [
          "By 1994, the web was exploding in popularity, and designers wanted pages that looked like magazines rather than plain academic memos. Browser vendors responded by inventing presentational HTML tags like <font>, <center>, and <bgcolor>.",
          "HTML was rapidly losing its meaning. Pages were stuffed with nested <table> layouts and spacer GIFs just to align a sidebar. If you wanted to change the font across a 100-page site, you had to edit every file by hand—and screen readers had no idea what was content versus decoration.",
        ],
      },
      {
        id: "who",
        heading: "Who Made It",
        paragraphs: [
          "Håkon Wium Lie, who had studied visual design at MIT Media Lab and joined CERN in 1994, saw the clash firsthand. Just days before the Mosaic Netscape browser launched, Lie published a proposal for 'Cascading HTML Style Sheets.'",
          "Soon after, he teamed up with Bert Bos, a Dutch computer scientist who was already building a style sheet language for his own browser called Argo. Together at the newly formed W3C, they merged the best ideas from both proposals.",
        ],
      },
      {
        id: "how",
        heading: "How It Was Built",
        paragraphs: [
          "Style sheets existed before the web, but Lie and Bos introduced a crucial twist: the cascade. Instead of one rigid stylesheet winning everything, multiple stylesheets—from the browser, the page author, and even the reader—could combine cleanly according to specificity and priority rules.",
          "W3C published CSS Level 1 in December 1996. Early browser support was notoriously inconsistent—Internet Explorer 3, IE 4, and Netscape 4 interpreted box sizes differently, leading to years of 'clearfix' hacks and CSS resets before standards alignment and modern engines arrived.",
        ],
        highlight:
          "The 'Cascade' was designed as a negotiation between the author's design and the user's accessibility preferences.",
      },
      {
        id: "legacy",
        heading: "Legacy & Impact",
        paragraphs: [
          "CSS kept HTML semantic and clean while evolving into a full layout engine. Features that once took brittle hacks—responsive grids, custom properties, container queries, and hardware-accelerated transitions—are now native to every browser.",
        ],
      },
    ],
    milestones: [
      {
        year: "1994",
        title: "CHSS Proposal",
        description:
          "Håkon Wium Lie proposes Cascading HTML Style Sheets while working at CERN.",
      },
      {
        year: "1996",
        title: "CSS Level 1",
        description:
          "W3C publishes the first official CSS specification with selectors, fonts, colors, and the box model.",
      },
      {
        year: "2011",
        title: "CSS 2.1 & Responsive Web",
        description:
          "Media queries and CSS 2.1 stabilize cross-browser rendering for mobile screens.",
      },
      {
        year: "2017",
        title: "Flexbox & CSS Grid Era",
        description:
          "Two-dimensional layout lands across all major browsers, ending table and float hacks.",
      },
    ],
  },
  {
    slug: "git",
    name: "Git",
    year: 2005,
    category: "Developer Tools",
    status: "published",
    tagline:
      "Written in 10 days out of sheer frustration after the Linux kernel lost its version control tool.",
    creators: ["Linus Torvalds"],
    origin: "Linux Kernel Community",
    originalName: "git ('the stupid content tracker')",
    problemSolved:
      "Fast, distributed, cryptographically verified version control for thousands of parallel contributors.",
    readingTimeMinutes: 5,
    initialViews: 1620,
    initialLoves: 254,
    initialComments: [
      {
        id: "git-c1",
        storySlug: "git",
        authorId: "demo-1",
        authorName: "Tariq Hasan",
        content:
          "Knowing that Linus built the core of Git in ~10 days because BitKeeper pulled the free license makes every merge conflict feel slightly more dramatic.",
        createdAt: "2026-12-01T09:15:00.000Z",
      },
    ],
    chapters: [
      {
        id: "why",
        heading: "Why It Was Needed",
        paragraphs: [
          "Until 2002, Linux kernel maintainers coordinated thousands of patches over email tarballs. From 2002 to 2005, they used a proprietary distributed system called BitKeeper, whose company granted a free license to open-source developers.",
          "In April 2005, relations broke down after a developer attempted to reverse-engineer BitKeeper's protocol, and BitMover revoked the free license. Overnight, the world's largest open-source project needed a new version control system—and existing open-source tools like CVS and Subversion were centralized and far too slow for the kernel's scale.",
        ],
      },
      {
        id: "who",
        heading: "Who Made It",
        paragraphs: [
          "Linus Torvalds, the creator of Linux, stepped back from kernel work to solve the tooling crisis himself. He had strict, non-negotiable criteria: it had to be distributed, handle patching in seconds rather than minutes, guarantee data integrity against silent corruption, and make branching cheap.",
        ],
      },
      {
        id: "how",
        heading: "How It Was Built",
        paragraphs: [
          "Torvalds began coding on April 3, 2005. Instead of tracking file diffs like older systems, he modeled Git as a content-addressable filesystem—a directed acyclic graph of snapshots identified by SHA-1 hashes. Every commit, tree, and file blob was hashed and immutable.",
          "Within four days, Git was self-hosting its own source code. Within two weeks, Torvalds used it to merge kernel patches, and shortly after handed day-to-day maintenance over to Junio Hamano, who shaped Git into the developer-friendly tool people know today.",
        ],
        highlight:
          "Git became self-hosting—tracking its own source code—just 4 days after Linus Torvalds wrote the first line.",
      },
      {
        id: "legacy",
        heading: "Legacy & Impact",
        paragraphs: [
          "Git didn't just save Linux development; it reshaped how all software is built. Cheap local branching enabled pull-request workflows, code review culture, and platforms like GitHub and GitLab.",
        ],
      },
    ],
    milestones: [
      {
        year: "Apr 3, 2005",
        title: "Development Begins",
        description:
          "Linus Torvalds starts writing Git after BitKeeper revokes its free Linux license.",
      },
      {
        year: "Apr 7, 2005",
        title: "Self-Hosting",
        description:
          "Git tracks its own repository for the first time, just four days in.",
      },
      {
        year: "Jul 2005",
        title: "Junio Hamano Takes Over",
        description:
          "Torvalds hands maintainership to Junio Hamano, who leads Git 1.0 and beyond.",
      },
      {
        year: "2008",
        title: "GitHub Launches",
        description:
          "Social coding around Git repositories turns distributed version control into the industry default.",
      },
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    year: 1995,
    category: "Languages & Runtimes",
    status: "coming-soon",
    tagline:
      "Story is coming soon — how a 10-day prototype became the language of the web.",
    creators: ["Brendan Eich"],
    origin: "Netscape Communications",
    originalName: "Mocha → LiveScript",
    problemSolved:
      "Adding lightweight, client-side interactivity directly inside web browsers.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
  {
    slug: "python",
    name: "Python",
    year: 1991,
    category: "Languages & Runtimes",
    status: "coming-soon",
    tagline:
      "Story is coming soon — a Christmas-break side project named after Monty Python.",
    creators: ["Guido van Rossum"],
    origin: "CWI, Amsterdam",
    problemSolved:
      "Bridging the gap between shell scripting and C with clean, readable syntax.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    year: 2012,
    category: "Languages & Runtimes",
    status: "coming-soon",
    tagline:
      "Story is coming soon — bringing static types to JavaScript at scale.",
    creators: ["Anders Hejlsberg", "Microsoft"],
    origin: "Microsoft",
    problemSolved:
      "Catching bugs and enabling confident refactoring in large JavaScript codebases.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
  {
    slug: "react",
    name: "React",
    year: 2013,
    category: "Frontend & UI",
    status: "coming-soon",
    tagline:
      "Story is coming soon — from an internal ads tool to rethinking UI as a function of state.",
    creators: ["Jordan Walke"],
    origin: "Facebook (Meta)",
    originalName: "FaxJS",
    problemSolved:
      "Keeping complex, fast-changing user interfaces predictable and maintainable.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
  {
    slug: "docker",
    name: "Docker",
    year: 2013,
    category: "DevOps & Cloud",
    status: "coming-soon",
    tagline:
      "Story is coming soon — how an internal PaaS tool popularized containers worldwide.",
    creators: ["Solomon Hykes", "dotCloud"],
    origin: "dotCloud, San Francisco",
    problemSolved:
      "Packaging apps and all their dependencies so they run identically everywhere.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
  {
    slug: "nodejs",
    name: "Node.js",
    year: 2009,
    category: "Languages & Runtimes",
    status: "coming-soon",
    tagline:
      "Story is coming soon — taking V8 out of the browser to build event-driven servers.",
    creators: ["Ryan Dahl"],
    origin: "Joyent / Open Source",
    problemSolved:
      "Handling thousands of concurrent I/O connections with non-blocking JavaScript.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
  {
    slug: "postgresql",
    name: "PostgreSQL",
    year: 1996,
    category: "Databases",
    status: "coming-soon",
    tagline:
      "Story is coming soon — decades of Berkeley research turned into the world's most advanced open-source SQL database.",
    creators: ["Michael Stonebraker", "UC Berkeley Team"],
    origin: "UC Berkeley (POSTGRES)",
    originalName: "Postgres95",
    problemSolved:
      "Providing an extensible, ACID-compliant relational database with rich data types.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
  {
    slug: "kubernetes",
    name: "Kubernetes",
    year: 2014,
    category: "DevOps & Cloud",
    status: "coming-soon",
    tagline:
      "Story is coming soon — bringing Google's internal Borg lessons to open-source container orchestration.",
    creators: ["Joe Beda", "Brendan Burns", "Craig McLuckie"],
    origin: "Google",
    originalName: "Project Seven of Nine",
    problemSolved:
      "Automating deployment, scaling, and self-healing for containerized workloads.",
    initialViews: 0,
    initialLoves: 0,
    initialComments: [],
  },
];

export function getStoryBySlug(slug: string): TechStory | undefined {
  return TECH_STORIES.find((story) => story.slug === slug);
}
