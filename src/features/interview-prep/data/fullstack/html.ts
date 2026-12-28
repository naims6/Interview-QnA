import { TechTopic } from "../types";

export const htmlTopic: TechTopic = {
  slug: "html",
  name: "HTML",
  track: "fullstack",
  aliases: ["html", "html5"],
  description:
    "Core HTML interview questions covering semantic markup, document structure, and element behavior.",
  sections: [
    {
      slug: "html-fundamentals",
      name: "HTML Fundamentals",
      description:
        "Core HTML document structure, semantic elements, and block vs. inline behavior.",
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
    },
    {
      slug: "forms-and-inputs",
      name: "Forms and Inputs",
      description:
        "HTML form elements, input types, validation, and form submission.",
      questions: [
        {
          id: "get-vs-post-forms",
          question: "3. What is the difference between GET and POST in HTML forms?",
          blocks: [
            {
              type: "paragraph",
              text: "The method attribute on an HTML <form> specifies how form data is sent to the server upon submission.",
            },
            {
              type: "bullets",
              items: [
                "GET appends form data to the URL as query parameters, making it bookmarkable and suitable for idempotent requests like search queries, but unsuitable for sensitive data.",
                "POST sends form data in the HTTP request body, keeping it out of the URL and supporting larger payloads and sensitive operations like login or creating records.",
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "accessibility-and-seo",
      name: "Accessibility and SEO",
      description:
        "Accessible markup, ARIA attributes, and metadata for search engines.",
      questions: [
        {
          id: "alt-attribute",
          question: "4. Why is the alt attribute important on <img> elements?",
          blocks: [
            {
              type: "paragraph",
              text: "The alt attribute provides alternative text for an image when it cannot be displayed or perceived visually.",
            },
            {
              type: "bullets",
              items: [
                "Accessibility: Screen readers announce the alt text to visually impaired users.",
                "Fallback: Displayed by the browser if the image fails to load.",
                "SEO: Search engines use alt text to understand image content.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
