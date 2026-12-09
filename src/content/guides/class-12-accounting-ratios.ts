import type { Guide } from "./types";

export const guide = {
  slug: "class-12-accounting-ratios",
  title: "Class 12 Accounting Ratios Practice",
  seoTitle: "Class 12 Accounting Ratios Practice",
  summary:
    "Calculate and interpret current, quick and turnover ratios, then check how transactions affect them in original exercises.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "An accounting ratio compares two figures for a stated purpose. Before dividing, know which figures belong in the numerator and denominator, and use the same basis when comparing results. This guide works through original balance and trading examples. Use the rules in your course for the precise items included in a particular ratio.",
  sections: [
    {
      id: "keep-the-purpose-and-the-figures-together",
      heading: "Keep the purpose and the figures together",
      paragraphs: [
        "A liquidity ratio is used to look at the relationship between resources available in the short term and short-term obligations. A turnover ratio relates activity during a period to a relevant average balance. The figures therefore come from different parts of a question. Read whether an amount is a balance at a particular date or a flow across a period.",
        "Give the ratio its name before choosing the inputs. A working note can list the items included and the arithmetic used to reach their totals. This is useful when the question contains several asset or liability categories. Keep all amounts in the same unit. If one is in rupees and another in thousands of rupees, convert them before dividing.",
      ],
    },
    {
      id: "work-out-the-current-and-quick-ratios",
      heading: "Work out the current and quick ratios",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example with two different numerators",
          paragraphs: [
            "Suppose a business has current assets of ₹120,000, including inventory of ₹35,000 and prepaid expenses of ₹5,000, and current liabilities of ₹60,000. The current ratio is current assets divided by current liabilities, so 120,000/60,000 = 2:1. Under this exercise's quick-ratio definition, inventory and prepaid expenses are excluded, leaving quick assets of ₹80,000.",
            "With the same ₹60,000 denominator, the quick ratio is 80,000/60,000, or about 1.33:1. Explain that the difference comes from using a narrower set of assets in the numerator. If another question defines quick liabilities or quick assets differently for certain items, follow the stated treatment. Use rounding only at the final reporting step if the question permits it.",
          ],
        },
      ],
    },
    {
      id: "track-both-changes-in-a-transaction",
      heading: "Track both changes in a transaction",
      paragraphs: [
        "Using the original figures, imagine the firm pays ₹10,000 of current liabilities from cash. Current assets fall to ₹110,000 and current liabilities fall to ₹50,000. The new current ratio is 110,000/50,000 = 2.2:1. Cash is lower, yet the ratio rises because the denominator also fell. Show those two new amounts before giving the ratio.",
        "If instead it buys inventory for ₹10,000 on short-term credit, starting from the original balances, both current assets and current liabilities rise. The new ratio is 130,000/70,000, or about 1.86:1. The inventory increase would not raise the quick assets under the earlier definition. Use a fresh scratch line for each scenario so that you do not carry one transaction into an example that starts again from the original balances.",
      ],
    },
    {
      id: "compare-balances-with-the-right-period",
      heading: "Compare balances with the right period",
      paragraphs: [
        "Suppose annual cost of goods sold is ₹240,000. Opening inventory is ₹30,000 and closing inventory is ₹50,000. In this exercise, take average inventory as their simple average, ₹40,000. Inventory turnover is then 240,000/40,000 = 6 times during the year. Use cost of goods sold as stated for this ratio. Sales can include a margin and would answer a different calculation.",
        "If the question asks for how many times inventory turned over in a quarter, use figures for that period and label the result accordingly. Avoid calling a quarterly result an annual one. When opening and closing balances differ significantly, writing down both demonstrates why you used the average rather than whichever balance was easier to find.",
      ],
    },
    {
      id: "explain-what-a-ratio-cannot-settle-on-its-own",
      heading: "Explain what a ratio cannot settle on its own",
      paragraphs: [
        "A current ratio of 2:1 in the example means current assets are twice current liabilities, using the values in the question. It gives no exact date when assets may turn into cash or liabilities will come due. If the case mentions slow-moving stock or receivables due later, discuss how those details affect your interpretation of the same ratio.",
        "An inventory turnover comparison also needs context. If two periods have different demand conditions or stock policies, the difference in frequency tells you what changed in the calculation but does not establish its cause. In an exam answer, report the observed increase or decrease and then give a reason only if the prompt supports it. Where information is incomplete, state what else would be needed to decide.",
      ],
    },
    {
      id: "check-the-inputs-on-a-paper-question",
      heading: "Check the inputs on a paper question",
      paragraphs: [
        "Choose a suitable Accountancy question or a worked example in the linked notes. Identify the numerator, denominator and any excluded amounts. Write changes from transactions on both sides of a working note. Once you calculate the ratio, report it with a colon when comparing balances or in times when describing a turnover frequency, as the question requires.",
        "As a last exercise, go back to the first business and imagine it sells ₹10,000 of recorded inventory for ₹10,000 cash. Assume no costs, profit or tax for this exercise. Total current assets and current liabilities stay the same, so the current ratio is unchanged. Quick assets increase to ₹90,000 and the quick ratio rises to 1.5:1. This is an example of a transaction changing the mix of current assets while leaving their total unchanged. Explain that distinction in one sentence before checking your calculation.",
      ],
    },
    {
      id: "read-a-turnover-comparison-with-its-components",
      heading: "Read a turnover comparison with its components",
      paragraphs: [
        "Imagine the same business has average inventory of ₹40,000 in the next year and cost of goods sold of ₹200,000. Turnover would be 5 times rather than 6. In these figures the average inventory is unchanged and the numerator fell. If the question instead keeps cost of goods sold at ₹240,000 and increases average inventory to ₹60,000, turnover falls to 4 times. Both changes lower the ratio, but they do it for different arithmetic reasons. Use the underlying figures to say which one occurred.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 12 Accountancy paper collection",
      href: "/rajasthanboard/class-12/accountancy",
    },
    {
      label: "Accountancy (SS-30) - RBSE Class 12, 2026",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-accountancy-ss-30-2026",
    },
    {
      label: "Accountancy 30 - RBSE Class 12 Model Paper, 2027",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-model-paper-accountancy-30-2027",
    },
  ],
  notes: [
    {
      label: "Accounting Ratios chapter notes",
      href: "/notes/class-12-accountancy-part-2-chapter-5",
    },
    {
      label: "Analysis of Financial Statements chapter notes",
      href: "/notes/class-12-accountancy-part-2-chapter-4",
    },
  ],
  relatedSlugs: ["class-12-accountancy-practice"],
} satisfies Guide;
