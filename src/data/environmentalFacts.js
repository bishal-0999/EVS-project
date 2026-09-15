/**
 * Scientifically verified environmental facts dataset.
 * Sourced from authoritative global bodies: IPCC, NASA, UNEP, WHO, FAO, and World Bank.
 */
export const ENVIRONMENTAL_FACTS = [
  {
    id: 'fact-1',
    category: 'Climate Change',
    icon: 'Flame',
    headline: 'Atmospheric Carbon Dioxide at Record Highs',
    factText: 'Atmospheric CO2 concentrations have exceeded 420 parts per million (ppm), higher than at any point in the past 2 million years, driving global surface temperature increases and accelerated glacier retreat.',
    source: 'NASA Earth Science / IPCC AR6 Assessment',
    relatedSDG: 'SDG 13: Climate Action',
    accentColor: '#fb7185',
    bgColor: 'from-rose-950 via-neutral-950 to-emerald-950',
    actionTip: 'Support low-carbon transit and promote renewable energy transition in your community.'
  },
  {
    id: 'fact-2',
    category: 'Water Conservation',
    icon: 'Droplets',
    headline: 'Less Than 1% of Global Water is Accessible Fresh Water',
    factText: 'While water covers over 70% of the Earth’s surface, 97.5% is saltwater and over two-thirds of the remaining freshwater is trapped in polar ice sheets, leaving less than 1% readily accessible for ecosystems and human civilization.',
    source: 'UN-Water & FAO Global Water Statistics',
    relatedSDG: 'SDG 6: Clean Water & Sanitation',
    accentColor: '#22d3ee',
    bgColor: 'from-blue-950 via-teal-950 to-slate-950',
    actionTip: 'Fix household faucet leaks and install low-flow aerators to save up to 2,000 liters annually.'
  },
  {
    id: 'fact-3',
    category: 'Plastic Pollution',
    icon: 'Waves',
    headline: 'Over 8 Million Metric Tons of Plastic Enter Oceans Annually',
    factText: 'Approximately 11 million metric tons of plastic enter terrestrial and aquatic ecosystems every year. Because conventional plastics do not biodegrade, they fragment into microplastics (<5mm) that contaminate marine food chains worldwide.',
    source: 'UNEP (United Nations Environment Programme)',
    relatedSDG: 'SDG 14: Life Below Water',
    accentColor: '#38bdf8',
    bgColor: 'from-cyan-950 via-blue-950 to-slate-950',
    actionTip: 'Carry reusable bags and stainless steel bottles to eliminate hundreds of single-use disposables.'
  },
  {
    id: 'fact-4',
    category: 'Air Pollution',
    icon: 'Wind',
    headline: '99% of Global Population Breathes Exceedance Air',
    factText: 'According to the World Health Organization, 99% of the world’s population lives in places where air quality levels exceed WHO guideline limits for fine particulate matter (PM2.5) and nitrogen dioxide.',
    source: 'World Health Organization (WHO) Global Air Report',
    relatedSDG: 'SDG 3 & SDG 11: Sustainable Cities',
    accentColor: '#cbd5e1',
    bgColor: 'from-slate-900 via-zinc-950 to-emerald-950',
    actionTip: 'Opt for cycling, electric mobility, and support urban tree planting to reduce localized smog.'
  },
  {
    id: 'fact-5',
    category: 'Forests',
    icon: 'TreePine',
    headline: 'One Mature Tree Produces Daily Oxygen for Up to 4 People',
    factText: 'A single mature leafy tree absorbs up to 22 kg of carbon dioxide annually and releases enough net oxygen to sustain 2 to 4 individuals every single day while stabilizing local soil systems.',
    source: 'FAO Global Forest Resources Assessment',
    relatedSDG: 'SDG 15: Life on Land',
    accentColor: '#4ade80',
    bgColor: 'from-emerald-950 via-green-950 to-[#06180f]',
    actionTip: 'Participate in native afforestation drives and reduce paper waste through digital documentation.'
  },
  {
    id: 'fact-6',
    category: 'Renewable Energy',
    icon: 'Sun',
    headline: 'Solar Energy Costs Have Plunged Over 85% in 10 Years',
    factText: 'The levelized cost of electricity (LCOE) from solar photovoltaic technology has dropped by more than 85% since 2010, making solar power the cheapest source of new electricity generation in history for most nations.',
    source: 'IRENA (International Renewable Energy Agency)',
    relatedSDG: 'SDG 7: Affordable & Clean Energy',
    accentColor: '#f59e0b',
    bgColor: 'from-amber-950 via-slate-950 to-emerald-950',
    actionTip: 'Advocate for campus rooftop solar installations and adopt energy-efficient appliances.'
  },
  {
    id: 'fact-7',
    category: 'Biodiversity',
    icon: 'Globe',
    headline: '75% of Food Crops Rely on Animal Pollinators',
    factText: 'Three out of four crops producing fruits or seeds for human nutrition depend, at least in part, on biological pollinators such as bees, butterflies, and bats whose habitats are increasingly threatened by habitat loss.',
    source: 'IPBES Global Assessment Report on Biodiversity',
    relatedSDG: 'SDG 15: Life on Land',
    accentColor: '#a78bfa',
    bgColor: 'from-purple-950 via-slate-950 to-emerald-950',
    actionTip: 'Plant pollinator-friendly native flowering plants in home and campus gardens without pesticides.'
  },
  {
    id: 'fact-8',
    category: 'Waste Management',
    icon: 'Recycle',
    headline: 'Organic Waste in Landfills Generates Potent Methane Gas',
    factText: 'Municipal solid waste accounts for approximately 5% of global greenhouse gas emissions. When organic food scraps decay anaerobically in unmanaged landfills, they generate methane—a greenhouse gas 28x more potent than CO2.',
    source: 'World Bank (What a Waste 2.0 Report)',
    relatedSDG: 'SDG 12: Responsible Consumption',
    accentColor: '#34d399',
    bgColor: 'from-teal-950 via-slate-950 to-emerald-950',
    actionTip: 'Implement source segregation and decentralized composting to convert food waste into nutrient-rich humus.'
  }
];

export const FACT_CATEGORIES = [
  'All Categories',
  'Climate Change',
  'Water Conservation',
  'Plastic Pollution',
  'Air Pollution',
  'Forests',
  'Renewable Energy',
  'Biodiversity',
  'Waste Management'
];
