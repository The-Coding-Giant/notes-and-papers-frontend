import type { GuideContent } from "./types";

export const guide = {
  slug: "bca-semester-preparation",
  title: "BCA Semester Exam Preparation",
  summary:
    "Practise code tracing, database questions and written explanations with a plan built around your own BCA subjects.",
  introduction:
    "It is possible to run a program successfully in the lab and still struggle to explain what the program does on paper. BCA preparation works best when you move between writing, tracing, testing and explaining. Use the subjects in your own semester to decide which skills matter. A past question paper gives you a place to test those skills without the prompts that an editor, compiler or set of class notes normally provides.",
  sections: [
    {
      id: "start-with-the-semester-and-the-exact-subject",
      heading: "Start with the semester and the exact subject",
      paragraphs: [
        "Check your university, course, semester or year, and subject title before opening a paper. The UNIRAJ BCA collection gives you a route into individual terms. Use the code from your own documents when a similar subject title appears in two different terms. Compare the topics with the syllabus for your batch. For a full practice session, use a paper that matches the subject closely. For a skill drill, you can use a relevant question from another paper after you check the topic.",
        "On a page for each subject, write a small task for each syllabus unit. Examples might include tracing a loop, designing a query, explaining a network idea or solving a mathematics problem. These examples depend on your subjects. Put a star next to the tasks you can do with an editor but have trouble doing from memory. Start practice with one of those.",
      ],
    },
    {
      id: "trace-code-before-you-run-it",
      heading: "Trace code before you run it",
      paragraphs: [
        "Take a short program from class or a question you are practising. Draw a table with a column for the line or step and a column for each variable that matters. Use a simple input, then note the values after each change. When a condition is false, record that the branch was skipped. If the question asks for output, write the exact sequence you expect. Run the program afterwards on your own machine, where possible, and compare the result with your prediction.",
        "Test another input which changes the path through the program. For example, if you traced a search where an item was present, try an input where the item is missing. When you miss the boundary of a loop, mark the first iteration that should have been included or excluded. Write a smaller example that shows the same error, then redo the original program without copying the correction.",
      ],
    },
    {
      id: "write-code-with-a-reader-in-mind",
      heading: "Write code with a reader in mind",
      paragraphs: [
        "Before writing a program or an algorithm on paper, identify the input, the result required and any conditions in the question. Write the smallest example that lets you check your plan. Then choose variable names and indentation that help someone follow the steps. Leave enough room for a change if you need to add a line later.",
        "Review the answer with the question beside it. If the prompt asks for an algorithm, focus on the sequence and conditions. If it asks for code in a named language, use the syntax that belongs to that language. If it asks for a dry run, show intermediate values. Write a full answer to each part requested. Practise with tools when learning and practise without them when testing how well you can recall the answer independently.",
      ],
      subsections: [
        {
          heading: "Test database answers on tiny tables",
          paragraphs: [
            "For a database exercise, sketch a few rows that make the query easy to check by hand. If you are practising joins, include a row with no match and work out whether it belongs in the result. For grouping, include at least two rows in one group and predict what gets counted. Explain why a filter belongs at a particular stage before running the query. Where your subject includes table design, name the keys and describe the kind of duplicate or inconsistent data your design helps prevent.",
          ],
        },
      ],
    },
    {
      id: "give-written-subjects-a-practice-routine-too",
      heading: "Give written subjects a practice routine too",
      paragraphs: [
        "A theory answer improves when you can state the idea, explain a mechanism and give a suitable example. If you are comparing two concepts, use the same criteria on both sides. For a network question, you might draw the path of a message and explain a relevant step. For a systems question about a process, you might use an example that makes the order of events clear. Choose the example from a topic you have actually studied.",
        "For maths or logic topics, work out problems on paper with the intermediate lines visible. Compare the first line of a wrong answer with the problem statement. It may show that you chose the wrong rule or read a condition incorrectly. Keep a short reminder of the check you can run next time. Add that check to the top of your next practice set until it becomes part of your routine.",
      ],
    },
    {
      id: "mix-labstyle-and-written-practice-during-the-week",
      heading: "Mix lab-style and written practice during the week",
      paragraphs: [
        "Use a longer block for a problem you can attempt on paper and then verify with a tool. Use a shorter block to recall an explanation, trace a small loop or predict the result of a query. Near a lab submission, choose a theory topic that overlaps with the work you are already doing. After finishing the lab, answer a question about how the result was produced while the example is still fresh.",
        "Leave time for at least one mixed set from the appropriate term. Work from the printed or on-screen questions with notes closed. Check where time went and which answers were incomplete. If a page is covered in crossed-out code, plan the next answer with a short example and a few lines of pseudocode first.",
      ],
    },
    {
      id: "finish-with-a-clean-second-attempt",
      heading: "Finish with a clean second attempt",
      paragraphs: [
        "Read your marked work and choose the errors that affected more than one answer. A missing edge case, an unclear database explanation or a wrong loop bound can each become a small exercise. Try the exercise again after a gap and use an unfamiliar input when you can. Finish your final study block by reviewing your own short examples, the current instructions and any materials you are permitted to bring. You should be able to explain each example without having the original program open.",
      ],
    },
  ],
} satisfies GuideContent;
