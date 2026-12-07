import type { GuideContent } from "./types";

export const guide = {
  slug: "upsc-prelims-previous-year-papers",
  title: "UPSC Prelims Preparation With Previous Year Papers",
  summary:
    "Use UPSC Prelims papers to practise GS and aptitude, examine guesses, and plan targeted revision.",
  introduction:
    "Previous year papers can help you prepare for the UPSC Civil Services Preliminary Examination by showing you the decisions you make under uncertainty. A correct answer reached through a guess and a correct answer supported by clear reasoning tell you different things. Keep a record of both. The linked Civil Services papers give you starting points for General Studies Paper I and Paper II. Check the current syllabus and examination instructions when deciding how to prepare and how to run a timed rehearsal.",
  sections: [
    {
      id: "find-the-preliminary-papers-and-keep-them-paired",
      heading: "Find the preliminary papers and keep them paired",
      paragraphs: [
        "The UPSC collection includes papers from several examinations. Open the Civil Services section and look for the preliminary paper you intended to practise. Paper I and Paper II serve different study goals. Keep the year and paper name in the file title or notebook so you can return to the right source. When working with a key, verify that it belongs to the same paper version and that the question numbering lines up.",
        "Reserve a paper you have not seen for later. Use an older one to build short sets around topics you have studied, and keep a second paper for a mixed set. You can use the linked 2023 and 2024 Paper I pages to separate those jobs. If you have already read both with solutions, use them for review and choose a less familiar paper for your eventual rehearsal.",
      ],
    },
    {
      id: "classify-questions-by-what-you-needed-to-know",
      heading: "Classify questions by what you needed to know",
      paragraphs: [
        "After a short Paper I set, label questions by topic and by the decision that mattered. You might have needed to distinguish two institutions, place something in time, apply a general idea or understand a qualifier in a statement. Give a question the label that explains the work you had to do. A geography question, for example, can reveal a reasoning error even if you know the location well.",
        "For a wrong answer, write a short note about what would have helped you choose. It might be a missing concept, a specific wording error or a claim you believed because it sounded familiar. If your notes have the concept already, make a recall prompt you can answer without reading them. If the issue was wording, underline the controlling word in the old question and make yourself explain what would change if that word were different.",
      ],
    },
    {
      id: "practise-elimination-with-a-stated-reason",
      heading: "Practise elimination with a stated reason",
      paragraphs: [
        "Before checking the answer, write why you set each option aside. A reason can be an idea you know, a contradiction within the statement or a mismatch with the wording of the question. Take extra care with absolute wording. It can tell you what evidence is needed to judge a claim, and the truth of that claim still depends on its subject. Check explanations for the rejected choices as well as for the chosen answer.",
      ],
      subsections: [
        {
          heading: "Separate uncertainty from errors in knowledge",
          paragraphs: [
            "Mark a confident attempt, an uncertain attempt and a skip while you work. During review, compare choices across those groups. Some errors from confident attempts may come from an idea you have learnt incorrectly. Guessed questions you got right deserve a look because the same guess may fail next time. Keep track of what evidence justified a choice and which steps rested on a feeling. Use the official instructions applicable to your paper when considering how to handle guesses in a full rehearsal.",
          ],
        },
      ],
    },
    {
      id: "give-paper-ii-a-separate-place-in-the-week",
      heading: "Give Paper II a separate place in the week",
      paragraphs: [
        "Use the linked Paper II example to choose appropriate reading or reasoning practice. For a passage, identify the exact claim the question asks about and find the lines that support your choice. Read the options with the passage beside you during review and check for claims that go further than the author. When you struggle with a calculation or reasoning problem, set up the quantities or sketch a relationship and compare your setup with a worked solution.",
        "Do some aptitude practice even during a week when your content revision feels urgent. Keep each session small enough to review completely. If calculation takes time away from reading practice, reserve different blocks for them. If a certain passage type slows you down, practise a small set in which your only aim is to identify the question and find supporting evidence efficiently.",
      ],
    },
    {
      id: "connect-each-paper-to-a-revision-task",
      heading: "Connect each paper to a revision task",
      paragraphs: [
        "End every practice session with a limited set of next actions. For example, redraw a map from memory, compare the roles of two bodies, or read a passage and locate the sentence that supports a decision. A current topic you encountered while studying can be used to test background concepts. For an old question tied to a specific time, verify the context it asked about before using it to revise your present understanding.",
        "During the next session, start with one old error and a fresh question that calls for the same skill. If you can explain why the new answer follows, you have a better sign of progress than remembering the position of an option. Keep the review record small enough to use again before a test. Add a new note only if it tells you what to practise or remember.",
      ],
    },
    {
      id: "run-a-rehearsal-and-review-it-in-two-stages",
      heading: "Run a rehearsal and review it in two stages",
      paragraphs: [
        "Use the paper timing and answer procedures relevant to the practice you are doing. Keep track of where you were when you reached a planned checkpoint. After the session, first examine the decisions made under time pressure. Look for questions you could solve later, passages that consumed too much time and options you changed without adding any evidence.",
        "Then review the actual content. Separate facts you need to learn from reasoning that needs another attempt. Pick a few tasks for the following week and check them on an unfamiliar set. If you improve on timing but still miss the same topic, spend a session on the topic. If you can explain it with the clock off, practise bringing that reasoning back into a timed set.",
      ],
    },
  ],
} satisfies GuideContent;
