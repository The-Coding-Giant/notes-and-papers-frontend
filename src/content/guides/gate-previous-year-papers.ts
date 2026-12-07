import type { GuideContent } from "./types";

export const guide = {
  slug: "gate-previous-year-papers",
  title: "GATE Preparation With Previous Year Papers",
  summary:
    "Select papers for your GATE discipline, practise choosing a method, and review technical errors under timed conditions.",
  introduction:
    "Previous year papers for GATE help you practise recognising which method a problem needs. That decision is easy to miss when a textbook exercise follows the chapter that teaches the method. The GATE collection on Notes & Papers is organised by paper. Start with the code you are preparing for, use older questions to fill gaps, and keep a matching paper unseen for a rehearsal. Check the current syllabus and instructions for your own paper before deciding which examples to use.",
  sections: [
    {
      id: "pick-the-paper-code-and-record-the-set",
      heading: "Pick the paper code and record the set",
      paragraphs: [
        "Use the paper code to narrow your search. The linked Computer Science examples are for CS. The Civil Engineering and Mechanical Engineering examples are for CE and ME. Look at the title, year and any set number before using a question. If there are several sets in one year, keep the labels distinct and match each one to its own key or worked solutions where available.",
        "Compare the topics in the older paper with your current syllabus. If an unfamiliar topic is outside your syllabus, set it aside. If a current topic is hard to find in the old papers you have, use other study exercises to practise it. Keep a simple list that records the questions you have already read, questions you tried on your own and one paper you have kept untouched. That makes your later practice results easier to interpret.",
      ],
    },
    {
      id: "learn-to-recognise-the-method-without-a-chapter-label",
      heading: "Learn to recognise the method without a chapter label",
      paragraphs: [
        "Start with small groups of relevant questions and give them topic labels after you solve them. For a computing problem, you might need to trace behaviour on a small input before making a claim. For a mechanics problem, a diagram can show which forces or conditions matter. In a maths problem, write the assumptions that let you use a particular result. Use the questions from your own paper to decide which of these habits to practise.",
        "After completing a set, pick one question and name the clue that led to your method. Then find another question where that clue is expressed differently. For instance, a familiar operation might be described in words instead of symbols. If you can spot the same underlying structure in the second question, your practice is starting to carry over. If you need the chapter title to begin, compare two neighbouring methods and find a feature that tells you when to use each.",
      ],
    },
    {
      id: "keep-your-working-short-and-checkable",
      heading: "Keep your working short and checkable",
      paragraphs: [
        "Start a numerical problem with what is given and what must be found. Write down the quantities and units where those matter. Choose a rule and check its conditions. If you have more than one approach, compare a direct setup with any shorter route you know. Give yourself a way to catch a sign error, a unit problem or an impossible scale before settling on the result. For a logic problem, use a small example that could show you where the argument fails.",
        "Record intermediate results that you might need to recover if you leave a question. A page full of unrelated numbers will be difficult to return to under time pressure. In your practice, also note how you handled precision instructions where present. If the last step is rounding, keep enough information in the earlier steps to understand how you reached the value.",
      ],
      subsections: [
        {
          heading: "Check the response format before answering",
          paragraphs: [
            "Read the directions that come with each question. Pay attention to whether you must select an option, record a numerical value or follow another response format. When a question has a request about units or accuracy, check that your response follows it. Use the current exam guidance for decisions about attempting or skipping different questions. An old paper's instructions can help you practise that paper, and you can check separately which instructions apply this time.",
          ],
        },
      ],
    },
    {
      id: "turn-a-wrong-answer-into-a-fresh-drill",
      heading: "Turn a wrong answer into a fresh drill",
      paragraphs: [
        "Check the final answer and the steps that led to it. If your answer agrees with the key but your working relies on a wrong assumption, fix the assumption. If a formula was correct but you used the wrong variable from the question, write a note on how to identify it. If you got stuck choosing a method, compare your reasoning with a worked example and retest it on another problem.",
        "Give each mistake a task and a repeat date. For example, redraw a diagram for a different loading case, trace an algorithm with an edge input or revise which condition makes a formula valid. On the repeat date, begin from the question with the solution closed. When the same issue survives a second attempt, return to the smallest topic that explains it and practise a simpler problem.",
      ],
    },
    {
      id: "make-time-for-mixed-work-and-aptitude",
      heading: "Make time for mixed work and aptitude",
      paragraphs: [
        "As topics become familiar, build small sets with questions from different topics. Choose the method independently and check your timing after the set. If aptitude practice is part of your preparation, give it a regular place in the week so it gets reviewed alongside technical work. Use the requirements relevant to your chosen paper to build a rehearsal that reflects the work you expect.",
        "Try a small change in question order only when your practice rules permit it. Check whether the change helped you complete more of the work you could already do. Keep notes on the questions that took time and returned little progress. Practise recognising when to move on, then test whether you can return to the problem and finish it without redoing the entire setup.",
      ],
    },
    {
      id: "use-a-full-paper-to-measure-what-needs-work",
      heading: "Use a full paper to measure what needs work",
      paragraphs: [
        "Attempt the unseen paper in a single sitting with appropriate timing and materials. Mark where you were at your checkpoints and stop when the session ends. Review questions you skipped as carefully as those you answered. Some will reveal topics to revisit. Others will show that you spent too long on an earlier problem and missed a question you could solve. Choose the next practice session based on that distinction, and keep your worked corrections for your final review.",
      ],
    },
  ],
} satisfies GuideContent;
