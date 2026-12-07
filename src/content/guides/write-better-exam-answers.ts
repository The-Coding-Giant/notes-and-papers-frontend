import type { GuideContent } from "./types";

export const guide = {
  slug: "write-better-exam-answers",
  title: "How to Write Better Answers in Exams",
  summary:
    "Read command words, build clear explanations, and practise stronger written and numerical answers.",
  introduction:
    "A strong exam answer helps the reader see what you know and how it addresses the question. That begins with reading the task carefully and choosing the facts, steps or examples that belong in the response. It continues with writing clearly enough for each point to stand on its own. This guide is for written papers, including questions with calculations and diagrams. Use the examples to practise with a question from one of your own subjects.",
  sections: [
    {
      id: "read-the-command-word-and-its-limits",
      heading: "Read the command word and its limits",
      paragraphs: [
        "Circle the word that tells you what to do. Define asks for a precise meaning. Explain asks you to connect an idea with how or why it happens. Compare asks you to bring the two things together on common points. Discuss often calls for a developed response, with different aspects considered where the question and subject call for them. Read the rest of the sentence each time, because the topic and any named condition decide the boundaries of the answer.",
        "Watch for a second task after a phrase such as give an example, show your working or justify your choice. Write both tasks on your rough outline. If asked to explain a difference and give an example, you can make both parts visible with a sentence for the difference and a sentence for the example. If there is a choice of questions, make sure you have the knowledge to answer the whole prompt before choosing it.",
      ],
    },
    {
      id: "start-with-something-that-answers-the-question",
      heading: "Start with something that answers the question",
      paragraphs: [
        "Take a school science practice question asking why the outside of a cold bottle becomes wet. A direct opening would explain that water vapour in the air cools near the bottle and condenses. You can then follow the process through to the drops on the surface. The definition of condensation is useful as part of that explanation. A long opening about all states of matter takes time away from the cause the question asks you to describe.",
        "For a social science or commerce question, a useful opening might name the relationship or principle you will explain. Put a detail or reason behind each point. If two paragraphs make the same point in different words, keep the clearer one and use the space for a different relevant idea. Finish when you have completed the required parts. Use the instructions and the relative demand of the question to decide how much detail you need.",
      ],
    },
    {
      id: "build-the-middle-from-reasons-and-evidence",
      heading: "Build the middle from reasons and evidence",
      paragraphs: [
        "Write an outline before tackling a long answer. For a comparison, choose the criteria first, such as purpose, method and effect if those suit the topic. Then answer each criterion for both items. If an explanation includes a diagram, introduce it where the diagram helps the reader follow the explanation. For a literature answer, use a detail from the text to support your reading of the character or event.",
      ],
      subsections: [
        {
          heading: "Practise adding the missing link",
          paragraphs: [
            "Look at a claim from one of your answers and ask how you know it. Suppose a practice answer says that keeping a record helped a business owner. Add what was recorded and what the owner could decide with it. For instance, daily credit sales and receipts help show which customers still owe money. That short link turns a general claim into an explanation a reader can follow. Repeat the exercise on an answer from a different subject so you can use the habit in more than one paper.",
          ],
        },
      ],
    },
    {
      id: "show-enough-working-in-numerical-answers",
      heading: "Show enough working in numerical answers",
      paragraphs: [
        "Read for what you have to calculate. Write the important quantities with their units, identify the rule you are using and show a clear substitution. Keep intermediate steps that show decisions or changes in units. If you make a correction, cross out the rejected part neatly and continue with clear working.",
        "At the end, check whether you answered the requested quantity and whether the sign, scale or unit is sensible. Try a quick estimate if that fits the problem. When you practise, ask someone to read your solution without hearing you explain it. If they get lost between two lines, add the reason or step that was in your head. Use the same check for accountancy entries or engineering calculations where the arrangement of the working carries meaning.",
      ],
    },
    {
      id: "use-headings-and-diagrams-where-they-help",
      heading: "Use headings and diagrams where they help",
      paragraphs: [
        "Long answers can benefit from brief headings that follow the question. Keep numbering clear, particularly when answering subparts out of order. If a table gives a clearer comparison and it suits the instructions, label both columns and make each row compare the same feature. Use paragraphs when the point depends on a sequence of reasons.",
        "A diagram you include should be large enough to label and easy to read. Place labels near their intended parts and use a line if it makes the connection clear. If you include a graph, check that the axes identify the quantities and units where appropriate. A neat diagram can still miss the point if it shows a process different from the one the question asks about. Compare it with the prompt before moving on.",
      ],
    },
    {
      id: "improve-one-answer-at-a-time",
      heading: "Improve one answer at a time",
      paragraphs: [
        "Choose a question from a linked paper or a course you study. Write an answer with your notes closed and give yourself a limit that suits the task. Then underline the parts of your answer that directly satisfy the question. If you struggle to find a sentence for one of the instructions, write that sentence now. Compare terminology and reasoning with your textbook, class examples or feedback from a teacher.",
        "Rewrite the weakest answer on a clean page. Then wait until a later session and try a different question with the same command word. A student who missed the second half of a comparison can practise on another pair of concepts. A student who wrote a final number alone can practise showing the same kind of calculation with different values. In your next timed set, reserve a little checking time to catch the same mistake without someone pointing it out.",
      ],
    },
  ],
} satisfies GuideContent;
