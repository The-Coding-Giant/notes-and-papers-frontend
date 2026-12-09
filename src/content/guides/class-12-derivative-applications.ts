import type { Guide } from "./types";

export const guide = {
  slug: "class-12-derivative-applications",
  title: "Class 12 Applications of Derivatives Practice",
  seoTitle: "Class 12 Applications of Derivatives",
  summary:
    "Use derivative signs, turning points and endpoint checks to solve original Class 12 optimisation exercises.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "A derivative tells you the local rate of change of a function. In Class 12, you can use its sign to describe where the function rises or falls and look for maxima and minima. The exercises here separate three decisions: define the allowed input values, find the candidates and compare the answers in the original problem.",
  sections: [
    {
      id: "start-with-the-quantity-and-the-domain",
      heading: "Start with the quantity and the domain",
      paragraphs: [
        "Suppose a question asks you to maximise the area of a rectangle with perimeter 20 metres. Let x be one side in metres. The other side is 10 − x, so the area is A(x) = x(10 − x) in square metres. Both lengths must be positive for a proper rectangle, so 0 < x < 10. A formula may be written for every real x, but the original problem only permits a particular interval.",
        "Write the quantity and domain before taking the derivative. If a problem says that a side must be at least 2 metres and at most 6 metres, those limits constrain the choice. If the variable is the number of items, check whether the problem expects a continuous model or an integer choice. The best fractional value from a model can help you find candidates, but the written answer must satisfy the original restriction.",
      ],
    },
    {
      id: "read-the-sign-on-both-sides-of-a-critical-point",
      heading: "Read the sign on both sides of a critical point",
      paragraphs: [
        "For the rectangle, A′(x) = 10 − 2x. The derivative is zero at x = 5. For x below 5, the derivative is positive and the area increases as x increases. For x above 5, the derivative is negative and the area decreases. The sign changes from positive to negative, giving a maximum there. The other side is also 5 metres and the area is 25 square metres.",
        "A derivative equal to zero does not always give a turning point. Take f(x) = x³. Its derivative is 3x², which is positive on both sides of zero even though it vanishes at zero. The function increases through that stationary point. Show the signs on both sides rather than concluding from f′(x) = 0 alone.",
      ],
    },
    {
      id: "build-a-sign-chart-for-more-than-one-candidate",
      heading: "Build a sign chart for more than one candidate",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example with two stationary points",
          paragraphs: [
            "Let f(x) = x³ − 3x. Then f′(x) = 3x² − 3 = 3(x − 1)(x + 1). The zeros are −1 and 1. Test a value below −1, between the two zeros and above 1. The signs are positive, negative and positive, respectively. Therefore f has a local maximum at x = −1 and a local minimum at x = 1. Their values are 2 and −2.",
            "Mark the subtraction carefully when calculating f(−1). It is (−1)³ − 3(−1), or −1 + 3 = 2. Keep the x-coordinate and the function value in separate columns. A question asking where a maximum occurs wants the x-value, while one asking for the maximum value wants f(x).",
          ],
        },
      ],
    },
    {
      id: "check-endpoints-when-they-are-allowed",
      heading: "Check endpoints when they are allowed",
      paragraphs: [
        "On the closed interval [−2, 3], use the same function f(x) = x³ − 3x. The interior candidates are still −1 and 1. The endpoint values are f(−2) = −2 and f(3) = 18. Compare all four results: −2, 2, −2 and 18. The greatest value on this interval is 18 at the right endpoint. The least value is −2 at both x = −2 and x = 1.",
        "The fact that f has a local maximum at −1 does not make it the largest value on the whole interval. When the problem asks for absolute extrema on a closed interval and the function is continuous there, list allowable endpoints along with the interior candidates. Include any point of the domain where the derivative does not exist and could be an extremum. On an open interval, a boundary value might be approached without being attained.",
      ],
    },
    {
      id: "separate-a-rate-from-the-total-quantity",
      heading: "Separate a rate from the total quantity",
      paragraphs: [
        "If the position of a particle along a line is modelled by s(t) = t² + 2t metres, with t in seconds, then s′(t) = 2t + 2 metres per second. At t = 3 the rate is 8 metres per second, while s(3) is 15 metres. One answer describes how rapidly the position changes at that moment. The other describes the position itself.",
        "To check a calculus answer, name the quantity in words and give the unit. For an area in square metres changing with a side length in metres, the derivative measures change in area per metre. For velocity derived from position, the time unit enters the denominator. This check gives you another way to spot when the question wanted the original function rather than its derivative.",
      ],
    },
    {
      id: "review-a-past-paper-solution-from-start-to-finish",
      heading: "Review a past-paper solution from start to finish",
      paragraphs: [
        "Pick an applications question from the archive or notes and write the objective function before opening another solution. List domain, derivative, candidates and evaluation in that order. At the end, answer in the units and terms of the original problem. If your candidate is outside the domain, leave it out and explain why instead of rounding it into the permitted interval.",
        "Try the rectangle question again with x restricted to [2, 4]. The derivative remains positive across that interval, so the largest area occurs at x = 4, with the other side 6 and area 24 square metres. The same formula can give a different answer when the allowed inputs change. Compare your two solutions and underline where the restriction changed the decision.",
      ],
    },
    {
      id: "check-a-corner-where-the-derivative-is-undefined",
      heading: "Check a corner where the derivative is undefined",
      paragraphs: [
        "Consider f(x) = |x − 2| on [0, 5]. The function decreases until x = 2 and increases afterwards. The derivative is −1 to the left of 2 and +1 to the right, so it is undefined at the corner. The lowest value is still 0 at that point. Compute the endpoints as f(0) = 2 and f(5) = 3. The highest value on this interval is 3. This example shows why solving f′(x) = 0 alone can miss the minimum.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 12 Mathematics paper collection",
      href: "/rajasthanboard/class-12/mathematics",
    },
    {
      label: "Mathematics (SS-15) - RBSE Class 12, 2026",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-mathematics-ss-15-2026",
    },
    {
      label: "Mathematics 15 - RBSE Class 12 Model Paper, 2027",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-model-paper-mathematics-15-2027",
    },
  ],
  notes: [
    {
      label: "Application of Derivatives chapter notes",
      href: "/notes/class-12-maths-chapter-6",
    },
  ],
  relatedSlugs: ["use-previous-year-papers"],
} satisfies Guide;
