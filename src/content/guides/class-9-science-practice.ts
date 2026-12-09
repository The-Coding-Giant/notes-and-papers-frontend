import type { Guide } from "./types";

export const guide = {
  slug: "class-9-science-practice",
  title: "Class 9 Science Practice with Previous Year Papers",
  seoTitle: "Class 9 Science Practice with RBSE Papers",
  summary:
    "Use Class 9 Science notes and RBSE papers to practise motion numericals, labelled diagrams and answers that explain the science.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "A Class 9 Science paper can show whether you know a chapter well enough to use it. This guide gives you a way to choose questions, set out a motion calculation, check a cell diagram and explain an observation. The worked examples are practice exercises written for this guide. Use the linked RBSE papers for past questions and your school’s chapter list to decide what to attempt.",
  sections: [
    {
      id: "choose-questions",
      heading: "Choose questions that fit your classwork",
      paragraphs: [
        "Open the Science collection and choose one paper. Check the subject on the cover before starting, especially if your search also showed Social Science. Read the questions once with your current chapter list beside you. Mark those you have studied and save any unfamiliar chapters for later. If older papers use a different chapter name, match the idea in the question to the relevant page in your notebook.",
        "Build a short practice set around different actions. For example, choose a calculation, a question that asks for a drawing and a question that asks you to explain a result. Leave space beside each answer for corrections and write the paper name and question number at the top. You will be able to find the original wording when you return to a difficult item.",
      ],
    },
    {
      id: "motion",
      heading: "Set out your motion calculations",
      paragraphs: [
        "Write what the question gives and what it asks for before choosing a formula. Use words like distance, displacement or time beside the figures so that you can tell similar values apart. If distances or times are given in different units, convert them before adding or dividing. Keep the unit in the final line and check whether the result makes sense for the journey described.",
      ],
      subsections: [
        {
          heading: "Worked example: average speed on a short walk",
          paragraphs: [
            "A student walks 120 metres from the school gate to a shop in 60 seconds and comes back by the same route in 90 seconds. The total distance is 240 metres and the total time is 150 seconds, so the average speed is 1.6 metres per second. The student finishes at the starting point, so the displacement for the entire trip is zero. If a second part asks for average velocity, divide the zero displacement by the total time.",
            "Try changing the return time to 60 seconds. Work out both averages again, then explain in one sentence why the change affects average speed while the overall displacement stays the same. The new average speed is 2 metres per second. When you review a paper answer, use this exercise if you chose the wrong quantity or forgot to include both parts of a journey.",
          ],
        },
      ],
    },
    {
      id: "diagrams",
      heading: "Make a diagram that answers the question",
      paragraphs: [
        "Read what the question asks you to draw and which parts it asks you to identify. Sketch the main outline first, leaving room for labels. Draw each label line to the feature you mean and inspect its endpoint after writing the label. If two lines cross or both appear to end at the same place, move one label. A simple drawing with clear labels is easier to check.",
        "For a plant cell practice drawing, first try marking the cell wall, cell membrane, nucleus and large vacuole from memory. Open your chapter notes afterwards and compare the positions and line endings. Cover the completed picture and draw a smaller version. Ask a classmate to point to each part while you name it aloud. If you can name a part on someone else’s picture but cannot place it on your own, redraw that part and its immediate surroundings.",
      ],
    },
    {
      id: "explanations",
      heading: "Connect an observation to its cause",
      paragraphs: [
        "Write down what was observed and then name the property or process that explains it. The first part answers what happened. The next part explains why. When a question asks you to compare two things, use the same property on both sides of the comparison. For example, you can compare where two particles are found, or compare how two materials behave in water.",
        "Consider an original separation question. A student has a mixture of sand and salt and wants to recover both solids. Add water so the salt dissolves, then filter the mixture to collect the sand as residue. Evaporate water from the filtrate to recover the salt. The explanation is that the salt dissolves in water while the sand remains undissolved. If you stop at filtration, you have separated the sand from the solution but still need to recover the salt.",
      ],
    },
    {
      id: "correct-errors",
      heading: "Turn each correction into a practice task",
      paragraphs: [
        "On the side of your answer, write where the mistake began. Use descriptions such as chose distance instead of displacement, left the nucleus unlabelled, or named the method without explaining why it works. Keep the original attempt visible. After checking your notes, write one fresh answer below it and underline the exact step or sentence that fixes the problem.",
        "Use the correction to pick your next question. If you mixed up distance and displacement, find a journey with a turn or return. If you lost the link between a property and a separation method, change the pair of materials and justify your choice again. When a question on the next paper looks familiar, cover your notes and make the choice independently before checking.",
      ],
    },
    {
      id: "second-paper",
      heading: "Check your progress on a second paper",
      paragraphs: [
        "Choose a different Science paper from the links below. Before opening it, write the two skills you are testing so that you have a purpose for the attempt. Work on suitable questions without notes. At the end, circle the line where you handled each skill. For a calculation it could be the unit conversion, and for a diagram it could be a label ending clearly on the part you intended.",
        "If you have a complete paper that fits your syllabus, follow its instructions when you practise a full sitting. Keep a question set for any chapters you have yet to study. Bring one unresolved answer to class with the question number, your attempt and the place where you got stuck. That gives your teacher a specific point to explain.",
      ],
    },
  ],
  papers: [
    { label: "RBSE Class 9 Science paper collection", href: "/rajasthanboard/class-9/science" },
    {
      label: "RBSE Class 9 Science final paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-science-905-2026",
    },
    {
      label: "RBSE Class 9 Science half-yearly paper (2025–26)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-half-yearly-science-905-211125-2026",
    },
    {
      label: "RBSE Class 9 Science half-yearly paper (2026–27)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-9-half-yearly-science-905-301126-2027",
    },
  ],
  notes: [
    { label: "Describing Motion Around Us", href: "/notes/class-9-science-chapter-4" },
    { label: "Cell: The Building Block of Life", href: "/notes/class-9-science-chapter-2" },
  ],
  relatedSlugs: ["rbse-class-9-half-yearly-papers-2025-26", "write-better-exam-answers"],
} satisfies Guide;
