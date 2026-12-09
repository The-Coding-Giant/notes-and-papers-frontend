import type { Guide } from "./types";

export const guide = {
  slug: "class-11-demand-curve-practice",
  title: "Class 11 Economics Demand Curve Practice",
  seoTitle: "Class 11 Economics Demand Curve Practice",
  summary:
    "Plot a demand schedule and distinguish movement along a curve from a shift using original Economics examples.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "A demand curve shows how quantity demanded relates to the good's own price when the other relevant conditions are held fixed. Class 11 questions often ask whether a case describes moving along that curve or drawing a new one. Use the original examples below to separate the two ideas and show how the numbers connect to the explanation.",
  sections: [
    {
      id: "read-what-the-quantity-measures",
      heading: "Read what the quantity measures",
      paragraphs: [
        "Start with the product, period and group named in the question. A table can give packets demanded by one buyer per week, or a total for an entire market. Write the unit under the quantity column. A change from four to six packets per week means something different from the same change per day. Read the period before comparing two tables.",
        "In the usual demand diagram used in this exercise, price is vertical and quantity is horizontal. A table may still list price in the first column. That does not make price the first coordinate on your graph. Write the headings explicitly before plotting points. For any labelled point, read the horizontal quantity and vertical price back from the axes.",
      ],
    },
    {
      id: "plot-an-original-demand-schedule",
      heading: "Plot an original demand schedule",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example with three observations",
          paragraphs: [
            "Imagine that at prices ₹10, ₹15 and ₹20 per notebook, a learner would demand 6, 4 and 2 notebooks per month, respectively, with other conditions held fixed. Plot (6, 10), (4, 15) and (2, 20), using quantity first. These points slope down from left to right: in this exercise, higher prices correspond to lower quantities demanded.",
            "If the price falls from ₹20 to ₹15, quantity demanded rises from 2 to 4 at points already on the original curve. Draw an arrow between those points rather than replacing the curve. A useful written answer names the change in the good's own price and refers to the original schedule. State which condition is being held fixed if the question gives it explicitly.",
          ],
        },
      ],
    },
    {
      id: "decide-whether-a-new-curve-is-needed",
      heading: "Decide whether a new curve is needed",
      paragraphs: [
        "Now imagine that at those same prices, the learner will demand 8, 6 and 4 notebooks per month because a new project requires more writing. At each given price the new quantity is higher. Plot the second set on the same axes. At price ₹15, the old curve shows 4 and the new one shows 6. That comparison at the same price is the evidence that the demand curve has shifted to the right in this example.",
        "A change in demand can also go the other way. If the project is cancelled and the learner now needs fewer notebooks at each given price, the curve shifts to the left. Show which points belong to the original and new schedule using labels. A shift is clearer when you compare across a single price rather than choosing a high price from one curve and a low price from the other.",
      ],
    },
    {
      id: "use-the-story-to-identify-what-changed",
      heading: "Use the story to identify what changed",
      paragraphs: [
        "In a question about substitute goods, imagine two similar products, pens A and B. If B becomes more expensive while the price of A stays fixed, some buyers might choose A instead. If the case says buyers now want more A at its old prices, draw the curve for A farther right. The cause in the story is the change in B's price, and the graph describes demand for A.",
        "For complementary goods, think of a simplified example where two goods are often used together. If one becomes more expensive and the case specifies that people want fewer units of the other at each price, show a leftward demand shift for the second good. Name which good the graph represents. Changing the product name midway through an explanation can make a correct idea look contradictory.",
      ],
    },
    {
      id: "distinguish-an-individual-schedule-from-a-market-schedule",
      heading: "Distinguish an individual schedule from a market schedule",
      paragraphs: [
        "Suppose buyer A would demand 4 notebooks at ₹15 and buyer B would demand 3 at the same price, during the same period. If those are the only buyers in the example, the market quantity demanded is 7 at ₹15. Add quantities at each matching price. Do not add prices to make a new vertical axis. The diagram for the market still has a price per notebook on that axis.",
        "Test the next price with your own figures, perhaps 2 notebooks for A and 1 for B at ₹20. The total becomes 3 at ₹20. A change in the number of buyers can alter the market schedule even if the quantities wanted by each original buyer stay the same at the same prices. In your answer, specify which level you are discussing.",
      ],
    },
    {
      id: "keep-a-short-explanation-next-to-the-graph",
      heading: "Keep a short explanation next to the graph",
      paragraphs: [
        "For a suitable Economics case question, underline the event in the story and circle the good the graph represents. Decide whether you are comparing two points at different prices on one schedule or two quantities at the same price on different schedules. Then write one sentence explaining what the arrow means and refer to the relevant values or condition.",
        "Make a final pair of examples using the original notebook table. In the first, change only the price from ₹15 to ₹10. In the second, hold it at ₹15 and change the stated condition so the desired quantity rises. Explain why the first answer uses points on one curve while the second needs two curves. Use the same axis labels in both drawings so a reader can compare them directly.",
      ],
    },
    {
      id: "read-a-case-with-two-changes-at-once",
      heading: "Read a case with two changes at once",
      paragraphs: [
        "Suppose the notebook price falls from ₹20 to ₹15 at the same time as the project increases the numbers wanted at each price. In this exercise an answer can distinguish the effects in two steps. At the old demand, the price change moves quantity from 2 to 4. At ₹15, the project changes quantity from 4 to 6 on the new curve. Draw both arrows separately so the reader can see which condition changes in each comparison.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 11 Economics paper collection",
      href: "/rajasthanboard/class-11/economics",
    },
    {
      label: "Economics Lra 15 - RBSE Class 11, 2019",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-economics-lra-15-2019",
    },
    {
      label: "Economics Lra 24 - RBSE Class 11 Half Yearly, 2020",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-hy-economics-lra-24-2020",
    },
  ],
  notes: [
    {
      label: "Theory of Consumer Behaviour chapter notes",
      href: "/notes/class-11-economics-micro-chapter-2",
    },
  ],
  relatedSlugs: ["class-11-economics-statistics-practice"],
} satisfies Guide;
