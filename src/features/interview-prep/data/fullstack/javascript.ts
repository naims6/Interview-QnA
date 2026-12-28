import { TechTopic } from "../types";

export const javascriptTopic: TechTopic = {
  slug: "javascript",
  name: "JavaScript",
  track: "fullstack",
  aliases: ["js", "javascript", "ecmascript"],
  description:
    "Fundamental JavaScript interview questions covering variable scoping and closures.",
  sections: [
    {
      slug: "javascript-fundamentals",
      name: "JavaScript Fundamentals",
      description:
        "Core JavaScript concepts including variable scoping, hoisting, and closures.",
      questions: [
        {
          id: "let-const-var",
          question: "1. What is the difference between let, const, and var?",
          blocks: [
            {
              type: "paragraph",
              text: "var, let, and const are used to declare variables in JavaScript, differing in scope, hoisting behavior, and reassignment rules.",
            },
            {
              type: "bullets",
              items: [
                "var is function-scoped, hoisted and initialized as undefined, and can be redeclared and reassigned.",
                "let is block-scoped, hoisted without initialization (Temporal Dead Zone), and can be reassigned but not redeclared in the same scope.",
                "const is block-scoped, subject to the Temporal Dead Zone, and cannot be reassigned (though properties of an object or array declared with const can still be mutated).",
              ],
            },
          ],
        },
        {
          id: "closures",
          question: "2. What is a Closure in JavaScript?",
          blocks: [
            {
              type: "paragraph",
              text: "A closure is created when a function remembers and continues to access variables from its outer lexical scope even after the outer function has finished executing.",
            },
            {
              type: "paragraph",
              text: "Closures are commonly used for data encapsulation, factory functions, and maintaining state in callbacks or event handlers.",
            },
            {
              type: "code",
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
      ],
    },
    {
      slug: "asynchronous-javascript",
      name: "Asynchronous JavaScript",
      description:
        "Event loop, callbacks, Promises, and async/await execution.",
      questions: [
        {
          id: "promises-vs-async-await",
          question: "3. What is the difference between Promises and async/await?",
          blocks: [
            {
              type: "paragraph",
              text: "async/await is syntactic sugar built on top of Promises that makes asynchronous code read more like synchronous code.",
            },
            {
              type: "bullets",
              items: [
                "Promises use .then() and .catch() chains to handle resolved values and errors.",
                "async/await pauses execution inside an async function until the awaited Promise settles, using standard try/catch blocks for error handling.",
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "dom-and-browser-apis",
      name: "DOM and Browser APIs",
      description:
        "DOM manipulation, event delegation, and browser storage.",
      questions: [
        {
          id: "event-delegation",
          question: "4. What is event delegation in JavaScript?",
          blocks: [
            {
              type: "paragraph",
              text: "Event delegation is a pattern where you attach a single event listener to a parent element instead of adding listeners to multiple child elements, relying on event bubbling.",
            },
            {
              type: "bullets",
              items: [
                "Reduces memory usage by minimizing the number of event listeners.",
                "Automatically handles dynamically added child elements without re-binding listeners.",
              ],
            },
          ],
        },
      ],
    },
  ],
};
