import type { Guide } from "./types";

export const guide = {
  slug: "class-12-accountancy-practice",
  title: "Class 12 Accountancy Practice with Previous Year Papers",
  seoTitle: "Class 12 Accountancy Practice with RBSE",
  summary:
    "Use worked examples and RBSE papers to practise partnership ratios, cash flow adjustments and clear Accountancy working notes.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Class 12 Accountancy problems are easier to check when every figure has a place and a reason. A tidy format helps you see which figures come from the question and which you worked out yourself. This guide uses original exercises on partnership ratios and cash flow, then shows how to practise those skills with RBSE papers. Check your own chapter list and the wording of each exercise before you start.",
  sections: [
    {
      id: "read-the-task",
      heading: "Read what the question wants you to prepare",
      paragraphs: [
        "Underline the name of the account, statement or ratio you are asked to produce. Then circle any date, instruction or condition that changes the treatment of a figure. Two questions can give you similar information and ask you to prepare different things. Check whether the question wants an entire account, a particular working note or a value to carry into another part.",
        "Make a rough list of the adjustments before you copy figures into a format. Next to each adjustment, write which part of the solution will use it. For a question with several steps, give each working note a short name so you can refer to it later. At the end, look back at your list and check that all the relevant adjustments were dealt with.",
      ],
    },
    {
      id: "partnership",
      heading: "Keep old, new and sacrificing shares separate",
      paragraphs: [
        "Write each partner’s old share on the left and new share on the right. Convert ratios to fractions before subtracting them. The sacrificing share for an existing partner is their old share minus their new share. If the result is negative, that partner gained share. Read the wording carefully to see how the new partner’s share is acquired.",
      ],
      subsections: [
        {
          heading: "Worked example: admitting a third partner",
          paragraphs: [
            "Asha and Dev share profits in the ratio 3:2. Farah joins and receives one fifth of future profits, taken equally from Asha and Dev. Each existing partner gives up one tenth. Asha goes from three fifths to one half. Dev goes from two fifths to three tenths. Farah receives two tenths. Expressed in tenths, the new profit-sharing ratio is 5:3:2. The sacrificing ratio of Asha to Dev is 1:1 because each gave up the same fraction.",
            "Check your answer by adding the new fractions. Five tenths, three tenths and two tenths add to one. Now change the exercise so Farah’s whole share comes from Asha. The new shares are two fifths, two fifths and one fifth, giving 2:2:1. This comparison lets you see how the source of the incoming partner’s share changes the calculation even though Farah gets the same fraction.",
          ],
        },
      ],
    },
    {
      id: "cash-flow",
      heading: "Explain each sign in a cash flow working",
      paragraphs: [
        "For an indirect-method operating cash flow practice question, use the profit starting point specified by the exercise. List any adjustments separately and check what they do to cash. Depreciation charged in arriving at that profit is a non-cash expense, so add it back in this working. An increase in trade receivables is generally deducted when adjusting for operating working capital in a basic exercise. An increase in trade payables is generally added in the same setting.",
        "Suppose an exercise gives profit before tax of ₹50,000 after charging ₹6,000 depreciation. Trade receivables rise by ₹4,000 and trade payables rise by ₹3,000. Assume these are the only adjustments and the exercise asks for cash generated from operations before tax. Start at ₹50,000, add ₹6,000, deduct ₹4,000 and add ₹3,000. The result is ₹55,000. Next to each figure, write whether it reverses a non-cash charge or adjusts for a difference between amounts recorded and amounts settled.",
      ],
    },
    {
      id: "working-notes",
      heading: "Leave enough working for someone else to follow",
      paragraphs: [
        "Give each working note a name that describes its job. A heading such as Calculation of new profit shares is useful when several ratios appear in one answer. Write the source values, operation and result in that order. If the result goes into a later account, use the same name there. A reader should be able to trace the value without guessing which numbers you combined.",
        "Keep a bracket or minus sign with a deduction when you transfer a figure. A wrong sign can change several totals even if each addition is done carefully. After transferring a result, compare the label and the sign in both locations. If you change one entry during a check, follow it through to any subtotal it affects.",
      ],
    },
    {
      id: "check-the-result",
      heading: "Check totals and their meaning",
      paragraphs: [
        "When a problem calls for accounts to balance, compare both sides and check that the balance is carried to the right place. Then look for a missing adjustment or an entry that appears twice. Matching totals can coexist with errors, such as putting equal amounts on the wrong accounts. Use the nature of each entry as well as the arithmetic when you proofread.",
        "In ratios, check that the figures answer the same question. A profit-sharing ratio describes how profits are divided. A sacrificing ratio shows how much share the existing partners gave up. Before moving on from a result, say what it measures in a few words. If your own label describes the wrong thing, inspect the figures you used.",
      ],
    },
    {
      id: "practice-with-papers",
      heading: "Use a second paper to test the correction",
      paragraphs: [
        "Choose a paper from the archive and mark questions on topics you have already studied. Try one partnership or cash flow question if a suitable one is available. After checking, write down the first correction you would make. It might be tracing how an incoming partner obtained their share, giving a working a clearer label or explaining why a change in working capital has a particular sign.",
        "Choose a different prompt on the same topic and solve it on a fresh page. Cover the earlier answer and keep your working visible. Compare the first step in both solutions after finishing. If your selected correction now appears in the right place, build on it by trying a longer question with several adjustments. Bring either attempt to class if two treatments still seem possible.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 12 Accountancy paper collection",
      href: "/rajasthanboard/class-12/accountancy",
    },
    {
      label: "RBSE Class 12 Accountancy final paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-accountancy-ss-30-2026",
    },
    {
      label: "RBSE Class 12 Accountancy final paper (2025)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-accountancy-ss-30-2025",
    },
    {
      label: "RBSE Class 12 Accountancy model paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-model-paper-accountancy-2026",
    },
  ],
  notes: [
    {
      label: "Admission of a Partner chapter notes",
      href: "/notes/class-12-accountancy-part-1-chapter-2",
    },
    {
      label: "Cash Flow Statement chapter notes",
      href: "/notes/class-12-accountancy-part-2-chapter-6",
    },
  ],
  relatedSlugs: ["use-previous-year-papers", "last-30-days-revision-plan"],
} satisfies Guide;
