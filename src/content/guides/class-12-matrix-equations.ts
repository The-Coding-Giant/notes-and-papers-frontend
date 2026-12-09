import type { Guide } from "./types";

export const guide = {
  slug: "class-12-matrix-equations",
  title: "Class 12 Matrices and Matrix Equations",
  seoTitle: "Class 12 Matrix Equations Practice",
  summary:
    "Practise matrix dimensions, multiplication and solving a two-variable system with an inverse using original examples.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "A matrix arranges values in rows and columns. In a Class 12 problem, those positions carry meaning and control which products are possible. The examples below show how to identify valid operations, multiply in the correct order and use an inverse to solve a pair of equations. Label the rows and columns before using any formula.",
  sections: [
    {
      id: "read-dimensions-and-entries-carefully",
      heading: "Read dimensions and entries carefully",
      paragraphs: [
        "A matrix with two rows and three columns has order 2 × 3. Its entry in row 2, column 3 is a₂₃. Always read row first. For example, write a matrix with rows (4, 0, −1) and (7, 3, 2). Its a₂₃ entry is 2, and a₁₃ is −1. The transpose has order 3 × 2 and replaces each row by a corresponding column. The original a₂₃ entry now occupies row 3, column 2.",
        "Two matrices can be added when their orders agree, pairing entries at the same positions. A 2 × 3 matrix and a 3 × 2 matrix contain the same number of entries, but the positions do not line up for addition. Check the order rather than counting all the figures. Multiplying the whole matrix by a scalar uses a different rule: multiply each entry by that number and keep the order.",
      ],
    },
    {
      id: "decide-whether-a-product-is-possible",
      heading: "Decide whether a product is possible",
      paragraphs: [
        "To multiply A of order m × n by B of order n × p, the first matrix's column count must equal the second matrix's row count. The result has order m × p. For a 2 × 3 matrix times a 3 × 1 column matrix, each row of the first matrix can be paired with that column, and there are two resulting entries. The product is a 2 × 1 matrix.",
        "If you reverse that example, the order would be 3 × 1 times 2 × 3. The inner dimensions, 1 and 2, differ, so that reversed product is undefined. Even when both orders are defined, the products may differ. Try writing the dimensions above a product before reading any entries. This tells you how big the answer should be and keeps you from multiplying two entries in the same positions as if you were adding.",
      ],
    },
    {
      id: "multiply-rows-by-columns",
      heading: "Multiply rows by columns",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: two short orders",
          paragraphs: [
            "Imagine a stall sells notebooks, pens and folders. The first customer's quantities are 2, 3 and 1. The second's are 1, 2 and 4. Put the quantities in a 2 × 3 matrix with those rows. Prices are ₹30, ₹10 and ₹20 in the same item order. Put them in a 3 × 1 column. The first total is 2 × 30 + 3 × 10 + 1 × 20 = ₹110. The second is 1 × 30 + 2 × 10 + 4 × 20 = ₹130.",
            "The two totals occupy separate rows of a column matrix. Their units are rupees because each product multiplies a quantity by a price per item. If the order of items changes in the price column, the same computation will assign the wrong prices to the quantities. Keep the item names beside the rows of that column before copying it into a solution.",
          ],
        },
      ],
    },
    {
      id: "check-invertibility-before-using-an-inverse",
      heading: "Check invertibility before using an inverse",
      paragraphs: [
        "For a matrix with rows (a, b) and (c, d), its determinant is ad − bc. If that determinant is nonzero, the inverse has rows (d, −b) and (−c, a), multiplied by the reciprocal of the determinant. The rule exchanges the diagonal positions and changes the signs of the other two entries. Keep the original determinant in view while forming the entries.",
        "Take the matrix with rows (2, 1) and (1, 1). Its determinant is 2 × 1 − 1 × 1 = 1. Its inverse has rows (1, −1) and (−1, 2). Multiplying by the original gives the identity matrix. Test an entry yourself: the top-left product is 2 × 1 + 1 × (−1) = 1, and the top-right is 2 × (−1) + 1 × 2 = 0.",
      ],
    },
    {
      id: "solve-a-small-system-in-the-right-order",
      heading: "Solve a small system in the right order",
      paragraphs: [
        "Use the same matrix as the coefficient matrix for 2x + y = 8 and x + y = 5. Write AX = B with X the column (x, y) and B the column (8, 5). Multiplying by the inverse on the left gives X = A⁻¹B. With the inverse above, x = 8 − 5 = 3 and y = −8 + 10 = 2. Substituting gives 2 × 3 + 2 = 8 and 3 + 2 = 5.",
        "If the determinant is zero, this inverse method cannot be used. Consider equations x + y = 5 and 2x + 2y = 10. The second is twice the first and the coefficient matrix is singular. If the second total were 12, the conditions would disagree. A zero determinant rules out using an inverse, and you can inspect the original equations to decide how the conditions relate.",
      ],
    },
    {
      id: "plan-a-short-check-for-your-next-problem",
      heading: "Plan a short check for your next problem",
      paragraphs: [
        "Choose a relevant question from the linked mathematics papers or notes. Write the order of every matrix beside it. Mark where each output entry comes from and confirm the whole product has the expected order. For an equation problem, substitute the answers back into both original equations. This final check catches a swapped row or a mistake in the inverse that might otherwise go unnoticed.",
      ],
    },
    {
      id: "explain-why-product-order-can-matter",
      heading: "Explain why product order can matter",
      paragraphs: [
        "Take A with rows (1, 2) and (0, 1) and B with rows (2, 0) and (0, 3). Both are 2 × 2, so AB and BA exist. The top-right entry of AB is 1 × 0 + 2 × 3 = 6. The top-right entry of BA is 2 × 2 + 0 × 1 = 4. Since those entries differ, the products are unequal even without calculating the other entries.",
        "The matrix B scales columns when it is on the right in this example. On the left it scales rows. In your next exercise with diagonal matrices, compare one entry in the two orders before making a general claim. That one check is enough to disprove equality when the entries differ.",
        "The difference also tells you exactly what to inspect when checking a wrong answer: write out the row and column used for the first entry that disagrees.",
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
      label: "Matrices chapter notes",
      href: "/notes/class-12-maths-chapter-3",
    },
    {
      label: "Determinants chapter notes",
      href: "/notes/class-12-maths-chapter-4",
    },
  ],
  relatedSlugs: ["use-previous-year-papers"],
} satisfies Guide;
