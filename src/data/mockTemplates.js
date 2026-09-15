export const POSTER_TEMPLATES = [
  {
    id: 'climate-change',
    name: '1. Climate Change',
    category: 'Climate Action',
    badgeText: 'SDG 13: Climate Action',
    headline: 'There Is No Planet B',
    subheadline: 'Rising global temperatures are driving unprecedented weather extremes and ecosystem disruptions. Collective action is imperative.',
    actionPoints: [
      'Reduce carbon emissions by choosing clean transit and renewable power',
      'Plant native trees and protect urban green canopies',
      'Advocate for institutional climate policies and net-zero targets'
    ],
    ctaText: '#ActOnClimateNow',
    organizer: 'College Climate Action Cell',
    aspectRatio: 'square',
    bgColor: 'from-rose-950 via-neutral-950 to-emerald-950',
    accentColor: '#fb7185',
    iconType: 'Flame',
    fontStyle: 'display',
    fontSize: 'large',
    textAlign: 'left'
  },
  {
    id: 'plastic-pollution',
    name: '2. Plastic Pollution',
    category: 'Marine & Waste',
    badgeText: 'SDG 14: Life Below Water',
    headline: 'Beat Plastic Pollution',
    subheadline: 'Over 8 million tons of non-biodegradable plastics flood our oceans annually, threatening marine life and contaminating food chains.',
    actionPoints: [
      'Refuse single-use plastic bags, cups, and disposable cutlery',
      'Carry reusable water bottles and steel lunch containers daily',
      'Participate in local campus and riverbank cleanup drives'
    ],
    ctaText: 'Say NO to Single-Use Plastic',
    organizer: 'EcoGen Ocean Guardians',
    aspectRatio: 'square',
    bgColor: 'from-cyan-950 via-blue-950 to-slate-950',
    accentColor: '#38bdf8',
    iconType: 'Waves',
    fontStyle: 'display',
    fontSize: 'large',
    textAlign: 'left'
  },
  {
    id: 'water-conservation',
    name: '3. Water Conservation',
    category: 'Resource Preservation',
    badgeText: 'SDG 6: Clean Water',
    headline: 'Every Drop Counts',
    subheadline: 'Less than 1% of the world’s fresh water is readily accessible. Conserving water today guarantees life and prosperity tomorrow.',
    actionPoints: [
      'Fix leaking taps and install low-flow aerators immediately',
      'Adopt rainwater harvesting systems in campuses and homes',
      'Turn off running water while brushing, soaping, and washing'
    ],
    ctaText: 'Preserve Water • Preserve Life',
    organizer: 'Youth Water Stewardship Initiative',
    aspectRatio: 'square',
    bgColor: 'from-blue-950 via-teal-950 to-slate-950',
    accentColor: '#22d3ee',
    iconType: 'Droplets',
    fontStyle: 'display',
    fontSize: 'large',
    textAlign: 'left'
  },
  {
    id: 'green-campus',
    name: '4. Green Campus',
    category: 'Institutional Sustainability',
    badgeText: 'SDG 15: Life on Land',
    headline: 'Building a Zero-Waste Green Campus',
    subheadline: 'Colleges and student communities are the epicenter of environmental leadership. Transform your campus into a sustainable haven.',
    actionPoints: [
      'Enforce strict source segregation of wet, dry, and e-waste',
      'Switch campus lighting to energy-efficient smart LED systems',
      'Establish a student-led organic composting & herbal garden'
    ],
    ctaText: 'Join the Green Campus Movement',
    organizer: 'Campus Environmental Forum',
    aspectRatio: 'square',
    bgColor: 'from-emerald-950 via-green-950 to-[#06180f]',
    accentColor: '#4ade80',
    iconType: 'TreePine',
    fontStyle: 'display',
    fontSize: 'large',
    textAlign: 'left'
  },
  {
    id: 'renewable-energy',
    name: '5. Clean Renewable Energy',
    category: 'Energy',
    badgeText: 'SDG 7: Affordable & Clean Energy',
    headline: 'Power Tomorrow with Sunshine',
    subheadline: 'Transitioning to rooftop solar and clean energy drastically cuts greenhouse gas emissions and stabilizes climate vulnerability.',
    actionPoints: [
      'Advocate for rooftop solar installations in educational buildings',
      'Unplug standby appliances and optimize daily power usage',
      'Support decentralized community clean energy projects'
    ],
    ctaText: 'Embrace Solar Power Today',
    organizer: 'Clean Energy Student Council',
    aspectRatio: 'square',
    bgColor: 'from-amber-950 via-slate-950 to-emerald-950',
    accentColor: '#f59e0b',
    iconType: 'Sun',
    fontStyle: 'display',
    fontSize: 'large',
    textAlign: 'left'
  },
  {
    id: 'e-waste',
    name: '6. Responsible E-Waste Disposal',
    category: 'Consumption & Waste',
    badgeText: 'SDG 12: Responsible Consumption',
    headline: 'Responsible Tech Recycling',
    subheadline: 'Toxic heavy metals from discarded electronic gadgets pollute groundwater. Drop old electronics at certified collection bins.',
    actionPoints: [
      'Deposit old smartphones, batteries, and chargers in e-waste bins',
      'Repair and extend the lifespan of electronics before replacing',
      'Never dump discarded gadgets with standard municipal garbage'
    ],
    ctaText: 'Recycle Your Old Tech',
    organizer: 'EcoTech Recyclers',
    aspectRatio: 'square',
    bgColor: 'from-slate-950 via-emerald-950 to-zinc-900',
    accentColor: '#a7f3d0',
    iconType: 'Cpu',
    fontStyle: 'display',
    fontSize: 'large',
    textAlign: 'left'
  }
];

export const THEME_BACKGROUNDS = [
  { id: 'emerald', name: 'Emerald Canopy', class: 'from-emerald-950 via-green-950 to-[#06180f]', accent: '#4ade80' },
  { id: 'ocean', name: 'Deep Abyss', class: 'from-cyan-950 via-blue-950 to-slate-950', accent: '#38bdf8' },
  { id: 'water', name: 'Aquamarine Ripple', class: 'from-blue-950 via-teal-950 to-slate-950', accent: '#22d3ee' },
  { id: 'crisis', name: 'Climate Crisis', class: 'from-rose-950 via-neutral-950 to-emerald-950', accent: '#fb7185' },
  { id: 'sunset', name: 'Solar Horizon', class: 'from-amber-950 via-orange-950 to-slate-950', accent: '#f59e0b' },
  { id: 'midnight', name: 'Cyber Ecology', class: 'from-purple-950 via-slate-950 to-emerald-950', accent: '#c084fc' },
];

export const TOPIC_SUGGESTIONS = [
  { topic: 'Climate Change', category: 'Climate', icon: 'Flame' },
  { topic: 'Plastic Pollution', category: 'Pollution', icon: 'Waves' },
  { topic: 'Water Conservation', category: 'Water', icon: 'Droplets' },
  { topic: 'Green Campus', category: 'Campus', icon: 'TreePine' },
  { topic: 'Renewable Energy', category: 'Energy', icon: 'Sun' },
  { topic: 'Waste Management', category: 'Waste', icon: 'Recycle' },
  { topic: 'Deforestation', category: 'Forests', icon: 'TreePine' },
  { topic: 'Biodiversity Preservation', category: 'Biodiversity', icon: 'Globe' },
];
