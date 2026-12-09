import type { Guide } from "./types";

export const guide = {
  slug: "class-10-similar-triangles-practice",
  title: "Class 10 Similar Triangles and Proof Practice",
  seoTitle: "Class 10 Similar Triangles Practice",
  summary:
    "Match corresponding sides, choose a similarity criterion and practise writing geometric proofs with original examples.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Triangle similarity links angles and side lengths. It can solve a missing length only after you have established which vertices correspond. These original Class 10 exercises start with matching parts, move to justifying similarity and finish with a check on scale. Draw your own diagrams and label them before using any ratios.",
  sections: [
    {
      id: "match-the-vertices-from-the-evidence",
      heading: "Match the vertices from the evidence",
      paragraphs: [
        "If triangle ABC is similar to triangle PQR in that order, A corresponds to P, B to Q and C to R. Therefore AB matches PQ, BC matches QR and AC matches PR. Mark each pair in the diagram, especially if the two triangles are drawn facing different directions. The sequence in the similarity statement tells you more than which side looks horizontal.",
        "If you know that angle A equals angle R and angle B equals angle Q, then A corresponds to R and B to Q. The remaining vertices match as C and P. The correct statement is that ABC is similar to RQP. Writing ABC and PQR would send AB to the wrong side. Check each vertex against an angle label before carrying numbers into a ratio.",
      ],
    },
    {
      id: "establish-why-the-triangles-are-similar",
      heading: "Establish why the triangles are similar",
      paragraphs: [
        "With two matching angles, the third pair must also match because both triangles have the same angle sum. That is the idea behind the angle-angle criterion. If the question gives only lengths, you can use three matching proportional sides for SSS similarity. For SAS similarity, the angle must be the included angle between the two proportional sides.",
        "For example, suppose the two sides around one angle have lengths 4 and 7, and around an equal angle in a second triangle they are 8 and 14. The pairs are in the same ratio, so the included angle and those lengths give SAS similarity. If the equal angle were marked at a different vertex and did not lie between those sides, that particular reasoning would not be enough.",
      ],
    },
    {
      id: "find-a-length-from-a-scale-factor",
      heading: "Find a length from a scale factor",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: label the side correspondence",
          paragraphs: [
            "Suppose ABC is similar to PQR, AB = 6 cm, PQ = 9 cm and BC = 8 cm. The factor from the first to the second triangle is 9/6 = 1.5. QR corresponds to BC, so QR = 8 × 1.5 = 12 cm. The question gives PQ as longer than AB, so its corresponding side QR should also be longer than BC.",
            "You can also form AB/PQ = BC/QR and solve. Keep the order the same in both fractions: sides from ABC on top, sides from PQR underneath. If you prefer to use the second triangle on top, invert both fractions. Swapping the order on only one side of the equation changes the scale and can produce an answer that goes the wrong way.",
          ],
        },
      ],
    },
    {
      id: "work-with-a-parallel-line-inside-a-triangle",
      heading: "Work with a parallel line inside a triangle",
      paragraphs: [
        "Sketch triangle ABC with D on AB and E on AC. Draw DE parallel to BC. Angle DAE equals angle BAC because AD lies along AB and AE lies along AC. Angle ADE equals angle ABC because the marked lines DE and BC are parallel. These two angle matches give similarity of ADE and ABC, in that order.",
        "Suppose AD = 4 cm, AB = 10 cm and AC = 15 cm. From the matching sides, AE/AC = AD/AB = 4/10. So AE = 6 cm. If you are asked for EC instead, subtract 6 from the whole length 15 to get 9 cm. On a proof answer, show which length is the whole side and which is just one part. That distinction matters whenever a line cuts across a triangle.",
      ],
    },
    {
      id: "compare-perimeter-and-area-separately",
      heading: "Compare perimeter and area separately",
      paragraphs: [
        "If the side lengths of one similar triangle are twice those of another, its perimeter is twice as large because every term in the perimeter doubles. Its area is four times as large because both a chosen base and its perpendicular height double. A length ratio of 2:1 and an area ratio of 4:1 can therefore describe the same triangles.",
        "For practice, suppose the smaller triangle has area 12 square centimetres and all matching sides in the larger triangle are three times as long. The area of the larger one is 12 × 9 = 108 square centimetres. If the question gives the area ratio as 9:1 and asks for the side ratio, take the positive square root to obtain 3:1. Always name which triangle is first in the written ratio.",
      ],
    },
    {
      id: "write-a-proof-another-student-can-check",
      heading: "Write a proof another student can check",
      paragraphs: [
        "Choose a question from the paper archive or the Triangles notes. List each equality with its reason, then state the criterion, then write the similarity statement in order. Only after that line should you use the proportional sides. When your solution relies on parallel lines or a common angle, make that relationship visible rather than assuming the reader sees it.",
        "After checking, turn your diagram through half a turn or draw a rough version with a misleading shape. Keep the original angle and length markings. Solve the problem again from those markings rather than by comparing appearances. If changing the drawing changes your answer, trace each matching pair and look for the first step that relied on how long or steep a line looked. On your final practice question, write the two ratios in words before substituting the numbers.",
      ],
    },
    {
      id: "use-an-indirect-measurement-carefully",
      heading: "Use an indirect measurement carefully",
      paragraphs: [
        "Imagine two vertical posts standing on level ground at the same time of day. A post 1.5 metres high casts a 2-metre shadow. A second post casts a 6-metre shadow. In the simplified diagram, the sun's rays are parallel and the shadows lie on the same level surface. The two right triangles match by angles, so the second height is 1.5 × 6/2 = 4.5 metres. Label shadow with shadow and height with height. If the setups were on different slopes, the angles would need to be checked again.",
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
      label: "Triangles chapter notes",
      href: "/notes/cbse-class-10-maths-chapter-6",
    },
  ],
  relatedSlugs: ["rbse-class-10-board-exam"],
} satisfies Guide;
