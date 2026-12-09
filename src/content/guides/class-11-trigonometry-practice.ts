import type { Guide } from "./types";

export const guide = {
  slug: "class-11-trigonometry-practice",
  title: "Class 11 Trigonometry: Angles and Identities",
  seoTitle: "Class 11 Trigonometry Practice",
  summary:
    "Convert radians and degrees, use quadrant signs and check the domains of trigonometric identities in worked exercises.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Class 11 trigonometry uses angles as rotations and connects them to points on the unit circle. A reliable answer starts with the angle unit, then checks the quadrant and any restrictions on an identity or equation. These original exercises cover all three steps. Draw the circle or write the angle conversion whenever a sign or a value is unclear.",
  sections: [
    {
      id: "convert-between-degrees-and-radians",
      heading: "Convert between degrees and radians",
      paragraphs: [
        "A full turn is 360 degrees or 2π radians. Therefore 180 degrees is π radians. To convert 150 degrees, multiply by π/180 to get 5π/6 radians. To convert 7π/4 radians back, multiply by 180/π to get 315 degrees. Keep the conversion factor visible so it is clear why π cancels in one direction and appears in the other.",
        "If an exercise gives the radius as 6 cm and an angle of π/3 radians, the corresponding arc length in that circle is rθ = 6 × π/3 = 2π cm. The formula uses the angle in radians. If the angle is written as 60 degrees, convert it before multiplying by the radius. A formula can be remembered correctly and still give the wrong result if the angle unit is wrong.",
      ],
    },
    {
      id: "decide-the-signs-from-the-quadrant",
      heading: "Decide the signs from the quadrant",
      paragraphs: [
        "On the unit circle, the coordinates of the point at angle θ are (cos θ, sin θ). In quadrant II the x-coordinate is negative and the y-coordinate is positive. For 150 degrees, or 5π/6, the reference angle is 30 degrees. Thus the cosine is −√3/2 and the sine is 1/2. Because tangent is sine divided by cosine where the cosine is nonzero, the tangent is −1/√3.",
        "Try the same reference angle in quadrant IV: 330 degrees. The cosine becomes positive and the sine negative, so tangent is again negative. The signs are easier to justify if you sketch the point first. Near the axes, check whether either coordinate is actually zero. For example, at 90 degrees the cosine is zero, making the tangent undefined.",
      ],
    },
    {
      id: "use-periodicity-with-complete-turns",
      heading: "Use periodicity with complete turns",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: reduce an angle without changing its endpoint",
          paragraphs: [
            "Start with 765 degrees. Subtract two full turns to get 45 degrees. Sine and cosine are the same as at 45 degrees because the point on the unit circle has the same final position. For −315 degrees, adding one turn also gives 45 degrees. Write the turns you added or removed, especially if your answer has to show how you got the reference angle.",
            "Tangent has period 180 degrees wherever defined. You can see why by comparing opposite points on the circle. Both sine and cosine change sign, so their quotient stays the same. This reasoning does not give a value at points where the cosine is zero. First check that the tangent exists for the angle you are evaluating.",
          ],
        },
      ],
    },
    {
      id: "check-where-an-identity-is-defined",
      heading: "Check where an identity is defined",
      paragraphs: [
        "The identity sin² θ + cos² θ = 1 follows from the unit circle equation x² + y² = 1. Dividing it by cos² θ gives tan² θ + 1 = 1/cos² θ. The division assumes cos θ is nonzero. At θ = 90 degrees, the original identity works, but the divided form is undefined. This is why restrictions matter even when each algebraic step seems familiar.",
        "Practise rewriting sin θ × tan θ as sin² θ / cos θ, then as (1 − cos² θ)/cos θ. Where cos θ ≠ 0, you can also write it as 1/cos θ − cos θ. Each version says the same thing on the stated domain. A simplification that looks valid at an excluded angle does not supply a value for the original expression.",
      ],
    },
    {
      id: "find-all-solutions-in-the-requested-interval",
      heading: "Find all solutions in the requested interval",
      paragraphs: [
        "Suppose sin θ = 1/2 for 0 ≤ θ < 2π. The reference angle is π/6 and sine is positive in the first and second quadrants. The two solutions in that interval are π/6 and 5π/6. If the question gives an interval that includes negative angles or several turns, find every angle with the same appropriate position within that interval.",
        "Try cos θ = −1/2 on the same interval. Cosine is negative in quadrants II and III, and the reference angle is π/3. The two solutions are 2π/3 and 4π/3. Confirm them by sketching the points. Endpoints in an interval are another place to check: 2π is outside the interval above even though it represents the same position as zero.",
      ],
    },
    {
      id: "use-a-three-step-check-on-paper-questions",
      heading: "Use a three-step check on paper questions",
      paragraphs: [
        "On a suitable question, first write the angle unit. Next mark the position on the circle or the interval you must use. Finally record any value that would make a denominator zero. If you are proving an identity, carry the restriction through the steps. If you are solving an equation, substitute your angles back into the original expression.",
        "After checking, try a related problem with the angle in another quadrant. Keep the reference angle the same and work out which signs change. Or keep the same equation and change the allowed interval. Both variations show whether you are following the geometry rather than memorising one answer.",
      ],
    },
    {
      id: "check-an-equation-after-a-substitution",
      heading: "Check an equation after a substitution",
      paragraphs: [
        "Suppose a question asks for θ in [0, π] such that 2 cos² θ − 1 = 0. Rearranging gives cos² θ = 1/2, so cos θ can be +1/√2 or −1/√2. The positive value occurs at π/4 and the negative value at 3π/4 in this interval. Both satisfy the original equation when squared.",
        "If you immediately write cos θ = 1/√2, you lose the second solution. If you square an equation that originally said cos θ = 1/√2, the same two candidates can appear, but only the positive cosine satisfies that original equation. Return to the original line before accepting any candidate near the end of the working.",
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
      label: "Trigonometric Functions chapter notes",
      href: "/notes/class-11-maths-chapter-3",
    },
  ],
  relatedSlugs: ["use-previous-year-papers"],
} satisfies Guide;
