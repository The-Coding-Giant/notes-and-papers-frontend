import type { Guide } from "./types";

export const guide = {
  slug: "class-10-arithmetic-progressions",
  title: "Class 10 Arithmetic Progressions Practice",
  seoTitle: "Class 10 Arithmetic Progressions",
  summary:
    "Find missing terms, count positions and calculate sums with original arithmetic progression examples for Class 10.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "An arithmetic progression changes by the same amount between consecutive terms. To use that idea in a Class 10 question, identify whether the problem asks for a single term, its position or the sum of several terms. The exercises below use original number patterns to help you choose the right quantity and check it before moving to a paper question.",
  sections: [
    {
      id: "test-the-difference-between-consecutive-terms",
      heading: "Test the difference between consecutive terms",
      paragraphs: [
        "Consider 18, 14, 10, 6 and 2. Find each difference using the later term minus the earlier one. Each difference is −4, so this is an arithmetic progression with first term 18 and common difference −4. A negative difference means the terms decrease. Check at least two gaps when a list is supplied, because a single pair can appear in many kinds of sequence.",
        "Compare 3, 6, 12 and 24. The differences are 3, 6 and 12, so this list is not arithmetic. Each number is twice the one before it, a different sort of pattern. When writing an answer, show the differences you compared. The word increasing on its own tells a reader the direction of a change, not whether the change is constant.",
      ],
    },
    {
      id: "count-the-gaps-to-find-one-term",
      heading: "Count the gaps to find one term",
      paragraphs: [
        "The first term is a, and the second is a + d. The third is a + 2d. Moving from the first term to the nth term takes n − 1 steps, so the nth term is a + (n − 1)d. Write whether the question gives a position or a value. The term number starts at one even when the first value is zero or negative.",
      ],
      subsections: [
        {
          heading: "Worked example: find a term in a decreasing list",
          paragraphs: [
            "For 18, 14, 10, 6 and so on, the eighth term is 18 + 7(−4) = −10. You can check by extending the list beyond 2: the next three values are −2, −6 and −10. If you had multiplied by eight, you would have moved one gap too far. Underline the number of gaps in your working and compare it with the requested position.",
          ],
        },
      ],
    },
    {
      id: "test-whether-a-target-is-a-term",
      heading: "Test whether a target is a term",
      paragraphs: [
        "Suppose the question asks whether 71 belongs to 5, 11, 17, 23 and so on. Set a + (n − 1)d equal to 71. Then 5 + 6(n − 1) = 71, which gives n − 1 = 11 and n = 12. The position is a positive whole number, so 71 is the twelfth term.",
        "Now try 72. Subtracting the first term from 72 gives 67, which is not divisible by 6. The potential position would be between two whole numbers, so 72 is skipped. Do not round the position and call the result a term. In an increasing progression, you can check the neighbours: the twelfth term is 71 and the thirteenth is 77.",
      ],
    },
    {
      id: "find-a-sum-by-pairing-the-ends",
      heading: "Find a sum by pairing the ends",
      paragraphs: [
        "Take the first eight terms of 5, 11, 17 and so on. The eighth term is 47. The first and last sum to 52. The second and second-last also sum to 52 because moving inwards adds 6 at one end and subtracts 6 at the other. There are four pairs, so the sum is 4 × 52 = 208.",
        "With an odd number of terms, the same first-plus-last idea still works. The middle term is half the sum of the two ends. For the five terms 4, 7, 10, 13 and 16, the outside pairs each total 20 and the middle term is 10, giving 50. Equivalently, multiply the number of terms by the average of the first and last values. The general sum is n(a + last term)/2.",
      ],
    },
    {
      id: "separate-daily-amounts-from-a-running-total",
      heading: "Separate daily amounts from a running total",
      paragraphs: [
        "Imagine a learner plans 12 minutes of practice on the first day and adds 3 minutes each day for one week. The seventh day's session is 12 + 6 × 3 = 30 minutes. The question ‘how many minutes on day seven’ asks for one term. The question ‘how many minutes across seven days’ asks for a sum. That total is 7(12 + 30)/2 = 147 minutes.",
        "Check the wording for other time units or limits. If an eighth day is included, work out its own session length before adjusting the total. If the question gives several days and asks to reconstruct the first day, let the first term be unknown and write an equation from the stated day. Keep a short line labelling every value you calculated as ‘single term’ or ‘sum’.",
      ],
    },
    {
      id: "show-enough-working-to-locate-the-mistake",
      heading: "Show enough working to locate the mistake",
      paragraphs: [
        "Pick a suitable problem from the Mathematics archive. Start with a line of definitions: first term, common difference, number of terms and the quantity you need. If information is missing, use the given terms or totals to write an equation. Do the algebra before looking at a worked solution.",
        "After checking, rewrite just the part that misled you. For a term found one step late, list the first three positions and their gaps. For a sum that used the wrong final term, identify which term belongs to the requested range. Then try an exercise with a different common difference, perhaps a negative one. Keeping your method stable while the numbers change is better evidence of understanding than successfully repeating the same list from memory.",
      ],
    },
    {
      id: "recover-the-first-term-from-a-pair-of-positions",
      heading: "Recover the first term from a pair of positions",
      paragraphs: [
        "Suppose the third term is 13 and the seventh is 29. The positions are four gaps apart, so the difference is (29 − 13)/4 = 4. The third term is two gaps after the first. Subtract 2 × 4 from 13 to get 5. Check the answer by listing the first three terms as 5, 9 and 13, then finding the seventh from the formula.",
        "If the seventh term had been lower than the third, the difference would be negative. Draw the two positions on a short number line of term indices and count the gaps between them. This separates position from term value when both numbers appear in the same question.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 10 Mathematics paper collection",
      href: "/rajasthanboard/class-10/mathematics",
    },
    {
      label: "Mathematics (S-09) - RBSE Class 10, 2026",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-mathematics-s-09-2026",
    },
    {
      label: "Mathematics 09 - RBSE Class 10 Model Paper, 2027",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-model-paper-mathematics-09-2027",
    },
  ],
  notes: [
    {
      label: "Arithmetic Progressions chapter notes",
      href: "/notes/cbse-class-10-maths-chapter-5",
    },
  ],
  relatedSlugs: ["rbse-class-10-board-exam"],
} satisfies Guide;
