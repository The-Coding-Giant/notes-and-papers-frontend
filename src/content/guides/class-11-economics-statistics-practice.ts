import type { Guide } from "./types";

export const guide = {
  slug: "class-11-economics-statistics-practice",
  title: "Class 11 Economics Statistics and Data Interpretation",
  seoTitle: "Class 11 Economics Statistics Practice",
  summary:
    "Practise frequency tables, mean and median, chart choice and percentage comparisons with original Class 11 Economics exercises.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Statistics helps you make sense of a set of observations. In an Economics answer, it matters what was counted, which group the numbers describe and how you turn the result into a sentence. Use these original practice sets to organise data, choose an average and read a chart. Then look for questions on the chapters your school has covered in the linked RBSE Economics archive.",
  sections: [
    {
      id: "read-the-data",
      heading: "Identify the observations and their units",
      paragraphs: [
        "Before adding anything, write one line explaining what each number represents. It may be a household’s spending in rupees, the number of students in a group or the value of goods sold during a month. Keep the time period with the unit. Spending per day and spending per month describe different quantities even when the numbers look similar.",
        "Look at the heading of each column and check whether it shows an observation, a frequency or a percentage. A frequency tells you how many observations have a value or fall into a group. A percentage tells you how a figure compares with a stated total. Write that total next to your working whenever a comparison depends on it.",
      ],
    },
    {
      id: "frequency",
      heading: "Build a frequency table before working out an average",
      paragraphs: [
        "Suppose ten households report the following numbers of newspaper copies bought in one week: 0, 1, 1, 2, 0, 4, 1, 2, 0 and 1. List the observed values from smallest to largest. The frequencies are three for 0, four for 1, two for 2 and one for 4. Check that the frequencies add to ten, the number of households.",
        "The total number of copies is 0 × 3 + 1 × 4 + 2 × 2 + 4 × 1 = 12, so the mean is 12 ÷ 10 = 1.2 copies per household. Here 1 is the mode because it occurs most often. An average of 1.2 can be reported even though each household buys a whole number of copies, since it describes the group as a whole.",
        "Find the median by locating the two middle observations after ordering all ten values. The fifth and sixth values are both 1, so their average is 1. You can reach the same result from the table. The three zeroes occupy the first three positions, and the four ones occupy positions four through seven. This check helps when the list is too long to write out again.",
      ],
    },
    {
      id: "compare-averages",
      heading: "Explain how an unusually large value affects a result",
      paragraphs: [
        "Take five illustrative weekly travel costs in rupees: 40, 50, 60, 70 and 80. The mean is 60 and the median is also 60. If the largest value changes to 280, the new total is 500, so the mean rises to 100. The middle value in the ordered list stays 60. The two measures now give different information about the same set.",
        "If you are explaining the middle observation in this small group, the median directly answers that question. If you want the group’s total or equal share of total spending, the mean is relevant. An unusually high cost may reflect a real trip. Keep it in the data unless the question tells you it is an error or gives a rule for leaving it out.",
      ],
    },
    {
      id: "compare-percentages",
      heading: "Compare shares using the correct denominators",
      paragraphs: [
        "Suppose 18 of 30 students in Section A and 20 of 50 in Section B walk to school. Section B has more students who walk. The fractions describe the share in each section: 18 ÷ 30 = 60%, and 20 ÷ 50 = 40%. A good answer names the section and says whether it is comparing counts or percentages.",
      ],
      subsections: [
        {
          heading: "Worked example: combine two groups",
          paragraphs: [
            "To find the share of students who walk in both sections together, add the walkers and the students separately. You get 38 walkers out of 80 students, or 47.5%. Averaging 60% and 40% would give 50% and would give the two sections equal weight. Here the larger section has 50 students, so the combined figure gives it more weight.",
            "Check a similar problem by changing Section B to 30 students while keeping its share of walkers at 40%. That would be 12 walkers in B, giving 30 walkers out of 60 students across both sections. The combined figure would then be 50%. The unweighted average of the two percentages gives the same result in this case because the groups are equal in size.",
          ],
        },
      ],
    },
    {
      id: "choose-a-chart",
      heading: "Choose a chart that suits the comparison",
      paragraphs: [
        "A bar chart can compare categories such as modes of travel or spending items. Write the category names along one axis and the number or percentage along the other. Leave spaces between the bars. A line graph can show a series measured over time. Keep dates in order and check the time gaps before putting them on the axis.",
        "For a histogram of grouped numerical observations, check the class boundaries and widths. Where the class widths differ, bar area represents frequency, so the height is frequency divided by class width. Follow the instructions of your question and label what the vertical axis shows. For any graph, give a title that identifies the group or period and include the units.",
      ],
    },
    {
      id: "read-and-review",
      heading: "Write the conclusion and check the evidence",
      paragraphs: [
        "When a question asks what the data shows, state a comparison with its units or group. For example, in the original school travel exercise, the share of walkers in A was 20 percentage points higher than in B. The exercise gives no evidence about why students chose to walk. Avoid adding a cause if you only have counts or percentages.",
        "Pick a suitable question from the linked papers, or use a worked exercise from your notes if an archived paper covers different chapters. After solving it, check the total frequency, the denominator in any fraction and whether the last sentence answers the question asked. Change one group size and see if you can update the result without rebuilding the whole solution.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 11 Economics paper collection",
      href: "/rajasthanboard/class-11/economics",
    },
    {
      label: "RBSE Class 11 Economics final paper (2019)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-economics-lra-15-2019",
    },
    {
      label: "RBSE Class 11 Economics final paper (2018)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-economics-2018",
    },
    {
      label: "RBSE Class 11 Economics half-yearly paper (2020 archive)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-hy-economics-lra-24-2020",
    },
  ],
  notes: [
    {
      label: "Presentation of Data chapter notes",
      href: "/notes/class-11-economics-statistics-chapter-4",
    },
    {
      label: "Measures of Central Tendency chapter notes",
      href: "/notes/class-11-economics-statistics-chapter-5",
    },
  ],
  relatedSlugs: ["use-previous-year-papers", "last-30-days-revision-plan"],
} satisfies Guide;
