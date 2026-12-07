import type { GuideContent } from "./types";

export const guide = {
  slug: "use-previous-year-papers",
  title: "How to Use Previous Year Question Papers",
  summary:
    "Choose the right papers, practise in stages, and turn each mistake into a task for your next study session.",
  introduction:
    "A folder full of previous year question papers can look like progress, but the useful work starts when you try a question with the solution closed. A previous year question, often called a PYQ, gives you a concrete way to check what you can recall, what you can apply, and what you can finish on time. Use the method below with a school subject, a university course or a competitive exam. Begin with one subject and build the routine before adding more.",
  sections: [
    {
      id: "build-a-small-set-of-papers",
      heading: "Build a small set of papers",
      paragraphs: [
        "Check the class or course, subject or paper code, and exam type. At university, check the term as well. A similar title can belong to another course, and a model paper serves a different purpose from a past exam paper. Use the cover of the paper to check the language and instructions when the catalogue title leaves you unsure. Compare its topics with the syllabus or portion you have been given for your own exam.",
        "Make three piles, even if they are just folders on your phone. Use an older paper to pull out questions by topic, another for a short mixed practice set, and keep at least one matching paper unseen for a full run. Put a short label on each file so you can find it again. When a scan is hard to read, replace that copy before you start the clock. You want to spend the session solving the questions.",
      ],
    },
    {
      id: "diagnose-before-you-revise",
      heading: "Diagnose before you revise",
      paragraphs: [
        "Pick a mix of questions from topics you have already studied. Try them on paper with your notes closed. Mark each attempt as independent, helped or blank. For a helped attempt, write down the exact hint you needed. Looking up the whole derivation and looking up one symbol are different gaps, and your next session should reflect that difference.",
        "Look for the first point where you went off track. Perhaps you knew how to find a percentage but used the final amount as the base. Write a small test for that gap, such as identifying the original quantity from three different word problems. If you could recognise the chapter but could not start the answer, practise writing the first two steps. These jobs are easier to schedule and check than a reminder that says to revise the entire subject.",
      ],
    },
    {
      id: "move-from-topics-to-mixed-practice",
      heading: "Move from topics to mixed practice",
      paragraphs: [
        "During chapter practice, use an old question immediately after a worked example. Put the book away before starting. If you get stuck, read just enough to restart, then finish with the book closed. Repeat with different values or a different example from the same topic to see whether you can choose the method on your own.",
        "Once several topics are ready, mix the questions and hide your chapter labels. Selecting the method is part of the task. In mathematics, two prompts may both mention a circle while only one calls for a particular theorem. In a theory subject, two prompts may name the same event while one asks for causes and the other asks for effects. Before writing, underline the words that tell you what to do.",
      ],
      subsections: [
        {
          heading: "Save a paper for a full rehearsal",
          paragraphs: [
            "Choose a quiet block, gather the permitted materials, and use the timing and rules appropriate to the paper you are practising. Record where you were when you reached the halfway point. When time ends, draw a line below your last answer. If you want to finish for revision, continue in a different colour so you can clearly see what fit within the session.",
          ],
        },
      ],
    },
    {
      id: "check-the-reasoning-and-the-result",
      heading: "Check the reasoning and the result",
      paragraphs: [
        "Use a matching key where one is available. For a descriptive answer, ask whether you covered the parts of the prompt and supported the explanation. A class note, textbook example or teacher's feedback can help you check an answer in the absence of a key. Where you are still unsure, write a question to ask instead of awarding yourself marks based on the answer's length.",
        "For an objective set, review correct guesses with the wrong answers. Put a small mark next to guessed responses during the attempt so you can find them later. For a calculation, compare your setup, substitution, units and final value in that order. If the method was sound until an arithmetic mistake, practise a check that would catch it. If the setup was wrong, solve a simpler problem that uses the same idea before repeating the original.",
      ],
    },
    {
      id: "keep-an-error-log-you-can-actually-use",
      heading: "Keep an error log you can actually use",
      paragraphs: [
        "One line per mistake is enough. Record where the question came from, what went wrong and what to do next. For example, write that you gave a definition where an example was requested, then add a short task to practise definitions with fresh examples. Mark that task as complete only when you can do it again on a later day with the correction covered.",
        "At the end of a week, look for a repeated cause. A run of unanswered last pages may call for shorter timed sets. A run of wrong question numbers calls for a check before moving to the next answer. If the same chapter keeps failing even without a clock, return to the underlying lesson and ask for help with the exact point that stops you.",
      ],
    },
    {
      id: "use-the-next-session-to-check-what-changed",
      heading: "Use the next session to check what changed",
      paragraphs: [
        "Choose one gap from the log and one fresh question that can test it. Start with a blank sheet, then compare your new working with the old attempt. When the same mistake returns, make the task smaller. For example, identify the relevant values and units before trying to complete the full numerical problem.",
        "Keep track of independently solved questions, correct guesses and unfinished answers separately. A higher score on a familiar paper can reflect memory of the questions. An unseen set gives you a stronger check. End each practice session by choosing the first question or short task for the next one. That small decision makes it easier to get started again.",
      ],
    },
  ],
} satisfies GuideContent;
