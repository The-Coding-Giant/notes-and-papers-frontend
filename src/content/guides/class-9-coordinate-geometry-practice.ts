import type { Guide } from "./types";

export const guide = {
  slug: "class-9-coordinate-geometry-practice",
  title: "Class 9 Coordinate Geometry and Linear Graph Practice",
  seoTitle: "Class 9 Coordinate Geometry & Graphs",
  summary:
    "Practise plotting points, reading scales and drawing straight-line graphs with original examples, Class 9 notes and RBSE mathematics papers.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Coordinate geometry puts two pieces of information into one point. The most common mistakes happen when you reverse their order, miss a minus sign or read the wrong scale. Use the original exercises below to check those steps before working through suitable questions from the Class 9 Mathematics archive. Compare the topics in each paper with the chapters your school has assigned.",
  sections: [
    {
      id: "plot-points",
      heading: "Read the horizontal coordinate first",
      paragraphs: [
        "Draw a horizontal x-axis and a vertical y-axis. Mark their meeting point as the origin, (0, 0). The first number in an ordered pair tells you how far to move horizontally from the origin. The second tells you how far to move vertically. Use right and up for positive values and left and down for negative values on the usual classroom axes.",
        "Plot A at (−3, 2) and B at (2, −3). A lies to the left and above the origin. B lies to the right and below it. Both pairs contain the same two numbers, but the order puts the points in different places. To check A, trace from the point down to the x-axis and across to the y-axis. You should read −3 on the x-axis and 2 on the y-axis.",
        "Put C at (0, −4) and D at (4, 0). C is on the y-axis because there is no horizontal movement. D is on the x-axis because there is no vertical movement. Add the origin and check which two axis labels meet there. This small set helps when you have placed a point in a quadrant even though one of its coordinates is zero.",
      ],
    },
    {
      id: "use-a-scale",
      heading: "Label the scale before counting squares",
      paragraphs: [
        "When reading a graph, find two labelled ticks and count the spaces between them. If a horizontal axis goes from 0 to 4 over two equal spaces, each space stands for 2 units. Counting four spaces to the right lands you at x = 8. Read the vertical scale separately because its tick marks can represent a different number of units.",
        "Try drawing a grid with 2 units per square on the x-axis and 1 unit per square on the y-axis. Plot (6, 3). The point is three squares right and three squares up, though its coordinates are different numbers. Label the point and leave the scale beside the graph. Someone checking the page can then tell whether the position and the label agree.",
      ],
    },
    {
      id: "build-a-line",
      heading: "Use a table to draw a straight-line graph",
      paragraphs: [
        "To graph an equation in two variables, choose an x-value, use the equation to find y and record the ordered pair. Choose a few simple x-values, including zero when it is allowed. Plot the pairs on the same axes. A third point can help you find a calculation or plotting error when the first two already determine the line.",
      ],
      subsections: [
        {
          heading: "Worked example: plot the line y = 2x − 1",
          paragraphs: [
            "For x = −1, the calculation gives y = −3. For x = 0, y = −1. For x = 2, y = 3. Plot (−1, −3), (0, −1) and (2, 3), then use a ruler to draw the line through them. If one point sits away from the ruler, return to the table and check the signs before changing the drawing.",
            "Try deciding whether (3, 5) belongs on the same line without extending the graph. Substituting x = 3 gives 2 × 3 − 1 = 5, so the point satisfies the equation. The same substitution rules out (3, 4). This check works even if the point lies beyond the edge of the paper you used to draw the line.",
          ],
        },
      ],
    },
    {
      id: "read-intercepts",
      heading: "Find where a line meets each axis",
      paragraphs: [
        "At a crossing on the x-axis, y is zero. At a crossing on the y-axis, x is zero. In the line y = 2x − 1, setting x to zero gives the y-axis crossing (0, −1). Setting y to zero gives 2x = 1, so the x-axis crossing is (0.5, 0). Mark that position midway between zero and one on a grid with one unit per square.",
        "When you are asked for the coordinates of a crossing, report both numbers. If the question only asks for the value of x where the line crosses, a single value answers that question. Check the wording before writing a final line, and use your drawing to see if the signs fit the crossing you calculated.",
        "Try plotting x = 3 as a separate line. Every point on it has first coordinate 3, including (3, 0) and (3, 2). The points form a vertical line that crosses the x-axis at (3, 0) and has no y-axis crossing. For y = −2, the second coordinate stays fixed and the line is horizontal. Sketch both lines and mark their meeting point at (3, −2).",
      ],
    },
    {
      id: "shapes-on-a-grid",
      heading: "Check lengths from the coordinates of a shape",
      paragraphs: [
        "Plot P(−2, 1), Q(3, 1), R(3, 4) and S(−2, 4), then join them in that order. PQ is horizontal because P and Q share the same y-coordinate, and its length is 3 − (−2) = 5 units. QR is vertical and its length is 4 − 1 = 3 units. The rectangle therefore has area 15 square units and perimeter 16 units.",
        "Try moving all four points two units down. Use the same x-coordinates and subtract two from each y-coordinate. The new rectangle crosses the x-axis and still has the same side lengths. If your area changes, compare one pair of corresponding sides and check whether all four vertices moved the same distance.",
      ],
    },
    {
      id: "use-past-papers",
      heading: "Build a short practice set from the archive",
      paragraphs: [
        "Choose a question from a linked paper that fits your chapters. If a graph is supplied, copy its labels and scale into your working before calculating. If you have to draw a graph, keep the coordinate table visible so that you can trace a misplaced point. Use the notes on coordinates and linear graphs to check the step that caused the mistake.",
        "Finish by creating a similar question with one change, such as a negative x-value or a different scale. Solve it without looking at the first answer. Keep both versions together so you can see whether the correction carried over to the new graph.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 9 Mathematics paper collection",
      href: "/rajasthanboard/class-9/mathematics",
    },
    {
      label: "RBSE Class 9 Mathematics final paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-mathematics-903-2026",
    },
    {
      label: "RBSE Class 9 Mathematics final paper (2025)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-mathematics-903-160525-2025",
    },
    {
      label: "RBSE Class 9 Mathematics half-yearly paper (2025–26)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-half-yearly-mathematics-903-011225-2026",
    },
  ],
  notes: [
    { label: "Orienting Yourself: The Use of Coordinates", href: "/notes/class-9-maths-chapter-1" },
    { label: "Two Variables, One Line", href: "/notes/class-9-maths-chapter-13" },
  ],
  relatedSlugs: ["rbse-class-9-10-maths-half-yearly-papers", "use-previous-year-papers"],
} satisfies Guide;
