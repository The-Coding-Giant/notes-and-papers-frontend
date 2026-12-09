import type { Guide } from "./types";

export const guide = {
  slug: "class-11-chemistry-practice",
  title: "Class 11 Chemistry Numericals and Equation Practice",
  seoTitle: "Class 11 Chemistry Numericals with RBSE",
  summary:
    "Practise mole calculations, balanced equations and chemical reasoning with worked examples and selected RBSE Class 11 papers.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "A chemistry numerical can go wrong even when you remember the right formula. You may start from a mass and treat it as moles, pick the wrong coefficient or round before finishing. Use this guide to set up calculations and check equations. Its worked examples are original practice exercises. The linked RBSE papers give you fresh questions once you have checked which chapters your school has covered.",
  sections: [
    {
      id: "choose-a-skill",
      heading: "Choose the skill you want to practise",
      paragraphs: [
        "Open a Chemistry paper from the collection below. If the catalog lists Agriculture Chemistry nearby, check the subject on the cover against the course you study. Read the questions and note the chapters you recognise. Choose a small group that asks you to use one method, such as converting a mass to moles or balancing an equation. Save a fresh question for the end of your practice.",
        "Make an initial attempt using the values and units given. If you need help, look up the particular conversion or rule in your textbook and then return to the question. After checking the result, work the saved question without notes. This tells you whether you can recognise the same method when a different substance or quantity appears.",
      ],
    },
    {
      id: "mass-and-moles",
      heading: "Show each conversion between mass and moles",
      paragraphs: [
        "Draw a short line between what you are given and what you need. For mass to amount in moles, divide the mass in grams by molar mass in grams per mole. For amount in moles to mass, multiply by molar mass. Keep the unit next to every number so that you can see what cancels.",
      ],
      subsections: [
        {
          heading: "Worked example: carbon dioxide from carbon",
          paragraphs: [
            "Suppose 6 g of pure carbon reacts completely with excess oxygen to form carbon dioxide. Use C + O₂ → CO₂ and take the molar masses of carbon and carbon dioxide as 12 g/mol and 44 g/mol. Divide 6 g by 12 g/mol to get 0.5 mol of carbon. The balanced equation gives one mole of carbon dioxide per mole of carbon, so the product is 0.5 mol of carbon dioxide. Multiplying by 44 g/mol gives 22 g of carbon dioxide.",
            "The product has more mass than the starting carbon because it also contains oxygen. For a quick check, use the difference to find the mass of oxygen that reacted. The difference is 16 g. Now change the starting carbon mass to 3 g, with oxygen still in excess. Predict whether the product mass will halve, then calculate it to confirm that it becomes 11 g.",
            "In a different exercise, the answer may not come out neatly. Carry the intermediate value through the rest of the calculation and round the final result as the question requires. If the answer looks too large or too small, recheck whether you used grams, moles or a quantity given in another unit.",
          ],
        },
      ],
    },
    {
      id: "balance-equations",
      heading: "Balance an equation by counting atoms",
      paragraphs: [
        "Write the correct formula for each substance. Put a small count beside each element so you can see what is unequal. Change coefficients in front of formulas and count again. Changing a subscript changes the substance represented. When you finish, check every element, including those you balanced first, because a later coefficient may have changed their totals.",
        "Practise with aluminium reacting with oxygen to form aluminium oxide. Start from Al + O₂ → Al₂O₃. Use 2Al₂O₃ on the right to make six oxygen atoms, then place 3O₂ and 4Al on the left. The final equation is 4Al + 3O₂ → 2Al₂O₃. Count four aluminium atoms and six oxygen atoms on each side. In a mole calculation, read those coefficients as amounts in the ratio 4 to 3 to 2.",
      ],
    },
    {
      id: "two-reactants",
      heading: "Check which reactant runs out first",
      paragraphs: [
        "When a problem gives the amounts of two reactants and neither is described as being in excess, use the balanced equation to check what each amount can produce. Convert both quantities to moles first if they are given as masses. The smaller predicted amount of product gives the limit under the assumptions in the problem. Write which reactant limits the result.",
        "For 2H₂ + O₂ → 2H₂O, imagine starting with 3 mol of hydrogen and 1 mol of oxygen. Three moles of hydrogen could produce 3 mol of water with enough oxygen. One mole of oxygen can produce only 2 mol of water with enough hydrogen. Oxygen therefore limits the result to 2 mol of water. In this idealised exercise, 2 mol of hydrogen react and 1 mol of hydrogen remains.",
      ],
    },
    {
      id: "theory-answers",
      heading: "Explain the evidence in a theory answer",
      paragraphs: [
        "For a question asking why, name the property and show how it produces the result. For example, ice and liquid water contain the same kind of molecules. A short explanation of how they differ should mention that molecules in ice vibrate around positions in a structure, while molecules in liquid water can move past one another. Give the detail that answers the comparison the question actually asks you to make.",
        "Keep equations and explanations close to the statements they support. If the question asks how you know a reactant is in excess, include the comparison you used. If it asks why a reported quantity has changed, check whether the amount, mass or concentration has changed. These words measure different things, and substituting one for another can make the explanation unclear.",
      ],
    },
    {
      id: "review-the-first-error",
      heading: "Review the first error and try another question",
      paragraphs: [
        "Mark the first line where your solution went off track. If the equation was unbalanced, fix it before looking for arithmetic mistakes. If the setup was correct but the unit was missing, rewrite that last line with its unit. A calculation with an early mistake can contain several wrong figures later, so check them after correcting the step that produced them.",
        "Use a second paper to repeat the same skill with new quantities. Keep the first attempt beside you after finishing and compare the two setups. If you used the right ratio both times, move to a question where you have to choose the limiting reactant. If both attempts stumble at the same line, bring that line and the original question to class.",
      ],
    },
  ],
  papers: [
    {
      label: "RBSE Class 11 Chemistry paper collection",
      href: "/rajasthanboard/class-11/chemistry",
    },
    {
      label: "RBSE Class 11 Chemistry final paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-chemistry-1126-2026",
    },
    {
      label: "RBSE Class 11 Chemistry half-yearly paper (2025–26)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-half-yearly-chemistry-1126-2026",
    },
    {
      label: "RBSE Class 11 Chemistry half-yearly paper (2026–27)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-11-half-yearly-chemistry-1126-301126-2027",
    },
  ],
  relatedSlugs: ["rbse-class-11-half-yearly-papers-2025-26", "use-previous-year-papers"],
} satisfies Guide;
