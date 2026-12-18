export type Domain =
  | "Pain burden"
  | "Sensitization"
  | "Sleep"
  | "Stress load"
  | "Interference";

export interface Choice {
  id: string;
  label: string;
  points: number;
}

export interface Question {
  id: string;
  step: number;
  domain: Domain;
  prompt: string;
  help: string;
  multi: boolean;
  choices: Choice[];
  noneId?: string;
}

export type Answers = Record<string, string[]>;

export const questions: Question[] = [
  {
    id: "sites",
    step: 1,
    domain: "Pain burden",
    prompt: "Which sites have been painful or aching in the past 3 months?",
    help: "Tick every site that has bothered you. Choose none if pain has not been an issue.",
    multi: true,
    noneId: "sites-none",
    choices: [
      { id: "sites-none", label: "None — no recurring pain", points: 0 },
      { id: "sites-head", label: "Headache or jaw", points: 1 },
      { id: "sites-neck", label: "Neck or shoulders", points: 1 },
      { id: "sites-back", label: "Low back", points: 1 },
      { id: "sites-limbs", label: "Knees, hips or other joints", points: 1 },
      { id: "sites-wide", label: "Widespread — three or more regions at once", points: 2 },
    ],
  },
  {
    id: "duration",
    step: 1,
    domain: "Pain burden",
    prompt: "How long did your longest pain episode last in the past 3 months?",
    help: "Duration is the strongest single signal that pain is becoming chronic.",
    multi: false,
    choices: [
      { id: "d-none", label: "No pain episodes", points: 0 },
      { id: "d-days", label: "A few days, then fully gone", points: 0 },
      { id: "d-weeks", label: "One to three weeks", points: 1 },
      { id: "d-month", label: "More than four weeks, or still present", points: 2 },
    ],
  },
  {
    id: "sensitization",
    step: 2,
    domain: "Sensitization",
    prompt: "Which of these sensitization signs apply to your pain?",
    help: "These are the nervous-system warning signs clinicians watch for — no test needed.",
    multi: true,
    noneId: "s-none",
    choices: [
      { id: "s-none", label: "None of these", points: 0 },
      { id: "s-allodynia", label: "Normally harmless things hurt (light touch, clothing, mild pressure)", points: 2 },
      { id: "s-spread", label: "Pain spreads beyond the spot where it started", points: 2 },
      { id: "s-flare", label: "Pain flares for a day or more after activity or stress", points: 1 },
      { id: "s-windup", label: "Each episode feels worse than the last", points: 1 },
    ],
  },
  {
    id: "sleep",
    step: 2,
    domain: "Sleep",
    prompt: "How has your sleep been over the past month?",
    help: "Short, irregular sleep both mimics and magnifies chronic-pain risk in adult ADHD.",
    multi: false,
    choices: [
      { id: "sl-good", label: "Falling asleep easily, 7 or more hours most nights", points: 0 },
      { id: "sl-broken", label: "Short or broken sleep a few nights a week", points: 1 },
      { id: "sl-short", label: "Under 6 hours most nights", points: 2 },
      { id: "sl-insomnia", label: "Insomnia 3 or more nights a week, or pain wakes me at night", points: 2 },
    ],
  },
  {
    id: "stress",
    step: 3,
    domain: "Stress load",
    prompt: "Which stressors are active in your life right now?",
    help: "Chronic and childhood stress are tied to the pro-inflammatory picture linked with ADHD.",
    multi: true,
    noneId: "st-none",
    choices: [
      { id: "st-none", label: "None of these", points: 0 },
      { id: "st-work", label: "Ongoing work or study overload", points: 1 },
      { id: "st-money", label: "Financial or housing strain", points: 1 },
      { id: "st-family", label: "Caregiving or family conflict", points: 1 },
      { id: "st-childhood", label: "Significant childhood adversity or chronic stress", points: 2 },
      { id: "st-unmanageable", label: "Day-to-day stress feels unmanageable most days", points: 2 },
    ],
  },
  {
    id: "interference",
    step: 3,
    domain: "Interference",
    prompt: "How much does pain shape what you do?",
    help: "Early avoidance is the habit that turns recurring pain into chronic pain.",
    multi: false,
    choices: [
      { id: "i-none", label: "Pain does not limit my activities", points: 0 },
      { id: "i-some", label: "I avoid some activities because of pain", points: 1 },
      { id: "i-most", label: "Pain affects work, sleep or mood most weeks", points: 2 },
    ],
  },
];

export const STEPS = [
  { n: 1, title: "Pain picture", blurb: "Sites and duration over the past three months." },
  { n: 2, title: "Sensitization and sleep", blurb: "Nervous-system warning signs and sleep quality." },
  { n: 3, title: "Stress and impact", blurb: "Current stress load and how much pain shapes the day." },
];

export interface DomainScore {
  domain: Domain;
  points: number;
  max: number;
}

export interface Result {
  total: number;
  maxTotal: number;
  byDomain: DomainScore[];
  elevated: boolean;
  headline: string;
  reasons: string[];
  sensitizationCount: number;
}

