import { TechTopic } from "../types";

export const htmlTopic: TechTopic = {
  slug: "html",
  name: "HTML",
  track: "fullstack",
  aliases: ["html", "html5"],
  description:
    "Core HTML interview questions covering semantic markup, document structure, and element behavior.",
  questions: [
    {
      id: "semantic-html",
      question: "1. What is Semantic HTML and why is it important?",
      blocks: [
        {
          type: "paragraph",
          text: "Semantic HTML uses elements that clearly describe their meaning and role to both the browser and the developer, rather than just defining presentation.",
        },
        {
          type: "paragraph",
          text: "Using semantic tags instead of generic containers makes your markup cleaner, easier to maintain, and more meaningful for automated tools.",
        },
        {
          type: "bullets",
          items: [
            "Accessibility: Screen readers and assistive technologies rely on landmarks like <header>, <nav>, <main>, and <footer> to navigate a page.",
            "SEO: Search engines understand page structure and content hierarchy more accurately.",
            "Maintainability: Code is self-documenting and easier for teams to read.",
          ],
        },
        {
          type: "code",
          code: `<header>
  <nav>...</nav>
</header>
<main>
  <article>
    <h1>Article Title</h1>
    <p>Content goes here.</p>
  </article>
</main>
<footer>...</footer>`,
        },
      ],
    },
    {
      id: "div-vs-span",
      question: "2. What is the difference between <div> and <span>?",
      blocks: [
        {
          type: "paragraph",
          text: "Both <div> and <span> are generic container elements with no semantic meaning, used primarily for styling or grouping elements.",
        },
        {
          type: "paragraph",
          text: "The key difference is their default display behavior in the document flow.",
        },
        {
          type: "bullets",
          items: [
            "<div> is a block-level element: it starts on a new line and stretches across the full available width by default.",
            "<span> is an inline element: it sits within a line of text and only takes up as much width as its content requires.",
          ],
        },
      ],
    },
  ],
};
