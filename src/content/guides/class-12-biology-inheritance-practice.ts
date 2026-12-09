import type { Guide } from "./types";

export const guide = {
  slug: "class-12-biology-inheritance-practice",
  title: "Class 12 Biology Inheritance and Genetic Cross Practice",
  seoTitle: "Class 12 Biology Inheritance Practice",
  summary:
    "Practise monohybrid crosses, test crosses and inheritance probabilities with original examples and RBSE Class 12 Biology papers.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "Inheritance questions ask you to move between what you can observe, the alleles an individual may carry and the possibilities for its offspring. A small table helps you keep those ideas separate. The exercises in this guide use simplified, imaginary plant traits. Use the linked RBSE Biology papers to find additional questions and check the assumptions given in each one.",
  sections: [
    {
      id: "read-the-assumptions",
      heading: "Read which traits and alleles the question describes",
      paragraphs: [
        "Start by listing the trait being discussed and the symbols the question uses. A genotype is the combination of alleles an individual carries for the question. A phenotype is the trait you observe or describe. If the question says one allele is completely dominant, a single copy is enough for the dominant phenotype in that model. Keep the same symbols throughout your solution.",
        "Write down the assumptions before trying to calculate. A question may involve one gene with complete dominance, two genes with independent assortment or a different relationship entirely. The expected proportions depend on those details. If the question provides a rule for the trait, use that rule to turn genotypes into phenotypes. Leave a short note beside the table if the assumption is easy to forget.",
      ],
    },
    {
      id: "monohybrid",
      heading: "Organise a one-trait cross",
      paragraphs: [
        "Imagine a plant with purple or white flowers. In this exercise, P gives purple flowers and is completely dominant over p, which gives white flowers when both copies are p. A Pp plant can contribute P or p to an offspring, with equal probability in this model. Write the possible alleles from one parent across the top of a grid and those from the other parent down the side.",
      ],
      subsections: [
        {
          heading: "Worked example: two plants with genotype Pp",
          paragraphs: [
            "For Pp × Pp, fill the four boxes with PP, Pp, Pp and pp. The genotype probabilities are one quarter PP, one half Pp and one quarter pp. For phenotypes, the first three boxes all give purple flowers, so the expected probabilities are three quarters purple and one quarter white. The genotype ratio is 1:2:1 and the phenotype ratio is 3:1 under the assumptions in this exercise.",
            "Check your answer by starting from the white-flowered outcome. An offspring needs p from each parent. One half multiplied by one half gives one quarter. The other three quarters have at least one P. This route helps you verify the grid if the question asks for one outcome and you want a second way to check your count.",
          ],
        },
      ],
    },
    {
      id: "test-cross",
      heading: "Use a test cross to distinguish possible genotypes",
      paragraphs: [
        "A purple-flowered plant in this exercise could be PP or Pp. Imagine crossing it with a white-flowered pp plant. If the unknown parent is PP, its offspring in this model all have genotype Pp and purple flowers. If the unknown parent is Pp, the offspring can be Pp or pp, with a probability of one half each. Make these predictions separately before deciding what an observation supports.",
        "If a white-flowered offspring appears, it received p from the unknown parent, so that parent must be Pp in the exercise. If you observe three purple offspring from a Pp × pp cross, that result is possible too. Its probability is 1/2 × 1/2 × 1/2 = 1/8, assuming independent outcomes. A small set of purple offspring alone cannot rule out Pp.",
      ],
    },
    {
      id: "two-traits",
      heading: "Calculate one trait at a time when the question allows it",
      paragraphs: [
        "Suppose a second imaginary trait is controlled by R and r, with R completely dominant, and the question says the genes assort independently. Both parents are PpRr. From the one-trait exercise, the probability of the purple phenotype is three quarters. By the same reasoning, the probability of showing the dominant R phenotype is also three quarters.",
        "The probability of both dominant phenotypes is three quarters multiplied by three quarters, or nine sixteenths. The probability of purple flowers with the recessive phenotype for the second trait is three quarters multiplied by one quarter, or three sixteenths. Write out the two separate probabilities first. If the question does not allow you to assume independence, use the information it gives about the traits.",
      ],
    },
    {
      id: "probabilities-and-counts",
      heading: "Distinguish expected proportions from observed counts",
      paragraphs: [
        "A ratio describes the probabilities in the model. A group of four offspring from Pp × Pp can include two, one or even zero white-flowered plants. If a question asks for the expected count of white flowers among 80 offspring, take one quarter of 80 to get 20. If it asks how many were actually observed, use the recorded data supplied in the question.",
        "When an exercise gives a table of observed counts, add the counts first and check the total. Work out the expected numbers from the stated probability model if asked. Then compare the expected and observed values in the units given. A sentence such as ‘20 were expected and 18 were observed’ reports the comparison clearly without adding an explanation the question has not established.",
        "Sometimes the question narrows the group first. In the Pp × Pp example, suppose you are told the offspring has purple flowers and asked for the probability it is Pp. Of the four equally likely boxes, three give purple flowers. Two of those three are Pp, so the probability among purple-flowered offspring is two thirds. The original one half describes all offspring before you know their flower colour.",
      ],
    },
    {
      id: "paper-practice",
      heading: "Make each probability answer traceable",
      paragraphs: [
        "After choosing a relevant question from the papers below, write the parents, their possible contributions and the outcome you are counting. Label a ratio as genotype or phenotype. If you multiply two probabilities, say which outcomes they describe and note the assumption that makes the multiplication valid. This gives the reader a way to understand your final number.",
        "To review a mistake, change only one condition and solve the problem again. Change one parent from Pp to pp, or change the question from probability to expected number among 80 offspring. Compare the two solutions and identify which line changes. Use the next archived paper or your own chapter exercises to test that step with unfamiliar symbols.",
      ],
    },
  ],
  papers: [
    { label: "RBSE Class 12 Biology paper collection", href: "/rajasthanboard/class-12/biology" },
    {
      label: "RBSE Class 12 Biology final paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-biology-ss-42-2026",
    },
    {
      label: "RBSE Class 12 Biology model paper (2027 archive)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-model-paper-biology-42-2027",
    },
    {
      label: "RBSE Class 12 Biology half-yearly paper (2026–27)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-12-half-yearly-biology-1228-301126-2027",
    },
  ],
  relatedSlugs: ["rbse-class-12-half-yearly-papers-2025-26", "write-better-exam-answers"],
} satisfies Guide;