export function scoreAssessment(answers: Answers): Result {
  const order: Domain[] = ["Pain burden", "Sensitization", "Sleep", "Stress load", "Interference"];
  const map = new Map<Domain, { points: number; max: number }>();
  for (const d of order) map.set(d, { points: 0, max: 0 });

  let total = 0;
  let maxTotal = 0;
  let sensitizationCount = 0;
  const pickedAll: string[] = [];

  for (const q of questions) {
    const picked = answers[q.id] ?? [];
    pickedAll.push(...picked);
    const pts = q.choices
      .filter((ch) => picked.includes(ch.id))
      .reduce((sum, ch) => sum + ch.points, 0);
    const max = q.multi
      ? q.choices.reduce((sum, ch) => sum + ch.points, 0)
      : Math.max(...q.choices.map((ch) => ch.points));
    const entry = map.get(q.domain);
    if (entry) {
      entry.points += pts;
      entry.max += max;
    }
    total += pts;
    maxTotal += max;
    if (q.domain === "Sensitization") {
      sensitizationCount = picked.filter((id) => id !== "s-none").length;
    }
  }

  const reasons: string[] = [];
  if (pickedAll.includes("sites-wide")) reasons.push("Widespread pain across three or more regions");
  if (pickedAll.includes("d-month")) reasons.push("A pain episode lasting more than four weeks");
  if (sensitizationCount >= 2) reasons.push("Two or more sensitization signs reported");
  if (pickedAll.includes("sl-short")) reasons.push("Sleep under six hours most nights");
  if (pickedAll.includes("sl-insomnia")) reasons.push("Insomnia three or more nights a week");
  if (pickedAll.includes("st-childhood")) reasons.push("History of significant childhood or chronic stress");
  if (pickedAll.includes("st-unmanageable")) reasons.push("Day-to-day stress feels unmanageable");
  if (pickedAll.includes("i-some")) reasons.push("Some activity avoidance already present");
  if (pickedAll.includes("i-most")) reasons.push("Pain affects work, sleep or mood most weeks");

  const elevated = total >= 4 || sensitizationCount >= 2;
  const headline = elevated
    ? "Elevated risk — start the early-intervention bundle"
    : "Low risk — annual re-screen";

  const byDomain: DomainScore[] = order.map((d) => {
    const e = map.get(d) ?? { points: 0, max: 0 };
    return { domain: d, points: e.points, max: e.max };
  });

  return { total, maxTotal, byDomain, elevated, headline, reasons, sensitizationCount };
}

export type ModuleIcon = "moon" | "wave" | "steps";

export interface BundleModule {
  id: string;
  title: string;
  icon: ModuleIcon;
  what: string;
  actions: string[];
  cadence: string;
}

export const bundle: BundleModule[] = [
  {
    id: "sleep",
    title: "Sleep regularization",
    icon: "moon",
    what: "A fixed wake window and a wind-down routine, reviewed against stimulant timing with the prescriber.",
    actions: [
      "Same wake time seven days a week — anchor the wake time first, bedtime follows",
      "Medication timing review: last stimulant dose at least 8 hours before bed",
      "20-minute screen-free wind-down; CBT-I referral if insomnia persists at week 6",
    ],
    cadence: "Weeks 1–12 · reviewed at ADHD medication checks",
  },
  {
    id: "stress",
    title: "Stress reduction",
    icon: "wave",
    what: "Brief, repeatable down-regulation practice plus one real stressor addressed with existing ADHD support.",
    actions: [
      "Paced breathing, 5 minutes twice daily, paired with existing ADHD reminders",
      "One problem-solving session on the single biggest stressor listed today",
      "Coordinate with existing ADHD coaching or CBT — no new therapist required",
    ],
    cadence: "Weeks 1–12 · 10-minute check-in at each visit",
  },
  {
    id: "activity",
    title: "Graded activity",
    icon: "steps",
    what: "A pacing plan that reverses avoidance without boom-bust cycling, built from a one-week activity diary.",
    actions: [
      "Week 1: baseline activity diary — no changes, just data",
      "Progression capped at roughly 10% per week on the avoided activity",
      "Movement breaks every 45 minutes, paired with existing focus timers",
    ],
    cadence: "Weeks 2–12 · self-tracked, reviewed at week 6",
  },
];

export const cohort = {
  screened: 248,
  elevatedPct: 34,
  medianMinutes: 4,
  labOrders: 0,
  factors: [
    { label: "Short or broken sleep", pct: 58 },
    { label: "High current stress load", pct: 47 },
    { label: "Activity avoidance", pct: 26 },
    { label: "Pain lasting more than 4 weeks", pct: 22 },
    { label: "Two or more sensitization signs", pct: 19 },
  ],
};

export interface Vignette {
  name: string;
  context: string;
  score: string;
  track: "Elevated" | "Low";
  note: string;
}

export const vignettes: Vignette[] = [
  {
    name: "Jordan T., 22",
    context: "Transition-age · first adult-program visit after pediatric hand-off",
    score: "7 / 25",
    track: "Elevated",
    note: "Widespread pain, under 6 hours of sleep, study overload. Bundle started; sleep anchor and medication-timing review at week 2.",
  },
  {
    name: "Priya S., 34",
    context: "Established patient · annual review",
    score: "2 / 25",
    track: "Low",
    note: "No recurring pain, good sleep, manageable stress. Re-screen in 12 months; sleep and stress handout given today.",
  },
  {
    name: "Marcus L., 41",
    context: "Annual review · on stable medication",
    score: "9 / 25",
    track: "Elevated",
    note: "Low-back pain six weeks, two sensitization signs, insomnia. Bundle started; CBT-I referral at week 6.",
  },
];
