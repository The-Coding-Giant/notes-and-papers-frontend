import type { Guide } from "./types";

export const guide = {
  slug: "class-11-sets-functions-practice",
  title: "Class 11 Sets, Relations and Functions Practice",
  seoTitle: "Class 11 Sets and Functions Practice",
  summary:
    "Solve original questions on set operations, Venn diagrams, domains, ranges and how to identify a function.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Sets let you describe which objects belong in a group. Relations connect objects from two sets, and a function follows a precise rule about how each input is connected to an output. This guide uses original examples to practise reading symbols, filling a Venn diagram and checking domains and ranges. Use the linked mathematics papers to find new problems once you have checked the steps below.",
  sections: [
    {
      id: "specify-the-universe-and-the-group",
      heading: "Specify the universe and the group",
      paragraphs: [
        "Let U be the integers from 1 through 10, A the multiples of 2 in U and B the multiples of 3 in U. Write A = {2, 4, 6, 8, 10} and B = {3, 6, 9}. The universe matters if the question asks for a complement. A complement contains the members of U outside the named set. If the universe changes, the complement may change even if A is described the same way.",
        "In set-builder notation, write the rule and the allowed kind of element. For example, ‘integers x in U such that x is a multiple of 2’ gives the same A as the list. Make the boundary explicit for a phrase such as ‘less than ten’. In the exercise, B includes 9, while 12 lies outside U and is excluded.",
      ],
    },
    {
      id: "compare-intersection-union-and-difference",
      heading: "Compare intersection, union and difference",
      paragraphs: [
        "The intersection A ∩ B contains only 6 because it belongs to both sets. The union A ∪ B contains 2, 3, 4, 6, 8, 9 and 10. List 6 once. The difference A ∖ B contains 2, 4, 8 and 10, while B ∖ A contains 3 and 9. Reading the direction of the difference matters. Circle the set you start from before removing its shared members.",
        "Try the complement of A ∪ B within U. Crossing out the union from 1 to 10 leaves 1, 5 and 7. Verify the result by describing it in words: these are the members of U that are divisible by neither 2 nor 3. If you instead list numbers that miss at least one of the two divisibility rules, you have described a different group.",
      ],
    },
    {
      id: "fill-the-overlap-first",
      heading: "Fill the overlap first",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: two clubs",
          paragraphs: [
            "In an invented class of 30 students, 17 joined the reading club, 14 joined the quiz club and 6 joined both. Put 6 in the overlap. The reading-only region gets 11 and the quiz-only region gets 8. The number in at least one club is 11 + 6 + 8 = 25. Five students attend neither club. Add the four disjoint regions to check that the class total is 30.",
            "Another way to get 25 is 17 + 14 − 6, because the two club counts include the overlap twice. The number who joined exactly one club is 11 + 8 = 19. Exactly one and at least one are different conditions, so name the regions you are adding. Change the overlap to 8 and repeat the calculation while the club totals stay the same. The union then becomes 23.",
          ],
        },
      ],
    },
    {
      id: "read-a-relation-as-ordered-pairs",
      heading: "Read a relation as ordered pairs",
      paragraphs: [
        "Consider a relation from A = {1, 2, 3} to B = {2, 4, 6, 8} that links x to y when y = 2x. The ordered pairs are (1, 2), (2, 4) and (3, 6). The first members come from A and the second members from B. The codomain in the example is B, but the range contains only the values 2, 4 and 6 actually reached.",
        "Try replacing the pair (3, 6) with two pairs (3, 6) and (3, 8). You now have a relation in which input 3 has two outputs. It does not define a function from A to B, because a function must give each input exactly one output. If you remove every pair starting with 3, the resulting relation still fails to be a function from A to B since 3 has no output.",
      ],
    },
    {
      id: "check-allowed-inputs-before-simplifying",
      heading: "Check allowed inputs before simplifying",
      paragraphs: [
        "Take the rule f(x) = (x² − 1)/(x − 1) with real inputs where the denominator is nonzero. Factorising the numerator gives (x − 1)(x + 1). For x ≠ 1, the rule agrees with x + 1. At x = 1, the original fraction is undefined, even though the simplified expression x + 1 has a value there. Keep the restriction attached when you simplify.",
        "On a graph of this example, the line y = x + 1 is missing the point (1, 2). No other x produces y = 2 under that rule, so the range also excludes 2. A quick check is to solve y = x + 1 for x and ask whether that input is allowed. This is useful when finding a range is more difficult than reading it from a supplied list.",
      ],
    },
    {
      id: "check-a-new-example-with-the-definitions",
      heading: "Check a new example with the definitions",
      paragraphs: [
        "For a paper problem, write the universe or the domain next to the question before calculating. When given a diagram, list the actual regions or arrows needed for the result. If you are asked whether a relation is a function, test every input. If asked for a range, list only the outputs that occur and keep repeated values once.",
        "After marking your work, change one condition and explain its effect. Add a new member to the universe, or take away the only arrow from an input. Your practice is complete when you can point to the precise change in the definition that changes your answer.",
      ],
    },
    {
      id: "check-what-happens-when-outputs-repeat",
      heading: "Check what happens when outputs repeat",
      paragraphs: [
        "Let a function send each of the inputs −2, −1, 1 and 2 to its square. The outputs in input order are 4, 1, 1 and 4, so the range is {1, 4}. The repeated outputs are allowed because each individual input has exactly one output. The rule is not one-to-one on this input set. If the domain were just {1, 2}, the outputs would be distinct. This exercise shows why a question about one-to-one behaviour depends on the chosen domain.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 11 Mathematics paper collection",
      href: "/rajasthanboard/class-11/mathematics",
    },
    {
      label: "Mathematics (1104) - RBSE Class 11, 2026",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-mathematics-1104-2026",
    },
    {
      label: "Half Yearly Mathematics 1104 301126 - RBSE Class 11 Half Yearly, 2027",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-half-yearly-mathematics-1104-301126-2027",
    },
  ],
  notes: [
    {
      label: "Sets chapter notes",
      href: "/notes/class-11-maths-chapter-1",
    },
    {
      label: "Relations and Functions chapter notes",
      href: "/notes/class-11-maths-chapter-2",
    },
  ],
  relatedSlugs: ["use-previous-year-papers"],
} satisfies Guide;
