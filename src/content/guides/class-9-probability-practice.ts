import type { Guide } from "./types";

export const guide = {
  slug: "class-9-probability-practice",
  title: "Class 9 Probability: Outcomes and Experiments",
  seoTitle: "Class 9 Probability Practice",
  summary:
    "List outcomes, compare experimental and theoretical probability, and solve original Class 9 probability questions.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Probability questions describe events that can happen under stated conditions. To answer them, decide what one trial consists of, write the possible outcomes and identify which ones belong to the event. These examples use ordinary games and counts. Keep theoretical predictions separate from numbers that someone recorded in an experiment.",
  sections: [
    {
      id: "define-the-event-before-counting",
      heading: "Define the event before counting",
      paragraphs: [
        "Imagine rolling a fair six-sided die once. The possible face values are 1, 2, 3, 4, 5 and 6. If the event is ‘more than four’, the favourable outcomes are 5 and 6. Since all six faces are equally likely, the probability is 2/6 or 1/3. If you read ‘at least four’ instead, the event includes 4 as well, giving 3/6 or 1/2.",
        "The words ‘at most’ include the boundary on the other side. For ‘at most two’, the outcomes are 1 and 2. Underline any such phrase before working with numbers. Rewriting the event as a short list can prevent you from leaving out the boundary or including an outcome that belongs to a different question.",
      ],
    },
    {
      id: "decide-when-outcomes-are-equally-likely",
      heading: "Decide when outcomes are equally likely",
      paragraphs: [
        "Suppose a bag contains three blue counters and one yellow counter. A single counter is picked at random, and each of the four counters has the same chance of being selected. There are two colours, but there are four equally likely individual counters. The probability of blue is 3/4. Naming the actual units you count helps you decide what belongs in the denominator.",
        "Now imagine a spinner drawn in four equal sectors. Three sectors are marked A and one is marked B. In a simple model with an unbiased spin, the sectors are equally likely and the letters have different chances. If the sectors have unequal sizes, counting sectors alone is not enough. Use the assumption given in the question rather than assigning equal chances to labels just because there are two of them.",
      ],
    },
    {
      id: "use-an-outcome-list-for-two-steps",
      heading: "Use an outcome list for two steps",
      paragraphs: [],
      subsections: [
        {
          heading: "Worked example: two fair coin tosses",
          paragraphs: [
            "For two independent tosses of a fair coin, the ordered outcomes are HH, HT, TH and TT. Having exactly one head means HT or TH, so its probability is 2/4 or 1/2. Having at least one head includes HH as well, giving 3/4. Write the first toss first in every pair to avoid treating HT and TH as the same outcome.",
            "You can check the second answer by counting the opposite event. No heads occurs only at TT, with probability 1/4. Since either there is a head or there is none, subtract 1/4 from 1 to get 3/4. This shortcut is useful when the event itself includes several outcomes and its opposite is easy to describe. Name the opposite event before doing the subtraction.",
          ],
        },
      ],
    },
    {
      id: "separate-observed-results-from-a-model",
      heading: "Separate observed results from a model",
      paragraphs: [
        "Imagine a class rolls a die 40 times and records 9 sixes. The experimental relative frequency of six is 9/40, or 0.225. The theoretical probability under a fair-die model is 1/6. They answer different questions: one describes the observed trials, and one describes the chance of a face under the stated model. A difference after 40 rolls does not establish the cause of that difference.",
        "If another class records 7 sixes in 20 rolls, combine the two sets by adding their successes and trial counts. Together there are 16 sixes in 60 rolls, giving 16/60 or 4/15. Simply averaging the groups' relative frequencies would give the smaller set the same weight as the larger set. The combined fraction counts each recorded roll once.",
      ],
    },
    {
      id: "check-whether-a-second-choice-depends-on-the-first",
      heading: "Check whether a second choice depends on the first",
      paragraphs: [
        "Return to the bag of three blue counters and one yellow counter. Suppose the first counter drawn was blue and it is set aside. Before the second draw, two blue counters and one yellow counter remain. The probability the second counter is yellow under that condition is 1/3. If the blue counter is put back and the bag is mixed again, the second draw uses the original four counters and has probability 1/4 of yellow.",
        "When a question describes two draws, mark whether the first item goes back. Then write the bag's contents before each step. This is especially useful when you are given a first result and asked about the next one. The fraction for the second draw should describe the bag as it stands at that moment.",
      ],
    },
    {
      id: "explain-the-result-in-a-sentence",
      heading: "Explain the result in a sentence",
      paragraphs: [
        "Find a suitable question in the paper archive or chapter notes and try it before looking for another solution. Underline the event, the description of fairness or selection and any condition that changes the outcomes. Finish with a fraction that uses the appropriate count or model. A sentence such as ‘two of four equally likely ordered outcomes have exactly one head’ gives enough information to check the answer.",
        "To review, alter one detail. Change ‘exactly’ to ‘at least’, or change a draw with replacement to one without it. Keep your first answer alongside the second and point to where the calculation changes. For a final check, see whether the probability lies between zero and one and whether the event plus its opposite accounts for every possible outcome.",
      ],
    },
    {
      id: "compare-two-events-that-overlap",
      heading: "Compare two events that overlap",
      paragraphs: [
        "On the fair die, take E as rolling an even number and F as rolling more than 3. E contains 2, 4 and 6, while F contains 4, 5 and 6. ‘E or F’ covers 2, 4, 5 and 6. Its probability is 4/6 or 2/3. Adding 3/6 and 3/6 would count 4 and 6 twice. Write the combined list first and count each value once. For ‘E and F’, keep the shared values 4 and 6, giving 2/6 or 1/3. Compare the two prompts side by side.",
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
      label: "The Mathematics of Maybe: Introduction to Probability chapter notes",
      href: "/notes/class-9-maths-chapter-7",
    },
  ],
  relatedSlugs: ["rbse-class-9-10-maths-half-yearly-papers"],
} satisfies Guide;
