import type { GuideContent } from "./types";

export const guide = {
  slug: "last-30-days-revision-plan",
  title: "How to Make a 30-Day Exam Revision Plan",
  summary:
    "Turn the last month into a realistic schedule for recall, past-paper practice and final checks.",
  introduction:
    "A month is enough time to learn from practice if you leave space to check what went wrong. Begin with the exam order, the syllabus that applies to you and the time you actually have between other commitments. The plan below divides thirty days into a starting check, a period of repair, timed practice and a final review. Move the boundaries to fit your own timetable. If exams start during the month, give each subject a shorter cycle that ends before its paper.",
  sections: [
    {
      id: "days-1-to-3-know-what-you-can-already-do",
      heading: "Days 1 to 3: Know what you can already do",
      paragraphs: [
        "Write your papers in timetable order and list the topics or units for each one. Find questions that cover a few different kinds of work. Attempt something short from each subject with your notes closed. For instance, write an explanation, start a long calculation, or answer a mixed objective set if that fits your exam. Check the attempt before judging your preparation. The aim is to separate the work you can already do from the work that needs a specific repair.",
        "Give each topic one of three statuses. Ready means you can answer a suitable question on your own. Needs practice means you can start, but something in the answer is slow or incomplete. Needs study means you need to learn part of the topic before you can use it. Keep a small space next to each topic for its next task. For an important topic where you have made no attempt, pencil in a short diagnostic question.",
      ],
    },
    {
      id: "days-4-to-12-repair-the-gaps-that-block-other-work",
      heading: "Days 4 to 12: Repair the gaps that block other work",
      paragraphs: [
        "Choose priorities using the current syllabus, the order of your exams and the skills that other tasks depend on. If weak fractions keep breaking later calculations, drill the operations before attempting longer problems. If you read a theory chapter easily but struggle to write a connected answer, practise turning a point into a reason and example. Keep each task small enough to attempt and check in the same study block where possible.",
      ],
      subsections: [
        {
          heading: "Give each day a workable shape",
          paragraphs: [
            "Start your main block with a definite task, such as solving two questions without consulting the method. Later, use a shorter block to recall ideas from an earlier subject. Where time is tight, finish one task you can check completely. Put school, college, travel and home duties on the plan before counting study blocks. Spare capacity matters because a missed evening or an unexpectedly difficult topic can happen in any week.",
            "At the end of several days, repeat a couple of your old weak tasks without reading the corrections first. Move items to ready only when you can do them independently. If a task still blocks you, cut it down to the first missing step or ask someone to help with that step. Keep a little practice for ready topics so you can still recall them when a mixed set comes up.",
          ],
        },
      ],
    },
    {
      id: "days-13-to-21-use-past-papers-to-test-combinations",
      heading: "Days 13 to 21: Use past papers to test combinations",
      paragraphs: [
        "Choose old papers that match your board, term or exam stage. Pull out a mixture of questions from covered topics. If you are using a school model paper, treat it as one practice source. If your course has several terms in the archive, confirm yours before building a set. Keep one realistic paper unseen for later and keep the solution material closed during the attempt.",
        "After the set, look for repeated errors or changes in speed. A calculation that went wrong because you read the sign incorrectly needs a different fix from one where the whole method was missing. An answer you knew but could not finish needs a timing decision or a shorter outline. Write a short next action beside each repeated error. Choose what to repair before your next mixed set so you can tell whether the action worked.",
      ],
    },
    {
      id: "days-22-to-27-rehearse-and-correct",
      heading: "Days 22 to 27: Rehearse and correct",
      paragraphs: [
        "Put a timed rehearsal at a point when you can also review it. Use the instructions and timing relevant to your exam. Mark a few checkpoints and record where you were when time ended. If you cannot fit a full rehearsal around your timetable, choose a meaningful section or a planned set and use timing suitable for that portion. You can still learn whether you spend too long choosing, calculating or checking.",
        "During review, ask which improvements are still achievable. Fix a recurring problem with numbering, units or interpreting the prompt. Revisit a topic that unlocks several questions. Put aside lengthy copying and other activities that give you little evidence of progress. When a paper goes well, check any correct guesses or vague explanations before deciding what to keep in your final review sheet.",
      ],
    },
    {
      id: "days-28-to-30-keep-the-work-small-and-specific",
      heading: "Days 28 to 30: Keep the work small and specific",
      paragraphs: [
        "Build a short sheet from errors, formulas, terms or outlines you have already used. Cover it and try to recall what is there. Solve one familiar question if you need a warm-up. Give the subject you are about to sit the clearest space in the plan. If two papers are close together, leave a small review task prepared for the second so you know where to start after the first.",
        "Check the timetable, the instructions you have been given and what you are permitted to carry. Allow time for rest and travel arrangements. If you are tempted to start a very large topic late, identify the part you can learn and then test within the time you have. Use the remaining time on tasks you can finish and check.",
      ],
    },
    {
      id: "adjust-if-you-lose-days-along-the-way",
      heading: "Adjust if you lose days along the way",
      paragraphs: [
        "Keep the exam order visible and protect time to attempt and check questions. Reduce the number of low-priority tasks when you need to make room. If you miss several days, restart with a short check in the next subject and use it to choose the next repair. A revision plan earns its space when it tells you what to open and attempt today. At the end of the day, leave one clear task ready for tomorrow.",
      ],
    },
  ],
} satisfies GuideContent;
