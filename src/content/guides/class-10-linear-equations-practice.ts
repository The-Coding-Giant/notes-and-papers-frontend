import type { Guide } from "./types";

export const guide = {
  slug: "class-10-linear-equations-practice",
  title: "Class 10 Linear Equations in Two Variables",
  seoTitle: "Class 10 Linear Equations Practice",
  summary:
    "Turn word problems into a pair of linear equations and check solutions using elimination, substitution and graphs.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "A pair of linear equations describes two conditions that must be true at the same time. In a word problem, one equation may count the items and the other may give their total cost. In a graph, each equation has its own line, and a shared point satisfies both. Use the examples below to practise writing the equations and checking their solution in the original situation.",
  sections: [
    {
      id: "give-each-variable-a-precise-meaning",
      heading: "Give each variable a precise meaning",
      paragraphs: [
        "Suppose a student buys 11 notebooks in two designs. The cheaper design costs ₹20 per notebook and the other costs ₹35. The total is ₹280. Let x be the number of ₹20 notebooks and y the number of ₹35 notebooks. The count gives x + y = 11. The prices give 20x + 35y = 280. Write those meanings before the equations so you can interpret the values you find.",
        "Each term in the second equation represents money. The 20x term gives the total paid for the cheaper design, whereas x alone counts notebooks. If you wrote x + 35y = 280, the first term would still be a count and the second would be a cost. A quick units check can catch the error before you begin elimination.",
      ],
    },
    {
      id: "eliminate-a-variable-using-equal-coefficients",
      heading: "Eliminate a variable using equal coefficients",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: finish the notebook problem",
          paragraphs: [
            "Multiply x + y = 11 by 20 to obtain 20x + 20y = 220. Subtract this from the money equation. The terms with x cancel and you get 15y = 60, so y = 4. From the count equation, x = 7. The quantities are whole numbers, which fits the situation. Check the bill as 7 × 20 + 4 × 35 = 280 and check that 7 + 4 = 11.",
            "Choose your multiplier by looking for a variable whose coefficients can be made equal easily. If the coefficients already have opposite signs, adding the equations may cancel that variable directly. Show the multiplication on both sides of the equation. When subtracting one full equation from another, put brackets around the line you subtract if you tend to lose minus signs.",
          ],
        },
      ],
    },
    {
      id: "use-substitution-when-the-rearrangement-is-simple",
      heading: "Use substitution when the rearrangement is simple",
      paragraphs: [
        "From x + y = 11, write x = 11 − y. Substituting into the money equation gives 20(11 − y) + 35y = 280. Distributing the 20 leaves 220 + 15y = 280, so you reach the same y = 4. The bracket matters because the 20 multiplies both terms inside it. Recover x from the rearrangement and check both original conditions.",
        "For another example, suppose x − y = 3 and 2x + y = 12. Write x = y + 3 and substitute to get 2(y + 3) + y = 12. Then 3y = 6, so y = 2 and x = 5. You could also add the original equations to eliminate y immediately. Comparing both starts teaches you to choose a short route without memorising a preference.",
      ],
    },
    {
      id: "read-the-number-of-solutions-from-the-two-conditions",
      heading: "Read the number of solutions from the two conditions",
      paragraphs: [
        "The equations x + y = 5 and 2x + 2y = 10 describe the same condition. Doubling the first gives the second. Their graphs lie on the same line, so infinitely many ordered pairs satisfy the equations. If a word problem restricts x and y to whole numbers, the set of permitted choices may be smaller. Check those restrictions separately after looking at the two lines.",
        "If the second equation were 2x + 2y = 12 instead, it would demand x + y = 6. A pair cannot have a sum of both 5 and 6. The lines are parallel and distinct, so there is no solution. After eliminating a variable, a statement like 0 = 2 signals a contradiction. A statement like 0 = 0 signals that the equations give the same condition, provided the original equations each describe a line.",
      ],
    },
    {
      id: "use-a-graph-to-check-an-ordered-pair",
      heading: "Use a graph to check an ordered pair",
      paragraphs: [
        "For x + y = 5, use points (0, 5) and (5, 0). For x − y = 1, use (1, 0) and (3, 2). Plot each pair on the same axes and draw its line. The lines meet at (3, 2). Confirm the point by substituting the coordinates into both equations. The sum is 5 and the difference is 1.",
        "Read the intersection in x, y order and mark the scale on each axis. If the drawing only supports an approximate answer, say so or verify it algebraically when the question allows. An accurate intersection should satisfy both equations. If one line misses it, check the points used to draw that line before changing the intersection.",
      ],
    },
    {
      id: "check-the-answer-against-the-context",
      heading: "Check the answer against the context",
      paragraphs: [
        "Write the final result in the language of the prompt. The notebook answer is seven cheaper notebooks and four of the other design. The pair (7, 4) is only meaningful once you know how x and y were defined. If the result is negative or fractional in a counting problem, check your equations and the given conditions before rounding anything.",
        "Choose a suitable question from the linked Mathematics papers or the chapter notes. After solving it, make one change to the original problem and predict what happens. If 11 notebooks were bought for ₹265 instead, removing ₹15 from the total replaces one ₹35 notebook with a ₹20 one. Check that prediction by changing the constant in the equation and solving again. This shows how the answer depends on the second condition.",
      ],
    },
    {
      id: "check-a-problem-where-the-order-changes",
      heading: "Check a problem where the order changes",
      paragraphs: [
        "In a two-digit number, let a be the tens digit and b the units digit. The number is 10a + b, while reversing the digits gives 10b + a. Suppose the digits sum to 9 and the original number exceeds its reverse by 27. The subtraction simplifies to 9a − 9b = 27, or a − b = 3.",
        "Combine a + b = 9 with a − b = 3 to get 2a = 12. Hence a = 6 and b = 3. The number is 63 and its reverse is 36. This check uses both the digit sum and the difference between the actual numbers, rather than comparing the digit values alone.",
        "If reversing digits puts zero first, check the question's wording before reporting the result. In this example both digits are nonzero, so both arrangements produce two-digit numbers.",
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
      label: "Pair of Linear Equations in Two Variables chapter notes",
      href: "/notes/cbse-class-10-maths-chapter-3",
    },
  ],
  relatedSlugs: ["rbse-class-10-board-exam"],
} satisfies Guide;
