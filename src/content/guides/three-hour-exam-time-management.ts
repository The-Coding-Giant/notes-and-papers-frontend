import type { GuideContent } from "./types";

export const guide = {
  slug: "three-hour-exam-time-management",
  title: "Time Management in a Three-Hour Exam",
  summary:
    "Set pacing checkpoints for a three-hour written paper and rehearse how to recover when one answer runs long.",
  introduction:
    "If your exam gives you three hours, the challenge is to finish the required work with time to check it. Three hours is the starting point for the example here. Use the duration and instructions on your own paper to build your plan. A rough schedule gives you a way to notice when one question has started to take time that belongs to the rest of the paper.",
  sections: [
    {
      id: "start-with-the-instructions-and-the-finish-time",
      heading: "Start with the instructions and the finish time",
      paragraphs: [
        "Work out when your writing time ends using the clock and the instructions you are given. If any reading time is handled separately, follow the rules for that time. Find the compulsory questions, any choices and any rules about where answers must go. If you have a choice, look at the entire question, including the subparts, before choosing it. Familiarity with its first line can make a difficult later part easy to miss.",
        "Set aside a check period, and work backward from the end. As a practice example, a three-hour session might have five minutes to settle and scan, ten at the end to check, and the remaining 165 for writing. Use the example only to start a rehearsal. A paper with long problems may need different checkpoints from one with many short answers. A paper with section-specific rules needs a schedule that respects those rules.",
      ],
    },
    {
      id: "divide-your-writing-time-by-the-work-involved",
      heading: "Divide your writing time by the work involved",
      paragraphs: [
        "Where marks are printed, use their relative weight to help allocate time. Take into account the time needed to read a passage, set up a table or draw a figure if that is part of the task. Put checkpoints against sections or groups of questions so you can check the clock without constantly distracting yourself. For a rehearsal you could write down when you plan to finish each group, then compare the plan with what happened.",
        "In a question where the first part supports a later calculation, keep the early working clear enough to return to it. In a question with independent subparts, answer the ones you can complete and use the numbering printed on the paper. If the instructions permit you to change the question order, use an order you have already tried in practice. This is especially helpful if writing a familiar response first lets you settle into the exam.",
      ],
    },
    {
      id: "decide-when-to-move-on",
      heading: "Decide when to move on",
      paragraphs: [
        "Pick a sign that a question needs to be parked. You might be rereading the same line and making no progress, or you might have reached the time you planned for the whole group while only a small part of one question is unfinished. Write what you can show clearly. If the question permits you to return later, make a small note in the permitted rough area and move to the next task.",
        "When you come back, read what the question asks before reading your old working. You may notice a condition you missed because you were focused on arithmetic. If you still cannot finish, use the remaining minutes on answers you can improve. In a descriptive paper, adding a missed reason or example may be a better use of a short block than starting a long response you cannot complete.",
      ],
      subsections: [
        {
          heading: "Recover when you fall behind",
          paragraphs: [
            "Check the number of compulsory tasks still waiting. Compare the available time with your original plan and shorten the time for each remaining task as needed. Begin with an answer you can complete in the revised time. For longer answers, use a quick outline that helps you stay close to the question. For calculations, write the setup and show the working you can complete. Keep a small check period to avoid leaving a page or subpart unseen.",
          ],
        },
      ],
    },
    {
      id: "use-the-final-review-in-a-fixed-order",
      heading: "Use the final review in a fixed order",
      paragraphs: [
        "Look first for unanswered compulsory work and missing subparts. Then check the question numbers and any instructions about choices or answer locations. Finally check the details most likely to go wrong in your subject, such as signs, units, carried totals, labels and the last line of a written response. If you have time left, read the answers you changed to ensure the change is clear.",
        "When you practise, try this checking order as part of the timed session. If you only check after the timer ends, you miss the chance to learn how much checking you can actually do. Note the changes you made during those minutes. That information tells you whether you should reserve more checking time or focus on preventing a repeated error while writing.",
      ],
    },
    {
      id: "rehearse-pacing-away-from-the-exam-hall",
      heading: "Rehearse pacing away from the exam hall",
      paragraphs: [
        "Pick a matching past paper. Put the clock where you can see it and work with the materials allowed for the practice you are doing. Write down the real time at a few checkpoints. Mark with a line where you stopped when time ended. Finish afterwards in a different colour if you want to see whether you could complete the question without time pressure.",
        "Use the results to change one thing before the next run. If you took too long to choose between questions, practise scanning choices on another paper. If arithmetic held you up, work on setup and checks in a shorter set. If you tended to spend too long on early written answers, practise completing a clean outline and answer within a shorter limit. A full run shows when you fall behind, and short drills give you repeated chances to practise recovering.",
      ],
    },
    {
      id: "build-a-plan-you-can-remember",
      heading: "Build a plan you can remember",
      paragraphs: [
        "Your exam-day plan can fit in a sentence you rehearse beforehand. Read the instructions, check your timing at chosen points, return to unfinished work if permitted, then review compulsory answers and details. The exact numbers belong to the paper you are sitting. In a last practice session, keep the order simple enough to follow when you are tired or anxious. When a question surprises you, come back to the clock and the remaining work. The next useful decision is usually clear once you see both together.",
      ],
    },
  ],
} satisfies GuideContent;
