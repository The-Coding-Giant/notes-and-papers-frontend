import type { Guide } from "./types";

export const guide = {
  slug: "class-10-electricity-numericals",
  title: "Class 10 Electricity Numericals and Circuit Practice",
  seoTitle: "Class 10 Electricity Numericals",
  summary:
    "Work through Class 10 Electricity examples on Ohm’s law, series and parallel circuits, graph slopes and energy units.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  introduction:
    "In Class 10 Electricity, a formula can be correct and still give the wrong answer if you apply it to the wrong part of a circuit. This guide gives you original examples for identifying branches, finding current and reading a graph. Use the linked science papers to find additional questions that match your chapters and practise from their printed instructions.",
  sections: [
    {
      id: "identify-the-quantity",
      heading: "Name the quantity and where it is measured",
      paragraphs: [
        "Start by underlining what the question wants. It might ask for current from the source, current through a particular resistor, the potential difference across that resistor or the total resistance of the circuit. Next to each given value, write where it applies. The voltage across one component and the voltage across an entire circuit are different labels, even when they happen to have the same value.",
        "Write the units beside the quantities: volts for potential difference, amperes for current and ohms for resistance. If you see a current of 250 milliamperes, write it as 0.25 amperes before calculating with volts and ohms. A resistor with 3 volts across it and 0.25 amperes through it has a resistance of 3 ÷ 0.25 = 12 ohms. Check that your final unit matches what you worked out.",
      ],
    },
    {
      id: "series-and-parallel",
      heading: "Follow the paths through the circuit",
      paragraphs: [
        "Look for junctions where the path splits. Resistors in series carry the same current because there is one path through them. Resistors connected in parallel between the same two junctions have the same potential difference across them. A circuit drawing may bend around the page, so follow the connection points instead of deciding by how the resistors appear on the sheet.",
      ],
      subsections: [
        {
          heading: "Worked example: the same resistors in two arrangements",
          paragraphs: [
            "Suppose a 6-ohm resistor and a 3-ohm resistor are connected in series across an ideal 12-volt source. The total resistance is 9 ohms. Divide 12 by 9 to find the current of 4/3 amperes. The drop across the 6-ohm resistor is 8 volts and the drop across the 3-ohm resistor is 4 volts. Adding them gives the supply voltage of 12 volts.",
            "Now connect both resistors in parallel across the same source. Each branch has 12 volts across it. The 6-ohm branch carries 2 amperes and the 3-ohm branch carries 4 amperes. The source supplies 6 amperes in total. Dividing 12 volts by that total gives an equivalent resistance of 2 ohms. This is lower than either branch resistance, which is a useful check for this parallel pair.",
            "To practise without copying, swap the position of the two resistors in the series drawing and predict the result. The current and the two individual voltage drops stay the same in the ideal circuit. Then follow the parallel branches and explain why the branch with smaller resistance takes more current at the same potential difference.",
          ],
        },
      ],
    },
    {
      id: "graph-slope",
      heading: "Read both axes before using a graph",
      paragraphs: [
        "When a straight-line graph for an ohmic resistor has potential difference on the vertical axis and current on the horizontal axis, divide the change in voltage by the change in current to find the resistance. Select two readable points on the line and subtract their coordinates. If current is on the vertical axis instead, the slope is current change divided by voltage change, the reciprocal of resistance for that line.",
        "For example, one point is 0.2 amperes at 1.2 volts and another is 0.5 amperes at 3.0 volts. The current change is 0.3 amperes and the voltage change is 1.8 volts. The resistance is 6 ohms. Mark which value came from which axis and use the tick labels to check decimals before writing the answer.",
      ],
    },
    {
      id: "power-and-energy",
      heading: "Use power and energy for different questions",
      paragraphs: [
        "Power tells you how fast a device uses or transfers energy. Multiplying power in watts by time in seconds gives energy in joules. Multiplying power in kilowatts by time in hours gives energy in kilowatt-hours. Check the required unit before converting the time. When a question gives a price per kilowatt-hour, calculate the energy in that unit before applying the price.",
        "A device that draws a constant 60 watts for 5 hours uses 0.060 × 5 = 0.30 kilowatt-hours. If you want the same energy in joules, convert 5 hours to 18,000 seconds and multiply by 60 to get 1,080,000 joules. Try the same calculation for 30 watts over 10 hours. The energy matches because the power is half and the time is twice as long.",
      ],
    },
    {
      id: "diagrams",
      heading: "Check what each meter measures",
      paragraphs: [
        "In a circuit diagram, place an ammeter in series with the branch whose current you want to measure. A voltmeter goes across the component or pair of points whose potential difference is being measured. To check a drawing, trace the normal current path through the branch and then identify the two points the voltmeter connects.",
        "Make two copies of your simple parallel circuit. On one, show a meter reading total current before the paths split. On the other, show the current in the 6-ohm branch. Explain the different readings using the branch values you calculated above. You can practise both diagrams on paper without building a circuit.",
      ],
    },
    {
      id: "paper-practice",
      heading: "Pick a question that tests your weakest step",
      paragraphs: [
        "Look through the linked papers and choose a suitable question without reading its solution first. Write down the circuit arrangement, quantity and unit before doing any arithmetic. If you make a mistake, label it as a diagram error, a unit error or a calculation error. Then choose a fresh question that makes you do that exact step again.",
        "Keep the corrected working beside your original answer. If you used the full supply voltage for a single series resistor, draw a box around the part of the circuit being measured and calculate its voltage separately. If you reversed the axes of a graph, place the axis labels next to your slope calculation and check what the resulting units describe.",
      ],
    },
  ],
  papers: [
    { label: "RBSE Class 10 Science paper collection", href: "/rajasthanboard/class-10/science" },
    {
      label: "RBSE Class 10 Science final paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-science-s-07-2026",
    },
    {
      label: "RBSE Class 10 Science model paper (2026)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-model-paper-science-2026",
    },
    {
      label: "RBSE Class 10 Science half-yearly paper (2025–26)",
      href: "/exams/uni-rajasthanboard/rajasthan-board-class-10-half-yearly-science-1005-2026",
    },
  ],
  notes: [
    { label: "Electricity chapter notes", href: "/notes/cbse-class-10-science-chapter-11" },
    {
      label: "Magnetic Effects of Electric Current chapter notes",
      href: "/notes/cbse-class-10-science-chapter-12",
    },
  ],
  relatedSlugs: ["rbse-class-10-board-exam", "rbse-class-10-half-yearly-papers-2025-26"],
} satisfies Guide;
