import type { GuideContent } from "./types";

export const guide = {
  slug: "rtu-btech-semester-preparation",
  title: "RTU B.Tech Semester Exam Preparation",
  summary:
    "Match RTU papers to your branch and practise the calculations, derivations and diagrams your subjects demand.",
  introduction:
    "An engineering semester can leave you with lecture notes, lab work and past papers spread across several folders. Start by bringing one subject together. Use its current syllabus to make a checklist, find a relevant Rajasthan Technical University paper and try a few questions on blank sheets. Your attempts will tell you whether you need to study the underlying concept, improve the working or learn to finish within a reasonable time.",
  sections: [
    {
      id: "match-the-paper-to-your-subject-and-branch",
      heading: "Match the paper to your subject and branch",
      paragraphs: [
        "Open the RTU collection, select your course and look up the semester and subject. Verify the title and code against your own syllabus when the code is available. The CS-related, Mechanical Engineering and Civil Engineering course pages are useful starting points for different branches. A topic in another branch may make a helpful extra problem when it overlaps with your course, but check the rest of that paper before using it as an exam rehearsal.",
        "Make a topic list from the syllabus and write an example task beside each topic. Include a calculation, an explanation, a diagram or a derivation wherever that makes sense. Past questions show ways a topic has been asked. Your list should also cover topics that appear in your syllabus but are missing from the papers you opened. Use tutorial questions or class exercises to practise those gaps.",
      ],
    },
    {
      id: "turn-lecture-examples-into-blanksheet-problems",
      heading: "Turn lecture examples into blank-sheet problems",
      paragraphs: [
        "Read a worked example and close the notes. Write the goal, the given values and the rule you plan to use. For a mechanics problem, draw a suitable diagram and show your direction convention. For a circuits problem, decide how to label the currents and voltages before writing equations. For a computing problem, work through a small input before claiming the method works. Treat these as examples of the routine and use the methods taught in your subject.",
        "When you reach a different result from the worked example, compare your setup before checking the arithmetic. An incorrect reference direction or unit conversion can ruin several correct lines of algebra. Circle the first mismatched line, solve the problem again and try a case where one input changes. If you also changed your approach, write why. This tells you whether the original method was understood well enough to use on a different problem.",
      ],
    },
    {
      id: "prepare-derivations-and-diagrams-as-separate-skills",
      heading: "Prepare derivations and diagrams as separate skills",
      paragraphs: [
        "A derivation is easier to learn when you know the starting assumptions and the meaning of the result. Write the starting equation without looking. Name the assumption behind an important step, then complete the algebra. Once you have a result, try a simple limiting case if it applies. When you cannot explain one step, practise just that transition and return to the full derivation later.",
        "For a diagram, practise drawing the parts in a sequence you can repeat under pressure. Leave enough space to label arrows, axes or components. After drawing, explain what the diagram shows in one or two sentences as if you were answering a classmate. When a question asks for a sketch as well as a discussion, connect the two. Refer to labels in the explanation so the person reading it can follow your reasoning.",
      ],
      subsections: [
        {
          heading: "Bring useful lab work into theory revision",
          paragraphs: [
            "Choose one lab exercise that shares a concept with a theory subject. Explain how the instrument, procedure or program illustrates the idea. Recall what would change if a reading drifted, a component were swapped or an input were invalid, depending on the exercise. Use your notebook to check the answer after your attempt. This gives you a concrete example when a written question asks about application, measurement or limitations.",
          ],
        },
      ],
    },
    {
      id: "set-targets-for-a-crowded-semester",
      heading: "Set targets for a crowded semester",
      paragraphs: [
        "Choose an outcome for each block in the time you have around classes, labs and submissions. For example, solve a problem without looking at the method, or write a derivation that correctly states its assumptions. Leave enough time in the block to check the answer. If you have several pending subjects, use short gaps to recall formulas or organise questions, and keep longer blocks for multi-step working.",
        "Make a page that lists errors by subject. Put a repeat date next to any mistake you expect to make again. A lost sign can get a short drill with different conventions. A repeated failure to choose a method may need a fresh lesson and two examples compared side by side. Avoid scheduling a full paper every night if that leaves you with no time to check the work.",
      ],
    },
    {
      id: "rehearse-for-an-actual-paper",
      heading: "Rehearse for an actual paper",
      paragraphs: [
        "When enough topics are ready, attempt a past paper or a realistic set under timed conditions. Read its instructions and use the current instructions for your own exam when you are planning that exam. Practise writing a clean start to each answer, showing the intermediate results that matter, and leaving space when you decide to come back. Mark the point you reached when the clock stops. Finish after the clock only if you want to diagnose questions you did not reach.",
        "Check completion separately from correctness. If you left a problem halfway done because of time, try finishing it with the clock off. If you still cannot finish, fix the skill gap before repeating the whole rehearsal. If the method was sound, practise making the setup quicker and moving on at the checkpoint you planned.",
      ],
    },
    {
      id: "review-your-shortest-useful-notes-before-the-exam",
      heading: "Review your shortest useful notes before the exam",
      paragraphs: [
        "Build a small sheet with formulas, conditions and mistakes you actually made. For each formula, recall at least one situation where you would use it. For each repeated error, write a check you can perform on the answer sheet. In the final revision block, redraw one useful figure, redo one weak step and check the current paper instructions. Leave some time to organise permitted materials and rest. You want to arrive able to do familiar work steadily.",
      ],
    },
  ],
} satisfies GuideContent;
