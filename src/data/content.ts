export type NavLinkItem = {
  label: string
  href: string
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Platform', href: '#platform' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Market & Pricing', href: '#market-pricing' },
  { label: 'FAQ', href: '#faq' },
]

export type CapabilityCard = {
  title: string
  description: string
}

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    title: 'Rulebooks and personalised route mapping',
    description:
      'Versioned rulebooks represent the regulator’s requirements, stages, tests, fees, validity periods, and dependencies. The route map uses the applicant’s profession, country and year of qualification, registration history, and current position. Guidance links back to its published source.',
  },
  {
    title: 'Requirement-linked document checks',
    description:
      'Show which evidence meets a requirement and which items need a certified copy, a translation, or direct issue by a university or regulator abroad. Prioritise long-lead issuer requests. The planned product uses AI to extract document fields for the applicant to confirm and flags uncertain values for checking.',
  },
  {
    title: 'Evidence file',
    description:
      'Organise documents in the order the regulator expects, with each item linked to its requirement and source. The product plan includes a downloadable checklist for the applicant to use before submitting.',
  },
  {
    title: 'Tracker and next action',
    description:
      'Bring together English test validity, CBT and OSCE booking windows where applicable, application deadlines, and expected arrival of overseas documents. Show the single valid next action and why it comes first. Reminders are a planned Tracking Plan feature.',
  },
  {
    title: 'Source-linked guidance',
    description:
      'Explain published requirements in plain language. The planned product limits AI-written explanations to traced content and uses fixed templates for critical items such as fees and deadlines. Registered professionals review rulebooks before release. A regulated adviser referral is planned for immigration questions, subject to applicant consent and an adviser being appointed.',
  },
  {
    title: 'Regulator change updates',
    description:
      'Explain how reviewed changes can be applied to affected routes, evidence files, and deadlines. The initial process is assisted. Automated change monitoring with human approval is planned for Month 12.',
  },
]

export type TimelineItem = {
  period: string
  detail: string
}

export const COVERAGE_TIMELINE: TimelineItem[] = [
  {
    period: 'Months 5–6',
    detail:
      'NMC pilot for overseas-qualified nurses and midwives living in the UK. The plan targets a 50-person pilot cohort.',
  },
  {
    period: 'Month 7',
    detail: 'Planned public launch after the pilot review. Paid Tracking Plan begins.',
  },
  {
    period: 'Month 9',
    detail: 'Planned Hindi and Nepali guidance. English is the first supported language.',
  },
  {
    period: 'Month 10',
    detail:
      'Planned Employer Places and consent-based progress view. Care employers can see the staff member’s stage and next date after the staff member consents. The staff member’s documents stay private.',
  },
  {
    period: 'Month 12',
    detail:
      'First planned Health and Care Professions Council (HCPC) routes, with coverage expanding over time.',
  },
  {
    period: 'Month 24',
    detail:
      'Planned pharmacy routes for the General Pharmaceutical Council (GPhC) and the Pharmaceutical Society of Northern Ireland (PSNI).',
  },
  {
    period: 'Month 30',
    detail:
      'Planned Ireland nursing route through the Nursing and Midwifery Board of Ireland (NMBI).',
  },
]

export type HowItWorksStep = {
  step: number
  title: string
  description: string
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    step: 1,
    title: 'Share your starting point',
    description:
      'Enter your profession, country and year of qualification, registration history, and current UK position.',
  },
  {
    step: 2,
    title: 'See your route',
    description:
      'Review the stages, tests, fees, and usual sequence drawn from the regulator’s published guidance.',
  },
  {
    step: 3,
    title: 'Check your documents',
    description:
      'See where certified copies, translations, or documents sent directly by overseas issuers are needed.',
  },
  {
    step: 4,
    title: 'Organise your evidence',
    description:
      'Review a file ordered by requirement, with the source and issuer recorded for each item.',
  },
  {
    step: 5,
    title: 'Track important dates',
    description:
      'Follow test validity, booking windows, deadlines, and expected document arrival in one timeline.',
  },
  {
    step: 6,
    title: 'Take the next valid step',
    description:
      'See the action you can take now, why it comes first, and what is still outstanding. Submit the application yourself through the regulator’s process when ready.',
  },
]

export type PricingRow = {
  offer: string
  price: string
  billingAndTiming: string
  included: string
}

export const PRICING_ROWS: PricingRow[] = [
  {
    offer: 'Pilot Route Plan',
    price: '£75',
    billingAndTiming: 'One-off pilot price in Months 5–6',
    included:
      'Route Plan for the pilot cohort. Tracking is free until Month 7, with an optional paid Tracking Plan from Month 7.',
  },
  {
    offer: 'Route Plan',
    price: '£149 including VAT',
    billingAndTiming:
      'One-off per route. Planned standard public pricing from Month 7 after pilot review.',
    included: 'Intake, route map, document check, evidence file, and next action.',
  },
  {
    offer: 'Tracking Plan',
    price: '£9.99 a month including VAT',
    billingAndTiming: 'Optional monthly subscription from Month 7. Cancel any time.',
    included: 'Validity and booking-window tracking, deadline alerts, and rule-change alerts.',
  },
  {
    offer: 'Employer Place',
    price: '£249 excluding VAT',
    billingAndTiming: 'Per place, invoiced on 30-day terms, planned from Month 10.',
    included:
      'Route Plan, 12 months of tracking, and the consent-based employer progress view.',
  },
  {
    offer: 'Ireland Route Plan',
    price: '€179 including Irish VAT',
    billingAndTiming: 'One-off per route, planned from Month 30.',
    included: 'NMBI route for nurses in Ireland.',
  },
]

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pilot-audience',
    question: 'Who is the first pilot for?',
    answer:
      'Overseas-qualified nurses and midwives living in the UK who are preparing for NMC registration.',
  },
  {
    id: 'faq-already-started',
    question: 'What if I have already started my registration?',
    answer:
      'The planned intake considers the applicant’s current stage and the evidence they already have. The platform uses that information to show what is outstanding and the next valid step.',
  },
  {
    id: 'faq-route-vs-tracking',
    question: 'What is the difference between the Route Plan and the Tracking Plan?',
    answer:
      'The Route Plan covers the route map, document checks, evidence file, and next action for a one-off £149 including VAT. The optional Tracking Plan is £9.99 a month including VAT from Month 7 and covers date tracking and alerts. It can be cancelled any time.',
  },
  {
    id: 'faq-submissions-decisions',
    question: 'Does ProRoute submit applications or decide who is registered?',
    answer:
      'Applicants submit through the relevant regulator. The regulator makes the registration decision. ProRoute helps applicants prepare and track their route.',
  },
  {
    id: 'faq-immigration-advice',
    question: 'Does ProRoute give immigration advice?',
    answer:
      'ProRoute focuses on professional registration. For immigration questions, the planned product may offer a referral to a regulated adviser with the user’s consent.',
  },
  {
    id: 'faq-employer-visibility',
    question: 'What can care employers see?',
    answer:
      'The future Employer Place includes a progress view showing the staff member’s stage and next date with their consent. The staff member’s documents stay private.',
  },
  {
    id: 'faq-other-routes',
    question: 'When will other routes be available?',
    answer:
      'First HCPC routes are planned for Month 12, UK pharmacy routes for Month 24, and the Ireland nursing route for Month 30.',
  },
  {
    id: 'faq-pilot-form',
    question: 'What happens when I complete the pilot form?',
    answer:
      'Your pilot request details and submission timestamp are recorded so we can follow up with cohort information when pilot places open.',
  },
]
