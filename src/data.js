export const sourceUrl = 'https://github.com/muddaxxar1-sys/saas-landing-react-tailwind'
export const demoUrl = 'https://muddaxxar1-sys.github.io/saas-landing-react-tailwind/'

export const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#stories', label: 'Stories' },
  { href: '#faq', label: 'FAQ' },
]

export const features = [
  {
    id: 'funnels',
    title: 'Funnels you can read aloud',
    body: 'Each step keeps a name, a count, and one line of context. The path stays short on purpose.',
    icon: 'funnel',
    visual: 'funnel',
  },
  {
    id: 'retention',
    title: 'Retention, week by week',
    body: 'Cohorts sit in a grid that still makes sense when someone shares the screen in a meeting.',
    icon: 'grid',
    visual: 'grid',
  },
  {
    id: 'notes',
    title: 'Notes beside the chart',
    body: 'The decision lives next to the metric it refers to, so the next person is not starting from a blank page.',
    icon: 'note',
  },
  {
    id: 'alerts',
    title: 'Alerts with a volume knob',
    body: 'Thresholds you choose, quiet hours you keep, and a digest instead of a new tab every hour.',
    icon: 'bell',
  },
  {
    id: 'roles',
    title: 'A first screen for each role',
    body: 'Product, growth, and support open the same workspace on the view they actually use.',
    icon: 'people',
  },
  {
    id: 'exports',
    title: 'Exports without a project',
    body: 'A CSV, a read-only link, or a note on a schedule, without a separate reporting project.',
    icon: 'export',
  },
]

export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    blurb: 'For one person learning the layout.',
    monthly: 0,
    yearly: 0,
    featured: false,
    points: ['One workspace', 'Funnels and a retention grid', 'A week of sample history', 'Personal notes'],
  },
  {
    id: 'studio',
    name: 'Studio',
    blurb: 'For a small product team sharing one desk.',
    monthly: 32,
    yearly: 24,
    featured: true,
    points: [
      'Everything in Starter',
      'Shared notes for up to 8 people',
      'Quiet alerts',
      'CSV export',
      'Role-based first screens',
    ],
  },
  {
    id: 'organization',
    name: 'Organization',
    blurb: 'For several squads that need separation.',
    monthly: 96,
    yearly: 72,
    featured: false,
    points: [
      'Everything in Studio',
      'A space for each squad',
      'Permissions by role',
      'A history of note edits',
      'Scheduled digests',
    ],
  },
]

export const stories = [
  {
    id: 'leila',
    quote:
      'I want the activation funnel and the sentence we wrote about it on the same screen. The rest of the suite can wait.',
    name: 'Leila Okonkwo',
    role: 'Product manager',
  },
  {
    id: 'jonas',
    quote:
      'The retention grid is plain enough to share in a Monday meeting without a tour of how to read it.',
    name: 'Jonas Berger',
    role: 'Growth analyst',
  },
  {
    id: 'priya',
    quote:
      'We are two people. A shared notebook that also draws the chart is the size of tool we actually finish setting up.',
    name: 'Priya Raman',
    role: 'Studio founder',
  },
]

export const faqs = [
  {
    id: 'real-product',
    question: 'Is Meridian a real product?',
    answer:
      'No. Meridian is a fictional analytics workspace made for this portfolio. It does not create accounts, collect product data, or take payment.',
  },
  {
    id: 'author',
    question: 'Who built this page?',
    answer:
      'Muddassar Raza, a front-end developer. This project uses React, Tailwind CSS, and Vite. His practice also includes WordPress, Shopify, and Webflow.',
  },
  {
    id: 'plans',
    question: 'What do the plan buttons do?',
    answer:
      'They select a plan and restate the price for the billing period you chose. The figure stays on the page. There is no checkout.',
  },
  {
    id: 'quotes',
    question: 'Are the quotes from customers?',
    answer:
      'No. The names are fictional and are not tied to a company. The shapes in the logo row are layout placeholders, not clients.',
  },
  {
    id: 'theme',
    question: 'Will dark mode still be on tomorrow?',
    answer:
      'Yes, in this browser. The choice is saved in localStorage and applied before the next paint. If you have not chosen, the page follows your system setting.',
  },
  {
    id: 'license',
    question: 'Can I use the code?',
    answer:
      'Yes. The source repository is linked in the footer and the project is released under the MIT license.',
  },
]

export function priceFor(plan, yearly) {
  return yearly ? plan.yearly : plan.monthly
}

export function planSummary(plan, yearly) {
  const price = priceFor(plan, yearly)
  if (price === 0) {
    return `${plan.name} selected. $0 per month. Nothing is billed.`
  }
  if (yearly) {
    return `${plan.name} selected. $${price} per month, $${price * 12} billed once a year. Nothing is billed.`
  }
  return `${plan.name} selected. $${price} per month. Nothing is billed.`
}
