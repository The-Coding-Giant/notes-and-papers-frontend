import type { Guide } from "./types";

export const guide = {
  slug: "class-9-algebraic-identities",
  title: "Class 9 Algebraic Identities and Factorisation",
  seoTitle: "Class 9 Algebraic Identities Practice",
  summary:
    "Practise expansion, factorisation, sign checks and numerical shortcuts with original Class 9 algebra examples.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "An identity is an equation that holds for every allowed value of its variables. In Class 9 algebra, you can use identities to expand expressions, recognise factors and check calculations. Practise moving in both directions. Expanding starts with a product and gives a sum. Factorising starts with a sum or difference and writes it as a product.",
  sections: [
    {
      id: "build-a-square-from-two-brackets",
      heading: "Build a square from two brackets",
      paragraphs: [
        "Write (x + 4)² as (x + 4)(x + 4). Each term in the first bracket multiplies each term in the second. The products are x², 4x, 4x and 16, which combine to x² + 8x + 16. The middle term appears because there are two cross products. Draw a rectangle divided into four parts if it helps you remember where those products come from when x represents a positive length.",
        "Try (x − 4)² next. The middle terms are now −4x and −4x, while the final product of −4 and −4 is positive 16. The result is x² − 8x + 16. Read the three terms aloud in order and compare them with the result for (x + 4)². When you square a difference, only the middle term changes sign between these two examples.",
      ],
    },
    {
      id: "recognise-a-difference-of-squares",
      heading: "Recognise a difference of squares",
      paragraphs: [
        "In (x + 4)(x − 4), the middle products are +4x and −4x, so they cancel. The constant product is −16. That explains why the result is x² − 16. Factoring works in reverse: write x² − 16 as (x + 4)(x − 4). If you are asked to solve x² − 16 = 0, either factor can be zero, so x can be 4 or −4.",
        "Now try 25m² − 9n². Identify the squares as (5m)² and (3n)² before writing (5m + 3n)(5m − 3n). Expand your factors to check both the coefficient of m² and the coefficient of n². If the expression has a plus between the two squares, the same pair of factors would recreate a minus, so this particular identity does not apply.",
      ],
    },
    {
      id: "check-whether-a-trinomial-is-a-perfect-square",
      heading: "Check whether a trinomial is a perfect square",
      paragraphs: [
        "To test 4p² − 12p + 9, identify 2p and 3 as the expressions that square to the first and last terms. The middle term in (2p − 3)² is −2 × 2p × 3 = −12p. All three terms agree, so the factorised form is (2p − 3)², or (2p − 3)(2p − 3). State both factors if the question asks for them.",
        "Compare this with 4p² − 10p + 9. Its first and last terms look the same, but the middle term fails the perfect-square check. If you write (2p − 3)² anyway, expanding will give −12p in the middle. Label the outcome of your check as ‘does not match this identity’. That leaves you free to try a different method if the question asks for further work.",
      ],
    },
    {
      id: "use-an-identity-with-numbers",
      heading: "Use an identity with numbers",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: square a number near 100",
          paragraphs: [
            "Rewrite 98 as 100 − 2. Then 98² = 100² − 2 × 100 × 2 + 2² = 10,000 − 400 + 4 = 9,604. Writing 100 − 2 inside brackets first makes it clear which values take the place of the two terms. Check the size of the result: 98² should be a little less than 100² because 98 is positive and below 100.",
            "Try multiplying 103 by 97. These are equally far from 100, so write (100 + 3)(100 − 3). The difference of squares gives 10,000 − 9 = 9,991. Draw the products separately if you want to check that the two terms with 300 cancel. Then make your own example around 50 with numbers that differ from 50 by the same amount.",
          ],
        },
      ],
    },
    {
      id: "use-substitution-as-a-check-with-limits",
      heading: "Use substitution as a check with limits",
      paragraphs: [
        "Suppose you wrote (x + 5)² = x² + 25. Substituting x = 1 gives 36 on the left and 26 on the right, so the proposed identity is false. Substituting x = 0 would give 25 on both sides and miss the error. Testing one case can reveal a mistake when the two results differ. Matching at one value leaves the general claim to be proved by expansion.",
        "When you compare an answer with your notes, try an easy nonzero value that makes the arithmetic clear. Keep the test separate from your proof. If the proof uses a product of two brackets, list the four terms before collecting like terms. This lets you pinpoint whether a failing test came from a missing term, a sign error or a different mistake.",
      ],
    },
    {
      id: "practise-choosing-the-first-step",
      heading: "Practise choosing the first step",
      paragraphs: [
        "Pick a suitable algebra question from the linked archive and circle the requested form. If asked to expand, your final line should show the combined terms. If asked to factorise, finish with factors and check by multiplying. If asked to evaluate a number, write what the two parts represent and give the actual numerical result.",
        "Build a short revision pair using 9a² − 12a + 4 and 9a² − 4. One is (3a − 2)² and the other is (3a − 2)(3a + 2). Explain precisely which middle term tells you that the first is a perfect square. Then choose new coefficients and create a similar pair, so you practise recognising the structure instead of memorising those particular answers.",
      ],
    },
    {
      id: "find-a-missing-coefficient",
      heading: "Find a missing coefficient",
      paragraphs: [
        "Suppose x² + kx + 49 is the square of x + 7. Expanding gives x² + 14x + 49, so k = 14. If the bracket is x − 7 instead, the coefficient is −14. Both choices give a final term of 49. The sign of the middle term tells you which bracket was squared.",
        "Try the same question for 9x² + kx + 16 and a bracket starting with 3x. Use 4 or −4 for the constant. The possible middle coefficients are 24 and −24. You can check either answer by multiplying one cross term, doubling it and comparing it with kx. The first and last terms are already accounted for by the two squares.",
        "Check that both expressions satisfy the identity with x = 2 before moving on. A substitution is a check on the arithmetic, while multiplying the brackets is what establishes the result for every x.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 9 Mathematics paper collection",
      href: "/rajasthanboard/class-9/mathematics",
    },
    {
      label: "Mathematics (903) - RBSE Class 9, 2026",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-mathematics-903-2026",
    },
    {
      label: "Half Yearly Mathematics 903 051226 - RBSE Class 9 Half Yearly, 2027",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-half-yearly-mathematics-903-051226-2027",
    },
  ],
  notes: [
    {
      label: "Exploring Algebraic Identities chapter notes",
      href: "/notes/class-9-maths-chapter-4",
    },
  ],
  relatedSlugs: ["rbse-class-9-10-maths-half-yearly-papers"],
} satisfies Guide;
