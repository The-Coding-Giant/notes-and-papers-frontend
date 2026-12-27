import type { PaperDetail, PaperSummary } from "@/lib/api/types";
import { boardPaperInfo } from "@/lib/seo";

export interface Exercise {
  skill: string;
  question: string;
  solution: string;
  check: string;
  chapter?: { slug: string; title: string };
}

function exercise(skill: string, question: string, solution: string, check: string): Exercise {
  return { skill, question, solution, check };
}

// A stable choice for a particular paper. Example numbers have no connection to exam marks.
export function variant(slug: string, count: number) {
  let value = 0;
  for (const char of slug) value = (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0;
  return value % count;
}

type TopicRule = [RegExp, (n: number) => Exercise];

const subjects: TopicRule[] = [
  [/artificial intelligence|intelligent systems|\bai\b/i, (n) => exercise(
    "Search algorithms · choosing a path",
    `A route from S to G costs ${n + 7} units directly. Going through A costs ${n} units to reach A and 3 more to reach G. Which path would breadth-first search return? What changes with uniform-cost search?`,
    `Breadth-first search explores by depth, so it reaches G in one edge. Uniform-cost search expands the least expensive path first. After expanding A it can reach G for ${n} + 3 = ${n+3} units, saving 4 units over the direct route.`,
    "Stop uniform-cost search when the goal is removed from the priority queue. Stopping when the goal first enters the queue can miss the cheaper route.",
  )],
  [/machine learning|data mining|data science|pattern recognition/i, (n) => exercise(
    "Evaluating predictions",
    `A model flags ${n*2} records. Only ${n} flags are correct, and ${n*3} records actually needed a flag. Find precision and recall.`,
    `Precision asks how many flags were correct, giving ${n}/${n*2} = 50%. Recall asks how many relevant records were found, giving ${n}/${n*3} = 1/3.`,
    "Sketch two overlapping circles and label the overlap with the count of correct flags. Each measure uses a different circle as its denominator.",
  )],
  [/computer networks?|data communication|networking|communication systems?/i, (n) => exercise(
    "Transmission delay",
    `A ${n * 1000}-byte packet travels over a 2 Mbit/s link. How long does it take to put every bit on the link?`,
    `Convert bytes to bits first. The packet contains ${n*8000} bits. Dividing by 2,000,000 bits per second gives ${4*n} milliseconds.`,
    "Transmission time ends when the last bit enters the link. Signal travel time and time spent waiting in a queue are separate.",
  )],
  [/database|\bdbms\b|\bsql\b/i, (n) => exercise(
    "Joining tables",
    `A class has ${n} students. Two have no submissions and every other student has submitted twice. How many rows does a left join from students to submissions produce?`,
    `The ${n-2} students with work contribute ${2*(n-2)} rows. The unmatched students each contribute one row with empty submission fields. Total = ${2*n-2} rows.`,
    "COUNT(*) counts every joined row. COUNT(submission_id) skips the two null IDs.",
  )],
  [/data structures?|algorithms?|computer programming|programming in|object oriented|\bjava\b/i, (n) => exercise(
    "Tracing a loop",
    `A loop runs from i = 1 to ${n}. Inside it a second loop prints i stars. How many stars are printed in total?`,
    `Row one prints one star and row ${n} prints ${n}. The sum 1 + 2 + … + ${n} is ${n} × ${n+1} ÷ 2 = ${n*(n+1)/2}. In general the total grows quadratically.`,
    "Write out the first three rows. An inner loop whose length depends on i cannot be counted as a full square of iterations.",
  )],
  [/operating system/i, (n) => exercise(
    "Scheduling",
    `Two jobs are ready together. Job A takes ${n+2} ms and B takes ${n-2} ms. With no switching delay, how does starting B first affect mean waiting time?`,
    `The first job waits zero. With A first, the mean wait is ${(n+2)/2} ms. With B first it is ${(n-2)/2} ms. Starting the shorter job saves 2 ms on average.`,
    "Waiting time ends when a job starts in this non-preemptive example. Completion time includes the job’s own run time.",
  )],
  [/computer fundamentals|digital electronics|digital logic|computer org|computer architecture|computer applications?|information technology|computer science/i, (n) => exercise(
    "Binary place values",
    `A register holds the unsigned integer ${n+16}. Write the value using exactly eight binary digits.`,
    `The largest power of two that fits is 16. Subtract it and encode the remaining ${n} in the lowest four places. With leading zeroes the result is ${(n+16).toString(2).padStart(8,"0")}.`,
    "Read the result from right to left with weights 1, 2, 4, 8, 16, 32, 64 and 128. Add only the weights marked with a one.",
  )],
  [/electrical|circuits?|electronics|power system|electricity|physics|instrumentation/i, (n) => exercise(
    "Current division",
    `Resistors of ${n} Ω and ${n*2} Ω are connected in parallel across ${n*2} V. What current must the supply deliver?`,
    `Both branches see ${n*2} V. Using I = V/R, the first draws 2 A and the second draws 1 A. The supply delivers 3 A.`,
    "The equivalent resistance should be smaller than either branch resistance. Divide the supply voltage by 3 A to confirm.",
  )],
  [/engineering mechanics|strength of materials|structural|machine design|design of machine|theory of machines|applied mechanics|solid mechanics/i, (n) => exercise(
    "Moments about a support",
    `A simply supported beam spans ${n*3} m. A 12 kN point load acts ${n} m from the left support. Ignore beam weight. Find the vertical reactions.`,
    `About the left support the load produces a moment of ${n*12} kN·m. The right reaction balances it over ${n*3} m, giving 4 kN. Vertical equilibrium gives 8 kN at the left.`,
    "The nearer support carries the larger force. Check moments once more about the right support.",
  )],
  [/fluid|hydraulic|irrigation|water supply|hydrology/i, (n) => exercise(
    "Continuity of flow",
    `Water flows steadily through a full pipe at ${n} L/s. If the flow area halves with no leakage, what happens to discharge and mean speed?`,
    `Each second the same ${n} litres cross both sections. In Q = Av, the new area is A/2, so the speed doubles to maintain the flow rate.`,
    "If the diameter were halved, the area would be one quarter. A circular pipe’s area depends on the square of its diameter.",
  )],
  [/thermo|heat transfer|thermal|refrigeration|heat engine/i, (n) => exercise(
    "First law of thermodynamics",
    `A closed system absorbs ${n*100} J of heat and does ${n*30} J of work. Find its change in internal energy, ignoring kinetic and potential energy changes.`,
    `Taking work done by the system as positive, ΔU = Q − W. The energy retained is ${n*100} − ${n*30} = ${n*70} J.`,
    "State the sign convention before substituting values. Work done on the system would add energy.",
  )],
  [/surveying|civil engineering|building material|construction|concrete|geotechnical|architecture/i, (n) => exercise(
    "Reading a scale drawing",
    `A rectangular plot on a 1 to 200 plan measures ${n} cm by 4 cm. Find its ground area in square metres.`,
    `Each centimetre represents 200 cm, or 2 metres. The ground lengths are ${n*2} m and 8 m. Their product gives ${n*16} m².`,
    "A scale factor applies to both lengths. Squaring the conversion factor is essential when comparing areas.",
  )],
  [/statistics|statistical|quantitative techniques|data interpretation/i, (n) => exercise(
    "Weighted averages",
    `One tutorial group of ${n} students averages 70 marks and a second group of ${n*2} averages 55. What is the overall mean?`,
    `The two totals are ${n*70} and ${n*110}. Divide ${n*180} by ${n*3} students to get 60 marks.`,
    "The bigger group pulls the combined result towards 55. Simply averaging 70 and 55 would give the smaller group too much influence.",
  )],
  [/mathematics|algebra|calculus|\bmaths?\b|numerical methods/i, (n) => exercise(
    "A quadratic from two conditions",
    `Two positive integers differ by 3 and their product is ${n*(n+3)}. Form an equation and recover both numbers.`,
    `Let the smaller number be x. Then x(x + 3) = ${n*(n+3)}. Factor the rearranged equation as (x − ${n})(x + ${n+3}) = 0. Only x = ${n} is positive, so the pair is ${n} and ${n+3}.`,
    "Substitute into both conditions. A correct product alone does not settle the question.",
  )],
  [/accountancy|accounting|costing|management account|finance|financial|commerce|\bbanking\b/i, (n) => exercise(
    "Reading a cash book",
    `A shop starts with ₹${n},000 in cash, sells goods worth ₹2,000 on credit and pays ₹700 in wages. Find the closing cash balance.`,
    `Only the wage payment moves cash today. Start with ₹${n},000 and deduct ₹700 to get ₹${(n-1)},300. The credit sale creates an amount receivable until the customer pays.`,
    "For every entry, ask who actually handed over money on the date being recorded.",
  )],
  [/economics|microeconom|macroeconom|\beconomy\b/i, (n) => exercise(
    "Demand and supply",
    `At ₹${n*10}, buyers want 80 notebooks but sellers bring 50. At ₹${n*10+5}, both sides plan to trade 65. Where is equilibrium?`,
    `At the first price there is excess demand of 30 notebooks. At ₹${n*10+5}, planned purchases match planned sales, so the equilibrium quantity is 65.`,
    "Label price on the vertical axis. At one fixed price, measure the gap between quantities horizontally.",
  )],
  [/management|marketing|organisation|organization|business studies|human resource|entrepreneur/i, (n) => exercise(
    "Finding a bottleneck",
    `A small unit can make ${n*10} items, inspect ${n*8} and pack ${n*12} in a day. Which stage should a manager investigate before promising more deliveries?`,
    `Inspection limits completed orders to ${n*8} per day. Raising production alone leaves ${n*2} extra items waiting after the first day. Test an additional inspection shift and measure completed orders.`,
    "State your assumption that each item passes through all three stages. A process with parallel routes needs a different capacity calculation.",
  )],
  [/chemistry|chemical science/i, (n) => exercise(
    "From mass to particles",
    `Two samples contain ${n*18} g of water and ${n*44} g of carbon dioxide. Which contains more molecules? Use 18 and 44 g/mol respectively.`,
    `Mass divided by molar mass gives ${n} mol in each case. A mole represents the same number of molecules for either substance, so the counts are equal.`,
    "The heavier sample can have the same number of molecules because each carbon dioxide molecule has more mass.",
  )],
  [/botany|zoology|biology|life science|nursing|\bneet\b|\bruhs\b/i, (n) => exercise(
    "Reading a genetics problem",
    `A plant with genotype Tt is crossed with tt. T is dominant for tall stems. Of ${n*10} offspring, how many tall plants would you expect?`,
    `The first plant can pass on T or t with equal probability. The second passes on t. Half the expected offspring are Tt, so the expected number of tall plants is ${n*5}.`,
    "An expected count describes a probability model. A small group of actual offspring can give a different count.",
  )],
  [/geography|geology|earth science|environmental/i, (n) => exercise(
    "Reading contour lines",
    `Two paths each climb ${n*20} m. Path A covers ${n*100} m horizontally and B covers ${n*200} m. Which has the steeper average gradient?`,
    "Gradient is rise divided by horizontal distance. A rises 1 m for every 5 m across, while B rises 1 m for every 10 m. A has twice the average gradient.",
    "On a contour map, the same height interval occupies less horizontal space on a steeper slope.",
  )],
  [/history|historical|archaeology|ancient india/i, () => exercise(
    "Evaluating historical evidence",
    "A collector reports a good harvest, while village petitions from the same year ask for tax relief. How could a historian investigate the difference?",
    "Check whether the two records cover the same villages and season. A district average can hide a local crop failure. Compare rainfall records, local prices and revenue collected with each account.",
    "Identify who produced each document, who was meant to read it and what the writer hoped to achieve.",
  )],
  [/political science|public admin|constitution|\bpolity\b|civics|\bupsc\b|\bmppsc\b/i, () => exercise(
    "Testing a policy claim",
    "A district reports that all villages have a bus stop. Does that establish that every student can travel to school?",
    "A stop counts infrastructure. Access also depends on fares, route coverage, travel time and whether services run at school hours. Compare actual journey times and attendance before and after a timetable change.",
    "Give one measurable outcome and one group the district average could overlook. Students in remote hamlets make a useful example.",
  )],
  [/judicial|civil judge|\blaw\b|\bclat\b|\baibe\b|\badpo\b/i, () => exercise(
    "Applying a stated rule",
    "A fictional club rule permits late entries only if the organiser caused the delay. A student arrived on time, but a staff member directed them to the wrong room. What further fact matters?",
    "Establish whether that staff member was acting for the organiser and whether the directions actually caused the missed deadline. If both are established, the exception can apply.",
    "Separate the general rule, the exception and the facts still missing. Avoid importing rules from outside the problem.",
  )],
  [/psychology|education|pedagogy|curriculum|teaching|\b(?:reet|ctet|tet|bstc|deled)\b/i, () => exercise(
    "Spotting a misconception",
    "A learner says that 1/8 is greater than 1/6 because 8 is greater than 6. How would you test the reasoning before correcting it?",
    "Ask the learner to draw two equal strips and shade one of eight parts on the first and one of six on the second. More equal parts make each part smaller. Ask the learner to predict the larger of 1/9 and 1/7.",
    "Check that both drawings start from the same whole. Different strip lengths would obscure the idea being tested.",
  )],
  [/sociology|social research|social work|ugc net|research method/i, (n) => exercise(
    "Sampling bias",
    `A survey asks ${n*50} library visitors how often students use the library. What group is missing? Would doubling the sample fix the problem?`,
    "Non-visitors cannot enter the sample. Frequent visitors also get more chances to be selected. Sample students from the enrolment list across courses, then ask the same question.",
    "A larger sample can improve precision while leaving the selection bias intact.",
  )],
  [/\bhindi\b|हिन्दी|हिंदी/i, () => exercise(
    "हिन्दी व्याकरण · वाक्य में बदलाव",
    "‘सुबह होते ही बच्चे मैदान में पहुँच गए।’ इसी अर्थ को मिश्र वाक्य में कैसे लिखेंगे?",
    "‘जैसे ही सुबह हुई, बच्चे मैदान में पहुँच गए।’ यहाँ ‘जैसे ही सुबह हुई’ समय बताने वाला आश्रित उपवाक्य है। ‘बच्चे मैदान में पहुँच गए’ मुख्य उपवाक्य है।",
    "दोनों रूपों में घटनाओं का क्रम जाँचें। सुबह होने और बच्चों के पहुँचने के बीच का सम्बन्ध बना रहना चाहिए।",
  )],
  [/\benglish\b|business communication|communication skills/i, (n) => exercise(
    "Subject and verb agreement",
    `Choose the verb in this sentence. Each of the ${n} teams (has / have) submitted a report. How would the answer change if it began with “All”?`,
    "Each takes the singular verb ‘has’. With ‘All of the teams’ the subject refers to the teams together, so ‘have’ fits.",
    "Read the first version without the phrase starting with ‘of’. You can hear the agreement in ‘Each has submitted a report’.",
  )],
];

const aptitude = /^(?:ssc|sbi-clerk|jee|nda|gate|cat|cmat|nmms|jnvst|aissee|ntse|wbjee|agniveer|rms|rpf-constable|jeecup|rajasthan-4th-grade|uttar-pradesh-pet|.*-police-.*)$/;

export function subjectExercise(p: PaperDetail): Exercise | undefined {
  if (p.kind !== "question_paper" && p.kind !== "mock_test") return;
  const board = boardPaperInfo(p);
  const subject = (board?.subject || p.subject_name || p.title).replace(/\b(?:hindi|english)\s+(?:medium|version)\b/gi, "");
  const schoolClass = board?.cls ?? /\bclass\s*(\d+)\b/i.exec(p.title)?.[1];
  if ((schoolClass && Number(schoolClass) < 9) || /\b(?:kg|lkg|ukg)\b/i.test(subject)) return;
  const n = 4 + variant(p.slug, 12);
  const match = subjects.find(([re]) => re.test(subject));
  if (match) return match[1](n);
  if (p.exam_slug && aptitude.test(p.exam_slug)) {
    return exercise(
      "Quantitative reasoning · changing percentages",
      `A bus pass costs ₹${n*100}. Its price rises 20% and falls 20% the next month. What is the final price?`,
      `The first change gives ₹${n*120}. The discount now applies to this higher price. Subtract ₹${n*24}, leaving ₹${n*96}. The result is 4% below the original price.`,
      "Check by multiplying 1.20 by 0.80. Equal percentage changes in opposite directions have different bases.",
    );
  }
}

// The API's other_years may include an entire exam section. Exclude different
// subjects, duplicate years and other sittings before suggesting a comparison.
export function companionPaper(p: PaperDetail): PaperSummary | undefined {
  if (!p.year) return;
  const year = p.year;
  const board = boardPaperInfo(p);
  return p.other_years
    .filter((other) => {
      if (!other.year || other.year === year || other.kind !== p.kind || other.slug === p.slug) return false;
      if (p.subject_slug && p.course_slug && p.term_slug && p.university_slug) {
        return other.university_slug === p.university_slug && other.course_slug === p.course_slug &&
          other.term_slug === p.term_slug && other.subject_slug === p.subject_slug;
      }
      if (!board?.subject) return false;
      const comparison = boardPaperInfo(other);
      return comparison?.cls === board.cls && board.type === comparison.type &&
        comparison.subject.toLowerCase() === board.subject.toLowerCase();
    })
    .sort((a,b) => Math.abs((a.year ?? year) - year) - Math.abs((b.year ?? year) - year))[0];
}
