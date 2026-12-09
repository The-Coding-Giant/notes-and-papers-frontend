import type { Guide } from "./types";

export const guide = {
  slug: "class-12-national-income-practice",
  title: "Class 12 National Income Accounting Practice",
  seoTitle: "Class 12 National Income Practice",
  summary:
    "Work through value added, double counting and domestic, national, gross and net measures with original Economics exercises.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "National income accounting questions ask what production or income is counted and how one measure is converted to another. The names can be long, so unpack them into separate decisions. The original examples below use small invented economies and simplified data to show how double counting, depreciation and income from abroad change the answer.",
  sections: [
    {
      id: "count-value-added-rather-than-every-receipt",
      heading: "Count value added rather than every receipt",
      paragraphs: [
        "Imagine a farmer sells wheat to a mill for ₹100. The mill sells flour made from that wheat to a baker for ₹160. The baker sells bread to households for ₹250. Assume there are no other intermediate inputs in this example. Adding all sales gives ₹510, but the wheat and flour values are already carried into the bread price. Counting the full value of every sale would count parts of the same production repeatedly.",
        "Subtract intermediate inputs at each stage to find value added. The farmer adds ₹100, the mill adds ₹160 − ₹100 = ₹60 and the baker adds ₹250 − ₹160 = ₹90. The total is ₹250, matching the final value paid by households. Set the stages out in a table if that makes it easier to see which intermediate purchase is being deducted from which sale.",
      ],
    },
    {
      id: "classify-an-item-by-its-use-in-the-question",
      heading: "Classify an item by its use in the question",
      paragraphs: [
        "The same kind of good can be final in one example and intermediate in another. Flour bought by a bakery and used to make goods for sale is an intermediate input for the bakery. Flour bought by a household for its own use is a final consumption purchase in an ordinary classroom example. Read who buys it and what they do with it before classifying the transaction.",
        "A machine bought for continued use in production is treated differently from material used up in making the current output. If the question asks about final investment, look for capital goods the firm uses over time. If it asks for intermediate consumption, look for inputs consumed in the stated production process. Use the labels and boundaries of the exercise rather than relying on whether the buyer happens to be a business.",
      ],
    },
    {
      id: "read-gross-net-domestic-and-national-separately",
      heading: "Read gross, net, domestic and national separately",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example with two adjustments",
          paragraphs: [
            "Suppose an exercise gives gross domestic product at market prices of ₹1,000 crore, depreciation of ₹70 crore and net factor income from abroad of ₹20 crore. Treat these as the only adjustments in the exercise. Subtract depreciation to obtain net domestic product at market prices of ₹930 crore. Then add net factor income from abroad to obtain net national product at market prices of ₹950 crore.",
            "You can reverse the order of those two operations if you keep the labels straight. Adding the ₹20 crore first gives gross national product at market prices of ₹1,020 crore. Subtracting the ₹70 crore gives the same ₹950 crore net national figure. The calculation is easier to check when you name each intermediate result. A figure labelled ‘net national’ needs both adjustments compared with the given gross domestic figure.",
          ],
        },
      ],
    },
    {
      id: "interpret-a-negative-adjustment-correctly",
      heading: "Interpret a negative adjustment correctly",
      paragraphs: [
        "Now change the example so net factor income from abroad is −₹20 crore. Adding this signed value reduces the domestic measure when moving to the national measure. The net national figure at market prices is ₹930 crore plus −₹20 crore, or ₹910 crore. The word ‘add’ describes the operation on the signed number. It does not mean the result must increase.",
        "If the question provides separate amounts received from abroad and paid abroad, compute the net figure first as receipts minus payments. Write the resulting sign before combining it with the domestic measure. For example, receiving 15 and paying 25 gives −10 in the stated units. Compare the initial and final answers to see whether the direction agrees with a net payment abroad.",
      ],
    },
    {
      id: "convert-one-valuation-basis-at-a-time",
      heading: "Convert one valuation basis at a time",
      paragraphs: [
        "A school exercise may use market price and factor cost and tell you to adjust for net indirect taxes. In that classroom treatment, net indirect taxes equal indirect taxes minus subsidies. If the net national figure at market prices is ₹950 crore and net indirect taxes are ₹30 crore, subtract ₹30 crore to obtain ₹920 crore at factor cost. Follow the conventions specified by your textbook or the problem.",
        "If taxes are ₹40 crore and subsidies ₹10 crore, their difference is ₹30 crore. Once you have used that net figure, you should not deduct the taxes again. Mark each adjustment as chosen for gross versus net, domestic versus national, or the valuation basis. If the target measure differs in only one respect, you should need only the adjustment relevant to that difference.",
      ],
    },
    {
      id: "build-a-reconciliation-for-a-paper-question",
      heading: "Build a reconciliation for a paper question",
      paragraphs: [
        "Choose a question from the archive or notes and write the provided measure on the left and the required measure on the right. Fill in the adjustments between them. Check whether figures are in rupees, lakh or crore before combining them. Do not convert one amount and leave another in a different unit without stating the conversion.",
        "After working, compare your table with the question line by line. Identify any number that is already included in another figure, and any value that changes sign when moving in the reverse direction. Then practise a second question where one adjustment has the opposite sign. Explain why the relevant total rises or falls before checking the arithmetic. This gives a quick way to detect a sensible-looking result with a wrongly applied definition.",
      ],
    },
    {
      id: "distinguish-transfers-from-payments-for-output",
      heading: "Distinguish transfers from payments for output",
      paragraphs: [
        "Suppose an exercise lists wages paid for current work alongside a gift of money from one household to another. The wages are payment for a productive service in that period. The gift transfers money but gives no new goods or services in exchange in the example. If a question asks about counting current production or factor incomes, explain this difference before deciding which item enters the calculation.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 12 Economics paper collection",
      href: "/rajasthanboard/class-12/economics",
    },
    {
      label: "Economics (SS-10) - RBSE Class 12, 2026",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-economics-ss-10-2026",
    },
    {
      label: "Economics 10 - RBSE Class 12 Model Paper, 2027",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-model-paper-economics-10-2027",
    },
  ],
  notes: [
    {
      label: "National Income Accounting chapter notes",
      href: "/notes/class-12-economics-macro-chapter-2",
    },
  ],
  relatedSlugs: ["use-previous-year-papers"],
} satisfies Guide;
