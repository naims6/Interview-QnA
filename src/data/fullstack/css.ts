import { TechTopic } from "../types";

export const cssTopic: TechTopic = {
  slug: "css",
  name: "CSS",
  track: "fullstack",
  aliases: ["css", "css3"],
  description:
    "CSS interview questions organized by section: fundamentals, layout and positioning, and advanced CSS.",
  sections: [
    {
      slug: "css-fundamentals",
      name: "CSS Fundamentals",
      description:
        "Core CSS concepts including how CSS works, ways to add CSS, the box model, specificity, display types, and visibility.",
      questions: [
        {
          id: "what-is-css",
          question: "Q1. What is CSS, and how does it work?",
          blocks: [
            {
              type: "paragraph",
              text: "CSS stands for Cascading Style Sheets. It is a stylesheet language used to control the appearance and layout of HTML elements. While HTML provides the structure of a webpage, CSS controls how that structure looks.",
            },
            {
              type: "paragraph",
              text: "CSS can manage:",
            },
            {
              type: "bullets",
              items: [
                "Colors and backgrounds.",
                "Fonts and text styles.",
                "Spacing and alignment.",
                "Layout and positioning.",
                "Responsive designs and animations.",
              ],
            },
            {
              type: "paragraph",
              text: "The browser reads CSS rules and applies the styles to matching HTML elements.",
            },
          ],
        },
        {
          id: "ways-to-add-css",
          question:
            "Q2. What are the different ways to add CSS to an HTML document?",
          blocks: [
            {
              type: "paragraph",
              text: "There are three main ways to add CSS to HTML:",
            },
            {
              type: "bullets",
              items: [
                "1. Inline CSS: CSS is written directly inside an HTML element using the style attribute.",
                "2. Internal CSS: CSS is written inside a <style> element, usually in the HTML <head>.",
                "3. External CSS: CSS is written in a separate .css file and connected using a <link> element.",
              ],
            },
            {
              type: "paragraph",
              text: "External CSS is generally preferred for larger applications because it separates styling from HTML and makes code easier to maintain.",
            },
          ],
        },
        {
          id: "css-box-model",
          question: "Q3. What is the CSS Box Model?",
          blocks: [
            {
              type: "paragraph",
              text: "The CSS Box Model describes how browsers calculate the size and spacing of HTML elements. Every HTML element is treated as a rectangular box consisting of four parts:",
            },
            {
              type: "bullets",
              items: [
                "Content: The actual text, image, or other content.",
                "Padding: Space between the content and border.",
                "Border: A boundary surrounding the padding and content.",
                "Margin: Space outside the border, separating the element from others.",
              ],
            },
            {
              type: "code",
              code: `.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}`,
            },
            {
              type: "paragraph",
              text: "With the default content-box model, the total width is 200 + 40 + 10 = 250px. The margin is outside that 250px width, so the total horizontal space occupied, including margins, is 270px.",
            },
            {
              type: "paragraph",
              text: "You can use box-sizing: border-box to include padding and border inside the declared width.",
            },
          ],
        },
        {
          id: "css-specificity",
          question: "Q4. What is CSS specificity, and how does it work?",
          blocks: [
            {
              type: "paragraph",
              text: "CSS specificity is a system browsers use to determine which CSS rule should be applied when multiple rules target the same element.",
            },
            {
              type: "paragraph",
              text: "The general specificity order (highest to lowest) is:",
            },
            {
              type: "bullets",
              items: [
                "Inline styles.",
                "ID selectors.",
                "Class, attribute, and pseudo-class selectors.",
                "Element and pseudo-element selectors.",
              ],
            },
            {
              type: "paragraph",
              text: "The !important declaration can override normal cascade rules, but it should be used carefully.",
            },
          ],
        },
        {
          id: "display-block-inline-inline-block",
          question:
            "Q5. What is the difference between display: block, inline, and inline-block?",
          blocks: [
            {
              type: "paragraph",
              text: "These three display values control how elements behave in the document layout.",
            },
            {
              type: "bullets",
              items: [
                "Block: Starts on a new line, takes the available width by default, and supports width and height.",
                "Inline: Does not start on a new line, takes only the space its content requires, and width and height generally do not apply.",
                "Inline-block: Does not start on a new line, takes only the required width by default, and supports width and height.",
              ],
            },
            {
              type: "paragraph",
              text: "Use inline-block when you want elements to appear on the same line while still controlling their dimensions.",
            },
          ],
        },
        {
          id: "display-none-visibility-hidden-opacity",
          question:
            "Q6. What is the difference between display: none, visibility: hidden, and opacity: 0?",
          blocks: [
            {
              type: "paragraph",
              text: "All three can make an element invisible, but they behave differently:",
            },
            {
              type: "bullets",
              items: [
                "display: none: Removes the element from the layout. It does not occupy space.",
                "visibility: hidden: Hides the element. It still occupies its original space.",
                "opacity: 0: Makes the element fully transparent. It still occupies space and can still receive pointer events and keyboard focus unless additional styles or attributes prevent them.",
              ],
            },
          ],
        },
      ],
    },
    {
      slug: "layout-and-positioning",
      name: "Layout and Positioning",
      description:
        "Modern CSS layout systems and positioning behavior including Flexbox, Grid, position values, and z-index stacking contexts.",
      questions: [
        {
          id: "flexbox-vs-grid",
          question: "Q7. What is the difference between CSS Flexbox and Grid?",
          blocks: [
            {
              type: "paragraph",
              text: "Flexbox and Grid are CSS layout systems used to arrange elements on a webpage.",
            },
            {
              type: "bullets",
              items: [
                "Flexbox: Designed mainly for one-dimensional layouts. Works along a row or a column. Useful for navigation bars, buttons, and aligning items.",
                "Grid: Designed for two-dimensional layouts. Controls rows and columns together. Useful for complex page layouts, dashboards, and card grids.",
              ],
            },
            {
              type: "paragraph",
              text: "Use Flexbox for one-dimensional alignment and Grid when you need more control over rows and columns.",
            },
          ],
        },
        {
          id: "css-position-values",
          question: "Q8. What are the different CSS position values?",
          blocks: [
            {
              type: "paragraph",
              text: "The CSS position property controls how an element is positioned in a document. There are five main position values:",
            },
            {
              type: "bullets",
              items: [
                "1. static: Default positioning. Follows the normal document flow. top, right, bottom, and left do not reposition it.",
                "2. relative: Remains in the normal document flow. Can be moved relative to its original position. Often used as a positioning reference for absolutely positioned children.",
                "3. absolute: Removed from the normal document flow. Positioned relative to its nearest positioned ancestor (or the initial containing block if none exists).",
                "4. fixed: Removed from the normal document flow. Positioned relative to the viewport in the usual case and stays in the same viewport position while scrolling.",
                "5. sticky: Behaves like a relatively positioned element until a scroll threshold is reached, then sticks within its scroll container subject to its boundaries.",
              ],
            },
          ],
        },
        {
          id: "z-index-stacking-context",
          question:
            "Q9. What is the z-index property, and how does stacking context work?",
          blocks: [
            {
              type: "paragraph",
              text: "The z-index property controls the stacking order of elements when they overlap. An element with a higher stacking level generally appears in front of an element with a lower stacking level within the same stacking context.",
            },
            {
              type: "paragraph",
              text: "A stacking context is a separate layer group in which the browser manages the stacking order of elements. It can be created by properties such as:",
            },
            {
              type: "bullets",
              items: [
                "A positioned element with a z-index other than auto.",
                "opacity less than 1.",
                "transform other than none.",
                "isolation: isolate.",
              ],
            },
            {
              type: "paragraph",
              text: "A child cannot escape its parent's stacking context just by having a very high z-index.",
            },
          ],
        },
      ],
    },
    {
      slug: "advanced-css",
      name: "Advanced CSS",
      description:
        "Pseudo-classes, pseudo-elements, transitions, transforms, animations, and CSS preprocessors.",
      questions: [
        {
          id: "pseudo-classes-and-elements",
          question:
            "Q10. What are CSS pseudo-classes and pseudo-elements?",
          blocks: [
            {
              type: "paragraph",
              text: "Pseudo-classes and pseudo-elements allow developers to style elements based on their state or specific parts of an element without adding extra HTML elements.",
            },
            {
              type: "bullets",
              items: [
                "Pseudo-classes target an element's state or position, such as :hover (mouse over), :focus (element focused), :first-child (first child of parent), and :nth-child() (position-based selection).",
                "Pseudo-elements style a specific part of an element or create generated content, such as ::before, ::after, ::first-letter, and ::first-line.",
              ],
            },
            {
              type: "paragraph",
              text: "The main difference is that pseudo-classes target an element's state or position, while pseudo-elements target a specific part of an element or generated content.",
            },
          ],
        },
        {
          id: "transitions-transforms-animations",
          question:
            "Q11. What is the difference between CSS transitions, transforms, and animations?",
          blocks: [
            {
              type: "paragraph",
              text: "Transitions, transforms, and animations are CSS features used to create visual effects and movement.",
            },
            {
              type: "bullets",
              items: [
                "1. Transition: Smoothly changes a CSS property from one value to another when a state changes.",
                "2. Transform: Changes an element's visual position, size, rotation, or shape without changing the normal document flow.",
                "3. Animation: Allows developers to create multiple stages of movement or style changes using @keyframes.",
              ],
            },
            {
              type: "code",
              code: `/* Transform */
.box {
  transform: rotate(45deg);
}

/* Animation */
@keyframes move {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(100px);
  }
}

.animated-box {
  animation: move 2s infinite alternate;
}`,
            },
            {
              type: "paragraph",
              text: "Use transitions for simple state changes, transforms for visual transformations, and animations for more complex or continuous effects.",
            },
          ],
        },
        {
          id: "css-preprocessors",
          question:
            "Q12. What are CSS preprocessors, and what are their benefits?",
          blocks: [
            {
              type: "paragraph",
              text: "CSS preprocessors are tools that extend regular CSS with additional features such as variables, nesting, mixins, and functions. They process their own syntax and compile it into standard CSS that browsers can understand.",
            },
            {
              type: "paragraph",
              text: "Popular examples include Sass, Less, and Stylus. Example using Sass:",
            },
            {
              type: "code",
              code: `$primary-color: blue;

.button {
  background-color: $primary-color;

  &:hover {
    background-color: darkblue;
  }
}`,
            },
            {
              type: "paragraph",
              text: "Benefits:",
            },
            {
              type: "bullets",
              items: [
                "Reusable variables.",
                "Better code organization.",
                "Nesting for related selectors.",
                "Mixins for reusable style patterns.",
                "Easier maintenance in larger projects.",
              ],
            },
            {
              type: "paragraph",
              text: "Modern CSS also supports native custom properties, nesting, and other features, so preprocessors are useful but not always necessary.",
            },
          ],
        },
      ],
    },
  ],
};
