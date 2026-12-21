export interface QuestionItem {
  id: string;
  question: string;
  answer: string[];
  bullets?: string[];
  code?: string;
}

export interface TechTopic {
  slug: string;
  name: string;
  aliases: string[];
  description: string;
  questions: QuestionItem[];
}

export const TECH_TOPICS: TechTopic[] = [
  {
    slug: "html",
    name: "HTML",
    aliases: ["html", "html5"],
    description:
      "Core HTML interview questions covering semantic markup, document structure, and element behavior.",
    questions: [
      {
        id: "semantic-html",
        question: "1. What is Semantic HTML and why is it important?",
        answer: [
          "Semantic HTML uses elements that clearly describe their meaning and role to both the browser and the developer, rather than just defining presentation.",
          "Using semantic tags instead of generic containers makes your markup cleaner, easier to maintain, and more meaningful for automated tools.",
        ],
        bullets: [
          "Accessibility: Screen readers and assistive technologies rely on landmarks like <header>, <nav>, <main>, and <footer> to navigate a page.",
          "SEO: Search engines understand page structure and content hierarchy more accurately.",
          "Maintainability: Code is self-documenting and easier for teams to read.",
        ],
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
      {
        id: "div-vs-span",
        question: "2. What is the difference between <div> and <span>?",
        answer: [
          "Both <div> and <span> are generic container elements with no semantic meaning, used primarily for styling or grouping elements.",
          "The key difference is their default display behavior in the document flow.",
        ],
        bullets: [
          "<div> is a block-level element: it starts on a new line and stretches across the full available width by default.",
          "<span> is an inline element: it sits within a line of text and only takes up as much width as its content requires.",
        ],
      },
    ],
  },
  {
    slug: "css",
    name: "CSS",
    aliases: ["css", "css3"],
    description:
      "Essential CSS interview questions covering layout systems and the box model.",
    questions: [
      {
        id: "css-box-model",
        question: "1. What is the CSS Box Model?",
        answer: [
          "Every HTML element in CSS is represented as a rectangular box. The CSS Box Model describes how the total size and spacing of that box are calculated from four concentric layers.",
          "By default (box-sizing: content-box), width and height apply only to the content area. Setting box-sizing: border-box includes padding and border inside the declared width and height, which makes layouts much easier to predict.",
        ],
        bullets: [
          "Content: The inner area where text, images, or child elements appear.",
          "Padding: Transparent space between the content and the border.",
          "Border: The line surrounding the padding and content.",
          "Margin: Transparent outer space separating the element from neighboring elements.",
        ],
      },
      {
        id: "flexbox-vs-grid",
        question: "2. What is the difference between Flexbox and CSS Grid?",
        answer: [
          "Flexbox and CSS Grid are modern layout modules designed for responsive interfaces, but they solve different layout problems.",
          "In practice, they work best together: CSS Grid for the overall page structure and Flexbox for aligning items inside individual components.",
        ],
        bullets: [
          "Flexbox is one-dimensional: it lays out items along a single axis at a time (either a row or a column), making it ideal for navbars, button groups, and centering.",
          "CSS Grid is two-dimensional: it controls both rows and columns simultaneously, making it ideal for full page layouts and complex card grids.",
        ],
      },
    ],
  },
  {
    slug: "javascript",
    name: "JavaScript",
    aliases: ["js", "javascript", "ecmascript"],
    description:
      "Fundamental JavaScript interview questions covering variable scoping and closures.",
    questions: [
      {
        id: "let-const-var",
        question: "1. What is the difference between let, const, and var?",
        answer: [
          "var, let, and const are used to declare variables in JavaScript, differing in scope, hoisting behavior, and reassignment rules.",
        ],
        bullets: [
          "var is function-scoped, hoisted and initialized as undefined, and can be redeclared and reassigned.",
          "let is block-scoped, hoisted without initialization (Temporal Dead Zone), and can be reassigned but not redeclared in the same scope.",
          "const is block-scoped, subject to the Temporal Dead Zone, and cannot be reassigned (though properties of an object or array declared with const can still be mutated).",
        ],
      },
      {
        id: "closures",
        question: "2. What is a Closure in JavaScript?",
        answer: [
          "A closure is created when a function remembers and continues to access variables from its outer lexical scope even after the outer function has finished executing.",
          "Closures are commonly used for data encapsulation, factory functions, and maintaining state in callbacks or event handlers.",
        ],
        code: `function createCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}

const counter = createCounter();
counter(); // 1
counter(); // 2`,
      },
    ],
  },
];

export function getTopicBySlug(slug: string): TechTopic | undefined {
  return TECH_TOPICS.find((topic) => topic.slug === slug);
}
