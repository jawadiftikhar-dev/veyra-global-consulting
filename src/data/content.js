export const company = {
  name: 'Globalyn',
  legalName: 'Globalyn Global Advisory (Pvt.) Ltd.',
  tagline: 'Clarity for consequential decisions.',
  description:
    'Globalyn is an independent strategy, design and technology consultancy. We help leadership teams turn complexity into momentum.',
  founded: 2014,
  email: 'hello@jawadiftikhar.com',
  careersEmail: 'careers@jawadiftikhar.com',
  phone: '+92 51 280 0182',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com' },
    { label: 'Instagram', href: 'https://www.instagram.com' },
    { label: 'YouTube', href: 'https://www.youtube.com' },
  ],
  stats: [
    { value: 140, suffix: '+', label: 'Specialists' },
    { value: 4, suffix: '', label: 'Cities across Pakistan' },
    { value: 320, suffix: '+', label: 'Engagements delivered' },
    { value: 94, suffix: '%', label: 'Client retention' },
  ],
};

export const offices = [
  {
    id: 'islamabad',
    city: 'Islamabad',
    country: 'Pakistan',
    label: 'Global headquarters',
    address: 'Office 701, Emerald Tower, Jinnah Avenue, Blue Area, Islamabad 44000',
    phone: '+92 51 280 0182',
    email: 'hello@jawadiftikhar.com',
    timezone: 'PKT',
    coordinates: { x: 52, y: 30 },
  },
  {
    id: 'karachi',
    city: 'Karachi',
    country: 'Pakistan',
    label: 'South',
    address: '12th Floor, Ocean Tower, Clifton Block 9, Karachi 75600',
    phone: '+92 21 3456 0190',
    email: 'karachi@jawadiftikhar.com',
    timezone: 'PKT',
    coordinates: { x: 48, y: 68 },
  },
  {
    id: 'lahore',
    city: 'Lahore',
    country: 'Pakistan',
    label: 'East',
    address: '3rd Floor, Arfa Tower, Main Boulevard, Gulberg III, Lahore 54660',
    phone: '+92 42 3578 0148',
    email: 'lahore@jawadiftikhar.com',
    timezone: 'PKT',
    coordinates: { x: 67, y: 42 },
  },
  {
    id: 'peshawar',
    city: 'Peshawar',
    country: 'Pakistan',
    label: 'North',
    address: 'Suite 4, Dean’s Trade Centre, University Road, Peshawar 25000',
    phone: '+92 91 570 0148',
    email: 'peshawar@jawadiftikhar.com',
    timezone: 'PKT',
    coordinates: { x: 43, y: 20 },
  },
];

export const services = [
  {
    slug: 'strategy-transformation',
    number: '01',
    title: 'Strategy & Transformation',
    eyebrow: 'Advisory',
    icon: 'compass',
    short:
      'Turn ambition into a clear, sequenced path through uncertainty.',
    summary:
      'We help boards and executive teams make the big calls with conviction, then build the operating model that makes those decisions real.',
    description:
      'Whether you are entering a new market, rethinking a portfolio or rebuilding how the organisation works, the hardest part is rarely the idea. It is choosing what to do, in what order, and bringing people with you. We pair rigorous analysis with the judgement that comes from doing this inside complex organisations.',
    capabilities: [
      'Growth strategy and portfolio choices',
      'Enterprise and operating model transformation',
      'M&A strategy, diligence and integration',
      'Board and executive advisory',
      'Change architecture and activation',
    ],
    outcomes: [
      'A strategy your leadership team can actually execute',
      'A prioritised value roadmap with owners and measures',
      'A transformation office that creates pace, not overhead',
    ],
    metric: { value: 'Rs 840B', label: 'value unlocked across recent client programmes' },
    relatedProject: 'meridian-capital',
    relatedCaseStudy: 'northbridge-decision-engine',
  },
  {
    slug: 'digital-product-engineering',
    number: '02',
    title: 'Digital Product Engineering',
    eyebrow: 'Build',
    icon: 'code',
    short:
      'Design and ship digital products that earn their place in people’s lives.',
    summary:
      'From first concept to scaled platform, we bring strategy, design and engineering into one accountable team.',
    description:
      'Great digital products are not the result of a handoff. They emerge when business intent, human need and technical reality are in the same room. Our product teams work in short, evidence-led cycles, building the thing that matters and making it robust enough for the enterprise.',
    capabilities: [
      'Product strategy and discovery',
      'Experience design and service design',
      'Web, mobile and platform engineering',
      'Design systems and front-end architecture',
      'Product operations and team coaching',
    ],
    outcomes: [
      'A validated product direction, not a deck',
      'A working release in market within the first quarter',
      'A product team able to keep moving without us',
    ],
    metric: { value: '38', label: 'digital products launched in the last three years' },
    relatedProject: 'noma-retail',
    relatedCaseStudy: 'solstice-market-speed',
  },
  {
    slug: 'data-ai',
    number: '03',
    title: 'Data & AI',
    eyebrow: 'Intelligence',
    icon: 'sparkles',
    short:
      'Build the data foundations and AI systems that make better decisions possible.',
    summary:
      'We separate the durable AI advantage from the noise: trusted data, clear use cases and governance people can believe in.',
    description:
      'AI is only as good as the decisions it improves. We help organisations find the use cases that matter, fix the data and process foundations underneath them, and put in place the human oversight that makes adoption stick. We are pragmatic about build versus buy, and uncompromising about safety.',
    capabilities: [
      'AI strategy, portfolio and governance',
      'Data platform and modern data architecture',
      'Applied machine learning and generative AI',
      'Decision intelligence and analytics',
      'Responsible AI assurance',
    ],
    outcomes: [
      'A prioritised AI portfolio tied to P&L impact',
      'Production-grade models with human oversight',
      'Data foundations that scale beyond the first use case',
    ],
    metric: { value: '7.3x', label: 'average return on data and AI investments in year one' },
    relatedProject: 'gridline-energy',
    relatedCaseStudy: 'lumen-clinical-ai',
  },
  {
    slug: 'customer-experience',
    number: '04',
    title: 'Customer Experience',
    eyebrow: 'Experience',
    icon: 'layers',
    short:
      'Make every interaction feel considered, coherent and unmistakably yours.',
    summary:
      'We connect customer truth to commercial choices, then design the experiences and operating habits that deliver them.',
    description:
      'Customers do not experience your org chart. They experience the sum of your promises, processes and people. We map that reality end to end, find the moments that create or destroy trust, and redesign them with the teams who own them. The result is more than a journey map: it is a different way of running the business.',
    capabilities: [
      'Customer insight and segmentation',
      'End-to-end service design',
      'Brand experience and content strategy',
      'Personalisation and lifecycle design',
      'CX measurement and capability building',
    ],
    outcomes: [
      'A clear view of the moments that drive value',
      'A redesigned experience, tested with real customers',
      'A measurement system linked to commercial outcomes',
    ],
    metric: { value: '+19', label: 'average NPS improvement across experience programmes' },
    relatedProject: 'aster-health',
    relatedCaseStudy: 'kinetic-member-experience',
  },
  {
    slug: 'cybersecurity-resilience',
    number: '05',
    title: 'Cybersecurity & Resilience',
    eyebrow: 'Protect',
    icon: 'shield',
    short:
      'Move faster without losing the trust that makes speed worth having.',
    summary:
      'Security and resilience designed into the business, not bolted on after the incident review.',
    description:
      'The organisations that move fastest are often the ones with the clearest guardrails. We help leaders understand their real risk posture, design proportionate controls, and rehearse the decisions that matter when something goes wrong. We work from boardroom to engineering team.',
    capabilities: [
      'Cyber strategy and board assurance',
      'Cloud security and architecture review',
      'Operational resilience and recovery',
      'Identity, access and zero trust',
      'Incident simulation and crisis readiness',
    ],
    outcomes: [
      'A risk picture the board can act on',
      'Controls that support delivery rather than block it',
      'A tested response plan for the day it matters',
    ],
    metric: { value: '46%', label: 'average reduction in critical control gaps' },
    relatedProject: 'solace-bank',
    relatedCaseStudy: 'northbridge-decision-engine',
  },
  {
    slug: 'operations-excellence',
    number: '06',
    title: 'Operations Excellence',
    eyebrow: 'Operate',
    icon: 'gauge',
    short:
      'Remove the friction between a good plan and a consistently good outcome.',
    summary:
      'We simplify complex operations, make performance visible, and build the habits that sustain improvement.',
    description:
      'Operational excellence is not a cost programme. It is the discipline of making the right work easier to do. We combine process design, data, automation and behavioural change to improve the measures that matter: speed, quality, resilience and cost. Then we transfer the capability so improvement does not depend on us.',
    capabilities: [
      'Operating model and process redesign',
      'Supply chain and network optimisation',
      'Shared services and back-office transformation',
      'Automation and workflow intelligence',
      'Performance management and capability transfer',
    ],
    outcomes: [
      'A simpler operating model with fewer handoffs',
      'Performance measures people use to make decisions',
      'A team equipped to sustain the improvement',
    ],
    metric: { value: '22%', label: 'median efficiency gain in redesigned operations' },
    relatedProject: 'halden-industrial',
    relatedCaseStudy: 'atlas-zero-waste',
  },
];

export const industries = [
  {
    slug: 'financial-services',
    title: 'Financial Services',
    icon: 'landmark',
    description:
      'Banks, insurers and asset managers navigating regulation, technology debt and changing customer expectations.',
    stat: '43 engagements',
    detail:
      'We combine regulatory fluency with product and data expertise, helping financial institutions modernise without losing the trust that underpins their licence to operate.',
  },
  {
    slug: 'healthcare-life-sciences',
    title: 'Healthcare & Life Sciences',
    icon: 'heartPulse',
    description:
      'Providers, payers and life science organisations improving outcomes in a system under pressure.',
    stat: '31 engagements',
    detail:
      'We work across clinical operations, member experience and data governance, with a particular focus on technology that earns clinician trust.',
  },
  {
    slug: 'retail-consumer',
    title: 'Retail & Consumer',
    icon: 'shoppingBag',
    description:
      'Consumer brands and retailers building durable relationships beyond the transaction.',
    stat: '38 engagements',
    detail:
      'Our teams connect customer insight to supply chain reality, so commercial ambition is backed by an experience and operating model that can deliver it.',
  },
  {
    slug: 'manufacturing-mobility',
    title: 'Manufacturing & Mobility',
    icon: 'factory',
    description:
      'Industrial groups and mobility players making complex networks faster, cleaner and more resilient.',
    stat: '27 engagements',
    detail:
      'We bring operational depth and digital engineering together, from shop floor visibility to connected customer platforms.',
  },
  {
    slug: 'technology-media',
    title: 'Technology & Media',
    icon: 'monitor',
    description:
      'Platforms and media businesses balancing growth, product velocity and responsible technology.',
    stat: '35 engagements',
    detail:
      'We help technology leaders translate ambition into product portfolios, operating models and data practices that scale.',
  },
  {
    slug: 'energy-utilities',
    title: 'Energy & Utilities',
    icon: 'zap',
    description:
      'Energy companies and utilities delivering the transition while keeping the lights on.',
    stat: '22 engagements',
    detail:
      'Our work spans transition strategy, grid intelligence, customer operations and the resilience of critical infrastructure.',
  },
  {
    slug: 'public-sector',
    title: 'Public Sector',
    icon: 'building',
    description:
      'Public institutions improving services, outcomes and trust under real resource constraints.',
    stat: '18 engagements',
    detail:
      'We bring commercial rigour and public-purpose empathy, working alongside civil servants rather than around them.',
  },
  {
    slug: 'professional-services',
    title: 'Professional Services',
    icon: 'briefcase',
    description:
      'Advisory, legal and professional firms rethinking how expertise scales.',
    stat: '29 engagements',
    detail:
      'We help partner-led organisations design operating models, products and talent experiences that preserve what makes them distinctive.',
  },
];

export const projects = [
  {
    slug: 'meridian-capital',
    title: 'A new operating model for a private markets platform',
    client: 'Meridian Capital',
    category: 'Strategy',
    industry: 'Financial Services',
    year: '2025',
    location: 'Islamabad',
    duration: '16 weeks',
    services: ['Strategy & Transformation', 'Operations Excellence'],
    summary:
      'Meridian had grown through acquisition into a Rs 14T platform with six ways of doing the same thing. We helped design one operating model without losing the edge of its specialist teams.',
    challenge: [
      'Meridian Capital had more than doubled its assets under management in four years, largely through acquisition. The growth was impressive. The operating reality was less so: duplicated functions, inconsistent client experience and leaders making decisions from six different versions of the truth.',
      'The board did not want a conventional cost programme. It wanted a platform that could integrate its next acquisition in months rather than years, while protecting the autonomy that had made its investment teams successful.',
    ],
    approach: [
      'Mapped value creation across the portfolio and identified where shared scale genuinely helped, versus where specialist autonomy mattered.',
      'Designed a federated operating model with clear decision rights, a common client spine and three shared capabilities.',
      'Built a 12-month transition roadmap with a value case, sequencing and a small transformation office.',
      'Piloted the model with two investment teams before rolling it out across the group.',
    ],
    outcomes: [
      { value: '18%', label: 'reduction in cost to serve' },
      { value: '6→1', label: 'client data sources' },
      { value: '11 wks', label: 'faster acquisition integration' },
    ],
    quote: {
      text: 'Globalyn did something rare: they made the hard choices feel obvious, then stayed close enough to make sure we could execute them.',
      name: 'Elena Marsh',
      role: 'Chief Operating Officer, Meridian Capital',
    },
    accent: 'sage',
    artVariant: 1,
  },
  {
    slug: 'aster-health',
    title: 'Care pathways reimagined around the patient',
    client: 'Aster Health',
    category: 'Experience',
    industry: 'Healthcare & Life Sciences',
    year: '2025',
    location: 'Karachi',
    duration: '22 weeks',
    services: ['Customer Experience', 'Digital Product Engineering'],
    summary:
      'A regional health system asked us to reduce the friction between a patient and their care. We redesigned the journey across digital, clinical and administrative teams.',
    challenge: [
      'Aster Health served 1.2 million patients across a network of hospitals and clinics. Its clinicians were excellent; its experience was fragmented. Patients navigated separate portals for scheduling, records and billing, often repeating information at exactly the moment they needed reassurance.',
      'The organisation had tried to fix the problem with technology alone. Adoption remained low because the underlying process still asked patients to do the work of connecting the system.',
    ],
    approach: [
      'Spent time with patients, clinicians and front-line staff across four care settings.',
      'Mapped the 11 moments that most influenced trust and clinical adherence.',
      'Designed a unified digital front door with a service blueprint behind it, not just screens.',
      'Tested prototypes with 120 patients and iterated with clinical governance from week one.',
    ],
    outcomes: [
      { value: '+31', label: 'patient experience score' },
      { value: '42%', label: 'fewer scheduling calls' },
      { value: '8 min', label: 'average onboarding time saved' },
    ],
    quote: {
      text: 'They understood that a better portal was not the point. A better care experience was. That changed what we built.',
      name: 'Dr. Naomi Fitzgerald',
      role: 'Chief Experience Officer, Aster Health',
    },
    accent: 'clay',
    artVariant: 2,
  },
  {
    slug: 'noma-retail',
    title: 'From fourteen storefronts to one commerce engine',
    client: 'Noma Retail',
    category: 'Digital',
    industry: 'Retail & Consumer',
    year: '2024',
    location: 'Lahore',
    duration: '28 weeks',
    services: ['Digital Product Engineering', 'Data & AI'],
    summary:
      'Noma had fourteen brands, fourteen platforms and one frustrated customer. We built a composable commerce core and a design system that let each brand stay distinct.',
    challenge: [
      'Noma Retail grew by assembling a portfolio of much-loved consumer brands. Behind the storefronts, each brand ran its own commerce stack, loyalty logic and customer database. A customer who bought from three brands looked like three strangers.',
      'The business needed shared scale without sanding away the personality that made each brand worth buying. A big-bang replatform was too risky for a business that traded every day.',
    ],
    approach: [
      'Defined a common commerce capability map and separated what should be shared from what should remain brand-owned.',
      'Built an API-first commerce core with a headless front end and a shared design token system.',
      'Migrated brands in three waves, with no downtime during peak trading.',
      'Established an internal product team and a measurement framework for commercial outcomes.',
    ],
    outcomes: [
      { value: '+27%', label: 'online conversion' },
      { value: '−53%', label: 'release lead time' },
      { value: '14→1', label: 'commerce platforms' },
    ],
    quote: {
      text: 'The result feels like Noma, not like a platform. That was the hardest part and they never lost sight of it.',
      name: 'Priya Raman',
      role: 'Group Digital Director, Noma Retail',
    },
    accent: 'lime',
    artVariant: 3,
  },
  {
    slug: 'gridline-energy',
    title: 'Forecasting the grid with explainable AI',
    client: 'Gridline Energy',
    category: 'Data & AI',
    industry: 'Energy & Utilities',
    year: '2025',
    location: 'Islamabad',
    duration: '20 weeks',
    services: ['Data & AI', 'Strategy & Transformation'],
    summary:
      'As renewables grew, Gridline’s forecasting error became a commercial and operational problem. We built an explainable forecasting system with operators in the loop.',
    challenge: [
      'Gridline operates distribution networks serving 4.6 million homes. The variability of renewable generation made its day-ahead forecasts less reliable, creating costly imbalance and a more fragile network.',
      'The data science team had built promising models, but operators did not trust them. The models could not explain their outputs, and nobody had designed how a human would intervene.',
    ],
    approach: [
      'Brought network operators, traders and data scientists into one decision-design process.',
      'Modernised the data pipeline and created a feature store with clear lineage.',
      'Built an ensemble forecasting model with explainability at the individual prediction level.',
      'Designed a human-in-the-loop workflow and a governance model for model change.',
    ],
    outcomes: [
      { value: '−34%', label: 'forecast error' },
      { value: 'Rs 1.68B', label: 'annual imbalance saving' },
      { value: '92%', label: 'operator trust score' },
    ],
    quote: {
      text: 'The model is impressive. What made it useful was the way Globalyn designed the relationship between the model and the people running the network.',
      name: 'Marcus Bell',
      role: 'Director of Network Operations, Gridline Energy',
    },
    accent: 'sky',
    artVariant: 4,
  },
  {
    slug: 'solace-bank',
    title: 'Trust by design: rebuilding digital banking security',
    client: 'Solace Bank',
    category: 'Digital',
    industry: 'Financial Services',
    year: '2024',
    location: 'Karachi',
    duration: '18 weeks',
    services: ['Cybersecurity & Resilience', 'Digital Product Engineering'],
    summary:
      'Solace wanted to become a digital-first bank without becoming a softer target. We redesigned identity and resilience into the product experience.',
    challenge: [
      'Solace Bank had a strong security culture and a slow digital product. Customers wanted modern banking; risk teams wanted fewer new attack surfaces. Both were right.',
      'The bank was preparing a major mobile release and needed a way to move quickly without creating an audit problem or a customer experience built around fear.',
    ],
    approach: [
      'Ran a threat-informed design sprint with product, fraud, risk and engineering.',
      'Introduced passwordless authentication with adaptive step-up and clear recovery journeys.',
      'Built a resilience game day around a realistic third-party outage scenario.',
      'Created a reusable secure-by-default component library and decision log.',
    ],
    outcomes: [
      { value: '−68%', label: 'credential-related fraud' },
      { value: '4.9/5', label: 'customer security sentiment' },
      { value: '0', label: 'critical findings at launch' },
    ],
    quote: {
      text: 'They helped us see security as part of the product, not a gate at the end of it.',
      name: 'Aisha Coleman',
      role: 'Chief Information Security Officer, Solace Bank',
    },
    accent: 'plum',
    artVariant: 5,
  },
  {
    slug: 'alto-mobility',
    title: 'A mobility platform for cities that never stand still',
    client: 'Alto Mobility',
    category: 'Digital',
    industry: 'Manufacturing & Mobility',
    year: '2024',
    location: 'Peshawar',
    duration: '24 weeks',
    services: ['Digital Product Engineering', 'Customer Experience'],
    summary:
      'Alto’s multimodal platform had strong usage and fragile economics. We redesigned the product and the operating model behind it.',
    challenge: [
      'Alto Mobility connected riders with scooters, bikes and taxis across eight cities. Customers loved the convenience; the unit economics did not love them back. Vehicle availability, pricing and support were managed in separate tools.',
      'The team needed to improve reliability and margins without losing the simplicity that made the product appealing.',
    ],
    approach: [
      'Analysed rider and fleet data to find the real drivers of repeat use and cost to serve.',
      'Redesigned the rider journey and the fleet operator toolkit as one connected system.',
      'Introduced dynamic pricing guardrails and a support triage model.',
      'Built a city-level performance cockpit for general managers.',
    ],
    outcomes: [
      { value: '+22%', label: 'contribution margin' },
      { value: '+16', label: 'rider NPS' },
      { value: '8', label: 'cities on one platform' },
    ],
    quote: {
      text: 'We had plenty of dashboards. Globalyn gave us a decision system.',
      name: 'Samir Al-Farsi',
      role: 'Chief Executive Officer, Alto Mobility',
    },
    accent: 'sand',
    artVariant: 6,
  },
  {
    slug: 'crescent-foundation',
    title: 'A clearer case for giving',
    client: 'Crescent Foundation',
    category: 'Experience',
    industry: 'Public Sector',
    year: '2025',
    location: 'Islamabad',
    duration: '14 weeks',
    services: ['Customer Experience', 'Strategy & Transformation'],
    summary:
      'A philanthropic foundation wanted more people to give, and to give well. We redesigned its digital presence and grant-making journey around evidence and dignity.',
    challenge: [
      'Crescent Foundation distributed more than Rs 21B a year, but its digital experience served the institution better than the people it was meant to help. Applicants described the process as opaque. Small donors could not see the difference their money made.',
      'The foundation wanted to grow giving without turning impact into a marketing performance.',
    ],
    approach: [
      'Interviewed grant applicants, donors, trustees and community partners.',
      'Created a plain-language impact framework with a focus on evidence quality.',
      'Redesigned the grant application journey and built an eligibility checker.',
      'Introduced a donor experience that follows the work, not just the ask.',
    ],
    outcomes: [
      { value: '−46%', label: 'application time' },
      { value: '+34%', label: 'repeat donation rate' },
      { value: '3.1k', label: 'new applicants reached' },
    ],
    quote: {
      text: 'They treated our applicants as the experts on their own experience. The result is more human and, frankly, more effective.',
      name: 'Helen Adeyemi',
      role: 'Director of Programmes, Crescent Foundation',
    },
    accent: 'sage',
    artVariant: 7,
  },
  {
    slug: 'halden-industrial',
    title: 'A resilient supply chain, finally in view',
    client: 'Halden Industrial',
    category: 'Operations',
    industry: 'Manufacturing & Mobility',
    year: '2024',
    location: 'Lahore',
    duration: '26 weeks',
    services: ['Operations Excellence', 'Data & AI'],
    summary:
      'Halden’s supply chain was efficient until it wasn’t. We built visibility and decision rules that helped the business respond to disruption without a war room every time.',
    challenge: [
      'Halden Industrial manufactures precision components across 11 plants. Its supply chain had been optimised for cost and performed well in stable conditions. The last three years had not been stable.',
      'Planners were firefighting from spreadsheets. The business had data, but not trust in it, and no agreed way to decide between competing priorities when a supplier failed.',
    ],
    approach: [
      'Created an end-to-end control tower with a single set of supply signals.',
      'Redesigned planning routines and decision rights across seven operating sites.',
      'Introduced scenario simulation for the 12 highest-impact disruption types.',
      'Built a planner academy so the capability stayed in-house.',
    ],
    outcomes: [
      { value: '+14%', label: 'on-time delivery' },
      { value: '−21%', label: 'expedite costs' },
      { value: '2.5x', label: 'faster scenario decisions' },
    ],
    quote: {
      text: 'For the first time, the conversation in the morning is about the choice, not whose spreadsheet is right.',
      name: 'Lena Chow',
      role: 'Group Supply Chain Officer, Halden Industrial',
    },
    accent: 'lime',
    artVariant: 8,
  },
  {
    slug: 'northstar-media',
    title: 'A subscription business built for the next decade',
    client: 'Northstar Media',
    category: 'Strategy',
    industry: 'Technology & Media',
    year: '2025',
    location: 'Karachi',
    duration: '20 weeks',
    services: ['Strategy & Transformation', 'Data & AI'],
    summary:
      'Northstar had loyal readers and a leaky subscription model. We found the value moments, redesigned the offer architecture and rebuilt the retention operating rhythm.',
    challenge: [
      'Northstar Media had built a respected independent newsroom and a subscriber base of 600,000. Growth was slowing, acquisition costs were rising, and a quarter of new subscribers left within 90 days.',
      'Leadership was debating discounts and paywall tweaks. The data suggested the real problem was a mismatch between what new readers valued and what the product asked them to pay for.',
    ],
    approach: [
      'Combined behavioural cohort analysis with reader interviews.',
      'Identified three distinct value moments and redesigned the onboarding around them.',
      'Built a retention cockpit and a weekly experiment rhythm across product, editorial and marketing.',
      'Created a pricing architecture with clear guardrails rather than constant discounting.',
    ],
    outcomes: [
      { value: '+41%', label: '90-day retention' },
      { value: '−18%', label: 'acquisition cost' },
      { value: '2.2x', label: 'experiment velocity' },
    ],
    quote: {
      text: 'They helped us stop arguing about tactics and start seeing the reader’s actual journey. The commercial results followed.',
      name: 'Jonah Weiss',
      role: 'President, Northstar Media',
    },
    accent: 'clay',
    artVariant: 9,
  },
  {
    slug: 'lumen-labs',
    title: 'Turning clinical data into a decision advantage',
    client: 'Lumen Labs',
    category: 'Data & AI',
    industry: 'Healthcare & Life Sciences',
    year: '2025',
    location: 'Islamabad',
    duration: '30 weeks',
    services: ['Data & AI', 'Cybersecurity & Resilience'],
    summary:
      'Lumen had rich clinical data and no safe way to use it at scale. We designed a governed data platform and the first three decision products on top of it.',
    challenge: [
      'Lumen Labs works with hospital groups to improve clinical decision-making. Its data was sensitive, fragmented and locked in vendor systems. Every new analysis required months of legal and engineering work.',
      'The organisation needed to move faster without compromising patient privacy or regulatory trust.',
    ],
    approach: [
      'Designed a privacy-first data architecture with clear purpose limitation.',
      'Codified governance into usable workflows rather than a policy document.',
      'Built three decision products with clinicians: deterioration risk, discharge readiness and capacity planning.',
      'Established an evaluation group including clinicians, patients and security leads.',
    ],
    outcomes: [
      { value: '−29%', label: 'time to new insight' },
      { value: '3', label: 'clinical products live' },
      { value: '100%', label: 'audit traceability' },
    ],
    quote: {
      text: 'The governance is not a brake. It is what lets us keep going.',
      name: 'Dr. Elias Hart',
      role: 'Chief Medical Information Officer, Lumen Labs',
    },
    accent: 'sky',
    artVariant: 10,
  },
];

export const caseStudies = [
  {
    slug: 'northbridge-decision-engine',
    title: 'A decision engine for a bank that never sleeps',
    client: 'Northbridge Bank',
    industry: 'Financial Services',
    service: 'Strategy & Transformation',
    year: '2025',
    summary:
      'How a 200-year-old bank replaced a 14-day credit decision cycle with a human-governed engine that decides in hours.',
    lead: 'A credit decision is not just a number. It is a promise about risk, fairness and speed. Northbridge wanted all three to be better.',
    challenge: [
      'Northbridge Bank served 3.8 million retail and small business customers. Its relationship model was strong, but its credit decisioning was slow and inconsistent. A small business application could take 14 days and pass through nine handoffs.',
      'The bank had invested in data and models, yet decision quality varied by team. Regulators wanted explainability. Customers wanted speed. Credit officers wanted to be trusted.',
    ],
    solution: [
      'We reframed the problem as a decision system, not a model project. That meant agreeing what a good decision looked like across risk, fairness, speed and customer outcome.',
      'A cross-functional team redesigned the policy, the data, the human review points and the technology in one design. We built a decision engine with an explicit audit trail, a fair-outcome test suite and a clear escalation path for credit officers.',
      'The first release focused on small business lending, with a deliberate human review band that shrank as confidence and evidence grew.',
    ],
    results: [
      { value: '14 days → 6 hrs', label: 'median decision time' },
      { value: '+23%', label: 'approval consistency' },
      { value: '−41%', label: 'manual review volume' },
      { value: '0', label: 'fairness breaches at launch' },
    ],
    quote: {
      text: 'We did not automate judgement away. We made it visible, consistent and much faster.',
      name: 'Rebecca Lin',
      role: 'Chief Credit Officer, Northbridge Bank',
    },
    relatedProject: 'meridian-capital',
    accent: 'sage',
    artVariant: 4,
  },
  {
    slug: 'atlas-zero-waste',
    title: 'The zero-waste supply chain hiding in plain sight',
    client: 'Atlas Materials',
    industry: 'Manufacturing & Mobility',
    service: 'Operations Excellence',
    year: '2024',
    summary:
      'A manufacturer set a zero-waste ambition. We found the biggest opportunity was not in the factory, but in the decisions between factories.',
    lead: 'Sustainability programmes often start with a target and end with a dashboard. Atlas wanted a different outcome: a supply chain that wasted less because it decided better.',
    challenge: [
      'Atlas Materials operated 17 plants across Pakistan. It had reduced factory waste significantly, but total material loss remained stubbornly high. The reasons lived upstream: forecasting, specification, scheduling and returns.',
      'Each site was measured on its own waste. No one was accountable for the waste created between sites. The data existed, but not the shared view or the incentive to act.',
    ],
    solution: [
      'We mapped material flows end to end and quantified loss at each decision point, not just each site.',
      'A joint team redesigned planning cadences, specification tolerances and the commercial rules for surplus material.',
      'We built a lightweight digital twin to test scheduling changes before disrupting production.',
      'A new set of cross-site performance measures made the trade-offs visible to plant and commercial leaders together.',
    ],
    results: [
      { value: '−31%', label: 'total material loss' },
      { value: 'Rs 3.1B', label: 'annualised value' },
      { value: '−17%', label: 'energy per unit' },
      { value: '6', label: 'sites in the first wave' },
    ],
    quote: {
      text: 'The surprise was how much waste was a consequence of our own rules. Globalyn made that impossible to unsee.',
      name: 'Tomas Eriksen',
      role: 'Group Operations Director, Atlas Materials',
    },
    relatedProject: 'halden-industrial',
    accent: 'lime',
    artVariant: 7,
  },
  {
    slug: 'kinetic-member-experience',
    title: 'One member experience, nine systems',
    client: 'Kinetic Health',
    industry: 'Healthcare & Life Sciences',
    service: 'Customer Experience',
    year: '2025',
    summary:
      'A health plan consolidated nine disconnected service systems into a single member relationship without a big-bang replacement.',
    lead: 'Members do not care which system owns their problem. They care that someone does.',
    challenge: [
      'Kinetic Health served 2.4 million members across medical, pharmacy and behavioural health. Its service teams used nine systems, and members had to navigate the gaps between them.',
      'A previous technology programme had tried to replace the stack. It was expensive, slow and created more distance between the service teams and the technology.',
    ],
    solution: [
      'We designed around the member relationship, then mapped the minimum viable data and actions needed to serve it.',
      'A service layer connected the existing systems, with a single member view and a smart routing model for service agents.',
      'We co-designed new service playbooks with frontline teams and measured them against real member outcomes, not system metrics.',
      'The programme was delivered in four releases, each live with real members before the next began.',
    ],
    results: [
      { value: '+28', label: 'member NPS' },
      { value: '−37%', label: 'average handling time' },
      { value: '9→1', label: 'service front door' },
      { value: '4', label: 'releases, zero downtime' },
    ],
    quote: {
      text: 'We finally designed for the member, not for the org chart. Globalyn kept us honest about the difference.',
      name: 'Marisa Grant',
      role: 'Chief Member Officer, Kinetic Health',
    },
    relatedProject: 'aster-health',
    accent: 'clay',
    artVariant: 2,
  },
  {
    slug: 'lumen-clinical-ai',
    title: 'AI that clinicians actually trust',
    client: 'Lumen Labs',
    industry: 'Healthcare & Life Sciences',
    service: 'Data & AI',
    year: '2025',
    summary:
      'A clinical AI programme had strong accuracy and weak adoption. We redesigned the human system around it and changed the outcome.',
    lead: 'A model that is right 92% of the time is still a burden if the clinician cannot see why it is right, or what to do differently.',
    challenge: [
      'Lumen’s deterioration model performed well in retrospective testing. On the ward, nurses ignored most alerts. The alerts were technically accurate and operationally unhelpful: too many, too late, with no clear action.',
      'The team had the instinct to improve the model. The evidence pointed to a different problem: the model was not embedded in a decision that anyone owned.',
    ],
    solution: [
      'We observed 43 clinical shifts and mapped when a warning could actually change a decision.',
      'Redesigned the alert to include the contributing factors, a suggested action and a clear owner.',
      'Created a clinical review group with authority over model thresholds and an escalation route for false positives.',
      'Built a continuous evaluation loop that combined model performance with clinician judgement and patient outcomes.',
    ],
    results: [
      { value: '3.2x', label: 'actionable alert response' },
      { value: '−18%', label: 'unplanned escalations' },
      { value: '86%', label: 'clinician trust score' },
      { value: '43', label: 'clinical shifts observed' },
    ],
    quote: {
      text: 'They did not just ask us to trust the model. They redesigned the moment so we could.',
      name: 'Sister Maya Patel',
      role: 'Ward Manager, Lumen Labs partner hospital',
    },
    relatedProject: 'lumen-labs',
    accent: 'sky',
    artVariant: 5,
  },
  {
    slug: 'solstice-market-speed',
    title: 'From insight to market in half the time',
    client: 'Solstice Group',
    industry: 'Retail & Consumer',
    service: 'Digital Product Engineering',
    year: '2024',
    summary:
      'A consumer group cut its concept-to-launch cycle from 26 weeks to 11 by changing how product, data and supply chain teams decided together.',
    lead: 'Speed is rarely a matter of working harder. It is a matter of removing the decisions that wait.',
    challenge: [
      'Solstice Group owned four consumer brands and launched hundreds of products a year. Its teams were talented and its process was exhausting. A single launch passed through 14 approval forums.',
      'The business had tried agile at the team level, but the real delay lived in the handoffs and the decision rights between functions.',
    ],
    solution: [
      'We mapped a real product from idea to shelf, tagging every wait state and the decision that caused it.',
      'A joint leadership group redesigned the stage gates into three clear investment decisions with delegated authority below them.',
      'Product, commercial and supply data were brought into one planning view.',
      'We piloted with two launches, measured the result, then codified the new operating rhythm.',
    ],
    results: [
      { value: '26 → 11 wks', label: 'concept to launch' },
      { value: '+9%', label: 'first-time launch margin' },
      { value: '14 → 3', label: 'approval forums' },
      { value: '2', label: 'pilot launches' },
    ],
    quote: {
      text: 'We did not need to go faster at every step. We needed to stop waiting in the same places.',
      name: 'Claire Donovan',
      role: 'Chief Commercial Officer, Solstice Group',
    },
    relatedProject: 'noma-retail',
    accent: 'plum',
    artVariant: 3,
  },
];

export const team = [
  {
    slug: 'amara-voss',
    name: 'Amara Voss',
    role: 'Founder & Chief Executive',
    location: 'Islamabad',
    initials: 'AV',
    accent: 'lime',
    bio: 'Amara founded Globalyn in 2014 after leadership roles in financial services and public sector transformation. She works with boards on the decisions that shape an institution’s next decade.',
    focus: 'Board advisory · Enterprise transformation',
  },
  {
    slug: 'julian-park',
    name: 'Julian Park',
    role: 'Managing Partner, Karachi',
    location: 'Karachi',
    initials: 'JP',
    accent: 'sky',
    bio: 'Julian leads Globalyn’s Karachi office and its work with technology and financial services clients. He is a former product executive who believes the best strategy is one that survives contact with delivery.',
    focus: 'Growth strategy · Technology',
  },
  {
    slug: 'leila-haddad',
    name: 'Leila Haddad',
    role: 'Chief Strategy Officer',
    location: 'Islamabad',
    initials: 'LH',
    accent: 'clay',
    bio: 'Leila shapes Globalyn’s strategy and its point of view on transformation. She has worked across healthcare, consumer and public systems, and is known for making complex choices legible to large groups.',
    focus: 'Strategy · Organisational change',
  },
  {
    slug: 'theo-mensah',
    name: 'Theo Mensah',
    role: 'Partner, Data & AI',
    location: 'Islamabad',
    initials: 'TM',
    accent: 'plum',
    bio: 'Theo leads our data and AI practice. He builds systems where models, people and accountability fit together, with a particular interest in high-stakes decisions in health and finance.',
    focus: 'Applied AI · Data platforms',
  },
  {
    slug: 'sofia-reyes',
    name: 'Sofia Reyes',
    role: 'Partner, Experience Design',
    location: 'Karachi',
    initials: 'SR',
    accent: 'sand',
    bio: 'Sofia leads experience design across Globalyn. She has spent two decades helping service organisations see their own operations through the eyes of the people they serve.',
    focus: 'Service design · Customer strategy',
  },
  {
    slug: 'ravi-menon',
    name: 'Ravi Menon',
    role: 'Partner, Technology',
    location: 'Lahore',
    initials: 'RM',
    accent: 'sage',
    bio: 'Ravi leads technology delivery from Lahore. He specialises in modernising complex platforms without the big-bang rewrite, and in building product teams that can own what they ship.',
    focus: 'Platform engineering · Product operating models',
  },
  {
    slug: 'ingrid-nilsen',
    name: 'Ingrid Nilsen',
    role: 'Partner, Operations',
    location: 'Islamabad',
    initials: 'IN',
    accent: 'sky',
    bio: 'Ingrid works on operational transformation in complex, asset-heavy businesses. Her background in manufacturing and supply chain keeps strategy grounded in the reality of the shop floor.',
    focus: 'Operations · Supply chain',
  },
  {
    slug: 'daniel-okafor',
    name: 'Daniel Okafor',
    role: 'Director, Cyber Resilience',
    location: 'Peshawar',
    initials: 'DO',
    accent: 'lime',
    bio: 'Daniel advises executives on cyber risk and operational resilience across northern Pakistan. He has led response to significant incidents and believes preparation is a business discipline, not a document.',
    focus: 'Cyber strategy · Resilience',
  },
];

export const testimonials = [
  {
    quote:
      'Globalyn did something rare: they made the hard choices feel obvious, then stayed close enough to make sure we could execute them.',
    name: 'Elena Marsh',
    role: 'Chief Operating Officer',
    company: 'Meridian Capital',
    industry: 'Financial Services',
    project: 'meridian-capital',
  },
  {
    quote:
      'They understood that a better portal was not the point. A better care experience was. That changed what we built.',
    name: 'Dr. Naomi Fitzgerald',
    role: 'Chief Experience Officer',
    company: 'Aster Health',
    industry: 'Healthcare & Life Sciences',
    project: 'aster-health',
  },
  {
    quote:
      'The result feels like Noma, not like a platform. That was the hardest part and they never lost sight of it.',
    name: 'Priya Raman',
    role: 'Group Digital Director',
    company: 'Noma Retail',
    industry: 'Retail & Consumer',
    project: 'noma-retail',
  },
  {
    quote:
      'The model is impressive. What made it useful was the way Globalyn designed the relationship between the model and the people running the network.',
    name: 'Marcus Bell',
    role: 'Director of Network Operations',
    company: 'Gridline Energy',
    industry: 'Energy & Utilities',
    project: 'gridline-energy',
  },
  {
    quote:
      'We had plenty of dashboards. Globalyn gave us a decision system.',
    name: 'Samir Al-Farsi',
    role: 'Chief Executive Officer',
    company: 'Alto Mobility',
    industry: 'Manufacturing & Mobility',
    project: 'alto-mobility',
  },
  {
    quote:
      'They treated our applicants as the experts on their own experience. The result is more human and, frankly, more effective.',
    name: 'Helen Adeyemi',
    role: 'Director of Programmes',
    company: 'Crescent Foundation',
    industry: 'Public Sector',
    project: 'crescent-foundation',
  },
  {
    quote:
      'For the first time, the conversation in the morning is about the choice, not whose spreadsheet is right.',
    name: 'Lena Chow',
    role: 'Group Supply Chain Officer',
    company: 'Halden Industrial',
    industry: 'Manufacturing & Mobility',
    project: 'halden-industrial',
  },
  {
    quote:
      'We did not automate judgement away. We made it visible, consistent and much faster.',
    name: 'Rebecca Lin',
    role: 'Chief Credit Officer',
    company: 'Northbridge Bank',
    industry: 'Financial Services',
    project: 'meridian-capital',
  },
];

export const posts = [
  {
    slug: 'decision-quality-at-scale',
    title: 'The quiet advantage: decision quality at scale',
    category: 'Strategy',
    excerpt:
      'Most transformation programmes optimise the work. The durable advantage comes from improving the decisions around it.',
    author: 'Amara Voss',
    role: 'Founder & Chief Executive',
    date: '2026-11-18',
    readTime: '7 min read',
    featured: true,
    accent: 'sage',
    artVariant: 2,
    content: [
      {
        type: 'p',
        text: 'Every organisation has a strategy. Far fewer have a reliable way of making the decisions that strategy requires. That gap is where most of the value quietly leaks away.',
      },
      {
        type: 'p',
        text: 'When we study a transformation that succeeded, we usually find a moment when a group of people became clear about who decides, with what evidence, and by when. It sounds unglamorous. It is also the difference between a plan that moves and a plan that circulates.',
      },
      { type: 'h2', text: 'Speed is a property of decisions, not effort' },
      {
        type: 'p',
        text: 'Teams rarely fail to do the work. They wait for permission, for alignment, for a meeting that keeps moving. In one consumer business we mapped a product launch and found 14 approval forums. The actual work took days; the decisions took months.',
      },
      {
        type: 'quote',
        text: 'The bottleneck is almost never how fast people type. It is how long a decision waits for the right room.',
      },
      {
        type: 'p',
        text: 'Improving decision quality is not about pushing decisions down for its own sake. It is about matching the decision to the information, the accountability and the consequence. Small, reversible choices can move fast. Irreversible ones deserve more friction.',
      },
      { type: 'h2', text: 'Three questions that make a decision system visible' },
      {
        type: 'list',
        items: [
          'Who is accountable when this decision is wrong, and do they know it?',
          'What evidence would change our mind, and how would we see it?',
          'What is the cost of waiting, and who owns the clock?',
        ],
      },
      {
        type: 'p',
        text: 'The answers are often surprising. In complex organisations, accountability is frequently shared so widely that it becomes nobody’s. Evidence is collected to support the preferred answer rather than to test it. And nobody owns the clock.',
      },
      { type: 'h2', text: 'Make the system, not the meeting, the unit of change' },
      {
        type: 'p',
        text: 'A single better meeting will not survive the calendar. The work is to change the system that produces the meetings: the measures, the forums, the delegation, the data, the habits of the leader in the room.',
      },
      {
        type: 'p',
        text: 'That is slower at the start and much faster later. It is also how you build an organisation that can keep making good choices after the consultants leave. Which, in the end, is the only outcome that matters.',
      },
    ],
  },
  {
    slug: 'ai-wont-fix-a-broken-operating-model',
    title: 'AI won’t fix a broken operating model',
    category: 'AI',
    excerpt:
      'The most expensive AI programme is the one that automates a process nobody should be running.',
    author: 'Theo Mensah',
    role: 'Partner, Data & AI',
    date: '2026-10-29',
    readTime: '6 min read',
    featured: false,
    accent: 'plum',
    artVariant: 5,
    content: [
      {
        type: 'p',
        text: 'There is a seductive idea in every AI strategy deck: the model will cut through the mess. It will not. Models learn the world you give them, including the contradictions.',
      },
      { type: 'h2', text: 'Automation amplifies the design' },
      {
        type: 'p',
        text: 'If a process has three owners and no agreed definition of success, adding a model creates a faster version of the argument. We have seen this repeatedly in support, underwriting and planning.',
      },
      {
        type: 'quote',
        text: 'Before asking what AI can do, ask what decision you are trying to improve and who is accountable for it.',
      },
      { type: 'h2', text: 'Start with the decision, not the data' },
      {
        type: 'p',
        text: 'Data work without a decision context becomes a warehouse of possibilities. A decision context tells you which data matters, what quality is sufficient and how the output will be used.',
      },
      {
        type: 'p',
        text: 'The practical sequence is unglamorous: pick a consequential decision, map how it is made today, identify the evidence that would improve it, then choose the simplest intervention. Sometimes that is a model. Sometimes it is a policy change or a better screen.',
      },
      { type: 'h2', text: 'Governance is a product feature' },
      {
        type: 'p',
        text: 'The teams that move fastest with AI are not the ones with the fewest controls. They are the ones that have made controls usable: clear ownership, fast review, transparent evaluation and a way to stop something that is not working.',
      },
    ],
  },
  {
    slug: 'designing-trust-into-digital-services',
    title: 'Designing trust into digital services',
    category: 'Design',
    excerpt:
      'Trust is not a visual style. It is the accumulated evidence that a service will do what it says, especially when something goes wrong.',
    author: 'Sofia Reyes',
    role: 'Partner, Experience Design',
    date: '2026-10-08',
    readTime: '5 min read',
    featured: false,
    accent: 'clay',
    artVariant: 1,
    content: [
      {
        type: 'p',
        text: 'Trust is often treated as a brand attribute, a tone of voice, a reassuring illustration. In services, it is more concrete. It is the gap between what the user expects and what happens next.',
      },
      { type: 'h2', text: 'The moments that matter are rarely the happy path' },
      {
        type: 'p',
        text: 'Users judge a service most sharply when they are uncertain: a payment fails, a record is missing, a decision is delayed. Those are design moments, not edge cases. They deserve the same care as the headline journey.',
      },
      {
        type: 'quote',
        text: 'A service earns trust by making the next step legible when the plan breaks.',
      },
      {
        type: 'p',
        text: 'In healthcare, we found that clear language about what would happen next did more for trust than a beautiful dashboard. In banking, a visible reason for a decision did more than a faster screen.',
      },
      { type: 'h2', text: 'Design the evidence, not the promise' },
      {
        type: 'list',
        items: [
          'Show the user what you know and what you do not.',
          'Make the consequence of an action concrete before it happens.',
          'Give people a route back, and make it findable.',
          'Measure trust with behaviour, not just satisfaction.',
        ],
      },
    ],
  },
  {
    slug: 'new-economics-of-retention',
    title: 'The new economics of customer retention',
    category: 'Strategy',
    excerpt:
      'Retention is not a discount strategy. It is the accumulated value of keeping a promise.',
    author: 'Leila Haddad',
    role: 'Chief Strategy Officer',
    date: '2026-09-17',
    readTime: '8 min read',
    featured: false,
    accent: 'lime',
    artVariant: 3,
    content: [
      {
        type: 'p',
        text: 'For a decade, retention was treated as a lifecycle marketing problem: the right email at the right moment. The returns are getting thinner. Customers have learned to recognise the machinery.',
      },
      { type: 'h2', text: 'The first 90 days are a promise test' },
      {
        type: 'p',
        text: 'In subscription businesses, we consistently find that early retention is shaped less by price than by whether the customer experiences the value they were promised. If the product’s value moment arrives late, the discount just delays disappointment.',
      },
      {
        type: 'quote',
        text: 'Retention improves when the product keeps its promise faster, not when marketing asks more persuasively.',
      },
      { type: 'h2', text: 'Segment by value moment, not just demographics' },
      {
        type: 'p',
        text: 'Demographic segments are easy to buy and hard to act on. Value-moment segments tell you what someone was trying to do when they stayed or left. That is a design brief.',
      },
      {
        type: 'p',
        text: 'The commercial model matters too. If an offer rewards the wrong behaviour, the customer is not the only one who loses. Align pricing, service and product around the outcome you claim to deliver.',
      },
    ],
  },
  {
    slug: 'transformation-needs-a-translator',
    title: 'Why transformation needs a translator',
    category: 'Culture',
    excerpt:
      'The most underrated role in a major change is the person who can move between the boardroom, the delivery team and the customer.',
    author: 'Julian Park',
    role: 'Managing Partner, Karachi',
    date: '2026-08-26',
    readTime: '6 min read',
    featured: false,
    accent: 'sky',
    artVariant: 6,
    content: [
      {
        type: 'p',
        text: 'Large change fails in the gaps between languages. The board speaks in value and risk. Engineering speaks in constraints. Customers speak in moments of frustration. Someone has to hold all three without flattening any of them.',
      },
      { type: 'h2', text: 'Translation is not summary' },
      {
        type: 'p',
        text: 'A good translator does not turn a complex reality into a simpler lie. They find the smallest true statement that allows the next decision to be made. “We can reduce decision time by 40% if we accept a temporary increase in manual review” is translation. “We are transforming the customer journey” is not.',
      },
      {
        type: 'quote',
        text: 'The translator’s job is to make the trade-off visible early enough that someone can own it.',
      },
      { type: 'h2', text: 'Build the role into the system' },
      {
        type: 'p',
        text: 'Relying on one heroic individual is not a strategy. The capability should sit in the operating rhythm: a shared metric set, a decision log, people who are rewarded for moving between contexts. Otherwise the translator leaves and the organisation loses its memory.',
      },
    ],
  },
  {
    slug: 'boardroom-agenda-2027',
    title: 'The boardroom agenda for 2027',
    category: 'Strategy',
    excerpt:
      'Five questions we expect boards to be judged on in the year ahead, and how to get ahead of them.',
    author: 'Amara Voss',
    role: 'Founder & Chief Executive',
    date: '2026-12-02',
    readTime: '9 min read',
    featured: false,
    accent: 'sand',
    artVariant: 4,
    content: [
      {
        type: 'p',
        text: 'The board agenda is always crowded. The useful question is not what deserves attention, but what deserves a decision. Here are the five questions we see becoming harder to defer.',
      },
      { type: 'h2', text: '1. What is our real AI exposure?' },
      {
        type: 'p',
        text: 'Not how many pilots are running. How exposed is the business to a model or vendor failure, how reversible are the commitments, and who can stop something?',
      },
      { type: 'h2', text: '2. Which capabilities are we actually willing to own?' },
      {
        type: 'p',
        text: 'The make-versus-buy debate is often really a question about what you will be good at in five years. Choose fewer things.',
      },
      { type: 'h2', text: '3. Where is our operating model older than our strategy?' },
      {
        type: 'p',
        text: 'Growth strategies often outrun the decision rights, measures and incentives that would make them real. This is a board-level design question, not an HR detail.',
      },
      { type: 'h2', text: '4. What would make us stop?' },
      {
        type: 'p',
        text: 'Every major investment needs a pre-mortem and a real exit condition. Optimism is a resource; it should not be the only governance mechanism.',
      },
      { type: 'h2', text: '5. Who is accountable when the answer is uncomfortable?' },
      {
        type: 'p',
        text: 'Culture is not what is written in the values. It is what happens when the answer is costly. Boards see that most clearly in who gets promoted and what gets tolerated.',
      },
    ],
  },
];

export const jobs = [
  {
    slug: 'senior-strategy-consultant',
    title: 'Senior Strategy Consultant',
    team: 'Strategy & Transformation',
    location: 'Islamabad',
    type: 'Full-time',
    salary: 'Rs 6,500,000–8,500,000 + bonus',
    posted: '2026-11-24',
    summary:
      'Lead workstreams on enterprise transformation and growth strategy for executive teams across financial services and consumer.',
    responsibilities: [
      'Structure ambiguous problems into clear, testable work plans.',
      'Facilitate executive working sessions and build trusted client relationships.',
      'Lead analysis, synthesis and the development of practical recommendations.',
      'Coach consultants and contribute to Globalyn’s thought leadership.',
    ],
    requirements: [
      '5+ years in strategy consulting, corporate strategy or a comparable role.',
      'A track record of delivering complex programmes with senior stakeholders.',
      'Exceptional written and verbal communication.',
      'Fluency in financial analysis and operating model design.',
    ],
    benefits: [
      'Profit share and a transparent bonus framework',
      '26 days of annual leave plus public holidays',
      'A Rs 500,000 learning budget every year',
      'Flexible hybrid working and a genuine right to disconnect',
    ],
  },
  {
    slug: 'product-design-lead',
    title: 'Product Design Lead',
    team: 'Experience Design',
    location: 'Karachi',
    type: 'Full-time',
    salary: 'Rs 10,000,000–14,000,000 + equity',
    posted: '2026-11-18',
    summary:
      'Lead multidisciplinary product teams shaping digital services in healthcare, finance and consumer contexts.',
    responsibilities: [
      'Set the design direction and quality bar across a portfolio of client work.',
      'Turn research evidence into product and service concepts.',
      'Lead and mentor product designers at different stages of their careers.',
      'Partner with engineering and strategy from discovery through launch.',
    ],
    requirements: [
      '7+ years of product or service design experience.',
      'A portfolio showing end-to-end delivery and measurable outcomes.',
      'Strong facilitation and stakeholder communication skills.',
      'Experience with design systems and complex service contexts.',
    ],
    benefits: [
      'Equity participation from day one',
      'Comprehensive health, dental and vision cover',
      'A Rs 600,000 annual learning and conference budget',
      'Sabbatical after five years',
    ],
  },
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    team: 'Data & AI',
    location: 'Lahore',
    type: 'Full-time',
    salary: 'Rs 9,000,000–13,000,000 + bonus',
    posted: '2026-11-12',
    summary:
      'Build production AI systems in high-stakes environments, from data pipelines to evaluation and human-in-the-loop workflows.',
    responsibilities: [
      'Design and ship reliable applications using modern foundation models and classical ML.',
      'Build evaluation, observability and guardrails appropriate to the risk context.',
      'Work directly with clients and domain experts to shape the use case.',
      'Contribute reusable patterns to Globalyn’s AI engineering practice.',
    ],
    requirements: [
      '4+ years of software engineering, including 2+ years applied AI or ML.',
      'Strong Python and experience with cloud data platforms.',
      'Practical understanding of evaluation, retrieval and model risk.',
      'Clear communication with technical and non-technical stakeholders.',
    ],
    benefits: [
      'Annual performance bonus',
      'Medical and wellness cover',
      'Flexible working with a Lahore city-centre base',
      'A personal research and learning allowance',
    ],
  },
  {
    slug: 'engagement-manager',
    title: 'Engagement Manager',
    team: 'Strategy & Transformation',
    location: 'Peshawar',
    type: 'Full-time',
    salary: 'Rs 8,000,000–11,000,000 + bonus',
    posted: '2026-11-05',
    summary:
      'Own client delivery for transformation programmes across Pakistan, combining commercial rigour with cultural fluency.',
    responsibilities: [
      'Lead multi-disciplinary delivery teams and manage client relationships day to day.',
      'Translate strategic intent into workstream plans, governance and measurable outcomes.',
      'Manage commercial performance, scope and risk on engagements.',
      'Grow Globalyn’s relationships and reputation across Pakistan.',
    ],
    requirements: [
      '6+ years in consulting, transformation or a relevant operating role.',
      'Experience in financial services, public sector or energy is a plus.',
      'Strong commercial judgement and team leadership.',
      'Regional language skills are desirable but not essential.',
    ],
    benefits: [
      'Competitive Pakistan-market package',
      'Private healthcare and provident fund',
      'Hybrid working from Peshawar',
      'A structured path to Partner',
    ],
  },
  {
    slug: 'people-operations-partner',
    title: 'People Operations Partner',
    team: 'Operations',
    location: 'Islamabad',
    type: 'Full-time',
    salary: 'Rs 4,000,000–6,000,000 + bonus',
    posted: '2026-10-28',
    summary:
      'Shape the experience of working at Globalyn as we grow across four Pakistani cities, with a focus on performance, learning and belonging.',
    responsibilities: [
      'Partner with practice leaders on talent planning and performance.',
      'Design and run learning and development programmes.',
      'Improve people operations across the employee lifecycle.',
      'Use people data to inform decisions without reducing humans to metrics.',
    ],
    requirements: [
      '4+ years in people operations, HR business partnering or talent.',
      'Experience in a professional services or fast-growing company.',
      'Strong judgment, discretion and empathic communication.',
      'Comfort building systems as well as relationships.',
    ],
    benefits: [
      '26 days of annual leave plus public holidays',
      'Private healthcare and mental health support',
      'Hybrid working in Islamabad',
      'A Rs 300,000 annual learning budget',
    ],
  },
  {
    slug: 'cyber-resilience-architect',
    title: 'Cyber Resilience Architect',
    team: 'Cybersecurity & Resilience',
    location: 'Karachi',
    type: 'Contract',
    salary: 'Rs 7,000–10,000 per hour',
    posted: '2026-10-20',
    summary:
      'Lead resilience architecture and incident readiness for a major financial services client over a 9-month engagement.',
    responsibilities: [
      'Assess critical business services and their technical dependencies.',
      'Design proportionate resilience controls and recovery strategies.',
      'Lead tabletop exercises and incident simulation.',
      'Brief executive and board stakeholders clearly.',
    ],
    requirements: [
      '8+ years in cyber security, infrastructure or resilience.',
      'Experience in regulated financial services environments.',
      'Hands-on knowledge of cloud, identity and recovery architecture.',
      'The ability to translate technical risk into business decisions.',
    ],
    benefits: [
      'A 9-month engagement with extension potential',
      'Flexible working arrangements',
      'Access to Globalyn’s learning community',
      'A collaborative, low-ego team',
    ],
  },
];

export const resources = [
  {
    slug: 'decision-advantage-index',
    title: 'The 2026 Decision Advantage Index',
    category: 'Research',
    format: 'Report',
    pages: 32,
    date: '2026-11-10',
    description:
      'A survey of 600 senior executives on where decision quality creates or destroys enterprise value.',
    accent: 'sage',
    content:
      'DECISION ADVANTAGE INDEX 2026\n\nA Globalyn research report\n\nKEY FINDINGS\n\n1. Companies that explicitly assign decision ownership grow revenue 1.7x faster than those that rely on consensus.\n\n2. Only 29% of executives say they can see the cost of a delayed decision in their organisation.\n\n3. The highest-performing organisations use fewer approval forums and more explicit risk tolerances.\n\n4. AI improves decision quality only when the underlying decision is already well defined.\n\n5. Board time is still concentrated on information review rather than choice.\n\nMETHODOLOGY\n\nThe index is based on a survey of 600 senior executives across financial services, healthcare, consumer, technology, manufacturing and the public sector, supplemented by 24 in-depth interviews.\n\nFIVE PRACTICES THAT CORRELATE WITH PERFORMANCE\n\n- Name one accountable owner for every consequential decision.\n- Make the cost of waiting visible.\n- Separate advice from authority.\n- Design a reversible path where possible.\n- Review decisions for quality, not just outcome.\n\nFor the full report and data appendix, contact hello@jawadiftikhar.com.',
  },
  {
    slug: 'operating-model-field-guide',
    title: 'The operating model field guide',
    category: 'Guide',
    format: 'Field guide',
    pages: 24,
    date: '2026-09-22',
    description:
      'A practical set of questions for leaders redesigning how work gets decided, owned and measured.',
    accent: 'sky',
    content:
      'THE OPERATING MODEL FIELD GUIDE\n\nA practical resource from Globalyn\n\nSTART WITH THE WORK\n\nAn operating model is not an org chart. It is how an organisation turns intent into decisions and outcomes.\n\nFIVE LENSES\n\n1. Value: Where does the organisation genuinely create value, and for whom?\n\n2. Decisions: Who owns the choices that matter, and with what evidence?\n\n3. Capabilities: What must the organisation be excellent at, versus merely competent?\n\n4. Flow: Where does work wait, and why?\n\n5. Measures: What does the organisation see, and what does it ignore?\n\nFIVE QUESTIONS TO ASK THIS WEEK\n\n- Which decision takes the longest, and who owns it?\n- Where do we have accountability without authority?\n- What are we measuring only because we always have?\n- Which shared service genuinely benefits from scale?\n- What would we stop doing if we redesigned today?\n\nA NOTE ON DESIGN\n\nDesign the model for the 80% of work that repeats, then create a clear route for the 20% that does not. Complexity is not a badge of seriousness.\n\nFor a facilitated workshop using this guide, contact hello@jawadiftikhar.com.',
  },
  {
    slug: 'ai-governance-checklist',
    title: 'AI governance checklist',
    category: 'Toolkit',
    format: 'Checklist',
    pages: 12,
    date: '2026-08-14',
    description:
      'The questions to answer before an AI system reaches a customer, a clinician or a credit decision.',
    accent: 'plum',
    content:
      'AI GOVERNANCE CHECKLIST\n\nA Globalyn working resource\n\nPURPOSE AND OWNERSHIP\n\n[ ] The decision the system supports is clearly defined.\n[ ] A named human owner is accountable for the system.\n[ ] The consequence of an error is understood.\n[ ] The system has an explicit stop condition.\n\nDATA\n\n[ ] Data sources have a lawful and documented purpose.\n[ ] Known gaps and proxies have been assessed.\n[ ] Data quality is monitored in production.\n[ ] Retention and deletion are defined.\n\nMODEL AND EVALUATION\n\n[ ] Evaluation reflects the context of use, not just a benchmark.\n[ ] Failure modes have been tested, including edge cases.\n[ ] Performance is monitored for drift.\n[ ] Uncertainty is communicated appropriately.\n\nHUMAN OVERSIGHT\n\n[ ] A human can understand the basis of a recommendation.\n[ ] There is a route to challenge or override.\n[ ] Users have been involved in the design.\n[ ] Escalation is fast enough for the consequence.\n\nGOVERNANCE\n\n[ ] A review forum has real authority.\n[ ] Incidents have an owner and a response path.\n[ ] The system is included in the enterprise risk register.\n[ ] Lessons feed back into the next release.\n\nThis checklist is a starting point, not a substitute for legal or regulatory advice.',
  },
  {
    slug: 'customer-trust-blueprint',
    title: 'Customer trust blueprint',
    category: 'Playbook',
    format: 'Playbook',
    pages: 18,
    date: '2026-07-30',
    description:
      'How to find, design and measure the moments that create trust in a digital service.',
    accent: 'clay',
    content:
      'CUSTOMER TRUST BLUEPRINT\n\nA Globalyn playbook\n\nTRUST IS BUILT IN THE GAPS\n\nPeople trust a service most when their expectation and the next event match. The moments of uncertainty matter disproportionately.\n\nTHREE TRUST MOMENTS\n\n1. The first consequential action: Can I see what will happen?\n2. The failure: Do I know what went wrong and what happens next?\n3. The waiting: Am I kept informed without being overwhelmed?\n\nA FOUR-STEP METHOD\n\nMap: Collect moments of uncertainty, not just complaints.\nTest: Prototype the language, evidence and recovery path.\nMeasure: Use behaviour and resolution, not satisfaction alone.\nEmbed: Put the moments into service standards and product quality gates.\n\nDESIGN PRINCIPLES\n\n- Say what you know and what you do not.\n- Make the next step visible.\n- Give people a route back.\n- Do not use reassurance where evidence is possible.\n\nFor a trust diagnostic, contact hello@jawadiftikhar.com.',
  },
  {
    slug: 'transformation-that-pays',
    title: 'Board briefing: transformation that pays',
    category: 'Briefing',
    format: 'Briefing',
    pages: 16,
    date: '2026-06-18',
    description:
      'A concise board-level briefing on designing transformation for value, pace and durable capability.',
    accent: 'lime',
    content:
      'TRANSFORMATION THAT PAYS\n\nA board briefing from Globalyn\n\nTHE QUESTION BEHIND THE QUESTION\n\nBoards often ask whether a transformation will deliver its business case. A better question: what would have to be true for this to be worth continuing after year one?\n\nFOUR TESTS\n\n1. Is the value specific enough to be wrong?\n2. Is the operating model changing, or only the technology?\n3. Does the organisation have the capability to sustain it?\n4. What will we stop if the evidence changes?\n\nTHE COST OF FALSE MOMENTUM\n\nLarge programmes create their own social gravity. Stopping feels like failure. Boards can counter this by defining decision points in advance and separating the quality of a decision from its outcome.\n\nA PRACTICAL BOARD RHYTHM\n\n- Quarterly value and learning review.\n- A standing view of the top five risks.\n- Direct exposure to customers and frontline teams.\n- A named executive owner with real authority.\n\nFor board advisory support, contact hello@jawadiftikhar.com.',
  },
  {
    slug: 'globalyn-2026-outlook',
    title: 'Globalyn 2026 outlook: the decade of discernment',
    category: 'Research',
    format: 'Outlook',
    pages: 28,
    date: '2026-01-15',
    description:
      'Our annual view on the forces shaping enterprise decisions, from AI to trust to the new shape of work.',
    accent: 'sand',
    content:
      'GLOBALYN 2026 OUTLOOK\n\nThe decade of discernment\n\nINTRODUCTION\n\nMore information has not made decisions easier. It has made the quality of attention the scarce resource.\n\nFIVE SHIFTS\n\n1. From AI experimentation to AI accountability.\n2. From customer experience to customer trust.\n3. From transformation programmes to operating model choices.\n4. From talent as a market to capability as an architecture.\n5. From global efficiency to local resilience.\n\nWHAT THIS MEANS FOR LEADERS\n\nThe winners will not be the organisations with the most data or the loudest strategy. They will be the ones that can see clearly, decide honestly and keep a promise when conditions change.\n\nA YEAR OF DISCERNMENT\n\nWe expect 2026 to reward organisations that choose fewer things and do them with more care. That is not a slower strategy. It is a more effective one.\n\nFor a conversation about what this means for your organisation, contact hello@jawadiftikhar.com.',
  },
];

export const partners = [
  { name: 'Meridian Capital', sector: 'Financial services', since: '2019', mark: 'M' },
  { name: 'Aster Health', sector: 'Healthcare', since: '2021', mark: 'A' },
  { name: 'Noma Retail', sector: 'Consumer', since: '2020', mark: 'N' },
  { name: 'Gridline Energy', sector: 'Energy', since: '2022', mark: 'G' },
  { name: 'Solace Bank', sector: 'Banking', since: '2018', mark: 'S' },
  { name: 'Alto Mobility', sector: 'Mobility', since: '2023', mark: 'A' },
  { name: 'Crescent Foundation', sector: 'Non-profit', since: '2021', mark: 'C' },
  { name: 'Halden Industrial', sector: 'Manufacturing', since: '2017', mark: 'H' },
  { name: 'Northstar Media', sector: 'Media', since: '2023', mark: 'N' },
  { name: 'Lumen Labs', sector: 'Life sciences', since: '2024', mark: 'L' },
  { name: 'Kinetic Health', sector: 'Healthcare', since: '2022', mark: 'K' },
  { name: 'Atlas Materials', sector: 'Industrial', since: '2019', mark: 'A' },
];

export const faqs = [
  {
    category: 'Working with Globalyn',
    question: 'What kinds of organisations do you work with?',
    answer:
      'We work with large enterprises, growth-stage companies, public institutions and foundations. Our clients typically share a serious ambition and a complex operating reality. We are independent, so we choose engagements where we believe we can create meaningful value.',
  },
  {
    category: 'Working with Globalyn',
    question: 'Are you a strategy firm, a design studio or a technology company?',
    answer:
      'All three, deliberately. We believe the most important problems do not respect those boundaries. A strategy that cannot be delivered is a document. A product without a commercial model is a demo. Our teams combine advisory, design and engineering capability under one accountable engagement.',
  },
  {
    category: 'Working with Globalyn',
    question: 'Where are you based?',
    answer:
      'Our headquarters are in Islamabad, with teams in Karachi, Lahore and Peshawar. We work with clients across Pakistan and internationally.',
  },
  {
    category: 'Engagements',
    question: 'How do you price your work?',
    answer:
      'Most engagements are fixed-fee or capped-time-and-materials, scoped around a clear outcome. We also offer embedded team arrangements and ongoing advisory retainers. You will always receive a transparent scope and fee proposal before work begins.',
  },
  {
    category: 'Engagements',
    question: 'How quickly can you start?',
    answer:
      'For a focused diagnostic or advisory sprint, we can often mobilise within two weeks. Larger multidisciplinary teams typically take three to five weeks to assemble. If you have a live deadline, tell us and we will be candid about what is possible.',
  },
  {
    category: 'Engagements',
    question: 'Do you work with our existing technology partners?',
    answer:
      'Yes. We are technology-independent and regularly work alongside systems integrators, cloud providers and in-house teams. Our role is to make sure the architecture and the operating model serve the outcome, not any particular vendor.',
  },
  {
    category: 'Engagements',
    question: 'What does a first engagement look like?',
    answer:
      'Most clients start with a 30-minute conversation, followed by a focused diagnostic or scoping sprint. That might take two to four weeks and ends with a clear recommendation, a value case and a delivery plan you can act on with or without us.',
  },
  {
    category: 'Careers',
    question: 'Do you hire consultants, designers and engineers?',
    answer:
      'Yes. We hire across strategy, experience design, product engineering, data and AI, cyber and operations, as well as people and commercial roles. Current openings are listed on our careers page.',
  },
  {
    category: 'Careers',
    question: 'Do you offer internships or graduate roles?',
    answer:
      'We run a small graduate programme and a summer associate programme in Islamabad and Karachi. Applications open in the autumn. You can register for alerts by writing to careers@jawadiftikhar.com.',
  },
  {
    category: 'Careers',
    question: 'What is your approach to flexible working?',
    answer:
      'Our teams work in a hybrid way, with at least two shared days a week in the office where practical. Client needs vary, so teams agree their rhythm. We care about outcomes and collaboration, not hours at a desk.',
  },
  {
    category: 'Commercial',
    question: 'Can you work on a retainer?',
    answer:
      'Yes. Many clients continue with an advisory retainer after a major engagement, giving them access to partners for board support, deal review or ongoing transformation oversight.',
  },
  {
    category: 'Commercial',
    question: 'How do you handle confidentiality?',
    answer:
      'We work under strict confidentiality and can operate within client environments and data-handling frameworks. We do not publish client work without explicit approval, and we use anonymised detail where needed.',
  },
  {
    category: 'Commercial',
    question: 'Do you offer pro bono work?',
    answer:
      'Each year we dedicate a portion of our capacity to mission-driven organisations, selected by our people. Details of the next pro bono round are shared with our partners and on our resources page.',
  },
  {
    category: 'Privacy',
    question: 'How do I make a data request?',
    answer:
      'Write to privacy@jawadiftikhar.com with the nature of your request. We will acknowledge it within two working days and respond in line with applicable data protection law, normally within one month.',
  },
  {
    category: 'Privacy',
    question: 'How can I manage cookies on this site?',
    answer:
      'You can accept or decline non-essential cookies in the cookie banner, and reopen your preferences via the Cookie settings link in the footer at any time.',
  },
];

export const pricing = {
  packages: [
    {
      name: 'Sprint',
      eyebrow: 'Get unstuck',
      price: 'Rs 150K',
      priceNote: 'from, fixed fee',
      duration: '2–3 weeks',
      description:
        'A focused diagnostic for a leadership team facing a decision that cannot wait.',
      features: [
        'Two senior specialists',
        'Stakeholder and evidence review',
        'Working session with your leadership team',
        'Clear recommendation and next-step plan',
        'One follow-up checkpoint',
      ],
      cta: 'Start a sprint',
      featured: false,
    },
    {
      name: 'Build',
      eyebrow: 'Make it real',
      price: 'Rs 650K',
      priceNote: 'from, fixed fee',
      duration: '6–10 weeks',
      description:
        'A multidisciplinary team to design, test and deliver a meaningful change.',
      features: [
        'Four to six specialists',
        'Strategy, design and engineering mix',
        'Customer or stakeholder research',
        'Working prototype or pilot',
        'Value case and measurement plan',
        'Capability transfer throughout',
      ],
      cta: 'Scope a build',
      featured: true,
    },
    {
      name: 'Partner',
      eyebrow: 'Go the distance',
      price: 'Custom',
      priceNote: 'quarterly retainer',
      duration: 'Ongoing',
      description:
        'Embedded advisory and delivery support for a transformation that needs staying power.',
      features: [
        'Named partner and core team',
        'Embedded in your operating rhythm',
        'Board and executive support',
        'Delivery across multiple workstreams',
        'Capability building and coaching',
        'Flexible scaling as the work evolves',
      ],
      cta: 'Talk about a partnership',
      featured: false,
    },
  ],
  comparison: [
    { feature: 'Senior partner involvement', sprint: '2 sessions', build: 'Weekly', partner: 'Named partner' },
    { feature: 'Dedicated core team', sprint: '2 people', build: '4–6 people', partner: 'Tailored' },
    { feature: 'Research and stakeholder input', sprint: 'Desk review', build: 'Included', partner: 'Continuous' },
    { feature: 'Working prototype or pilot', sprint: 'No', build: 'Included', partner: 'Multiple' },
    { feature: 'Value case and measurement', sprint: 'Outline', build: 'Full', partner: 'Ongoing' },
    { feature: 'Capability transfer', sprint: 'Session', build: 'Throughout', partner: 'Embedded' },
    { feature: 'Board-level support', sprint: 'No', build: 'Optional', partner: 'Included' },
    { feature: 'Typical duration', sprint: '2–3 weeks', build: '6–10 weeks', partner: '3–12 months' },
  ],
};

export const searchablePages = [
  { type: 'Page', title: 'About Globalyn', description: 'Our story, mission, values and leadership.', path: '/about' },
  { type: 'Page', title: 'Services', description: 'Strategy, digital, data, experience, cyber and operations.', path: '/services' },
  { type: 'Page', title: 'Industries', description: 'The sectors we serve and understand.', path: '/industries' },
  { type: 'Page', title: 'Work', description: 'Selected projects and client outcomes.', path: '/work' },
  { type: 'Page', title: 'Case studies', description: 'In-depth client stories.', path: '/case-studies' },
  { type: 'Page', title: 'Pricing', description: 'Ways to work with Globalyn and a pricing calculator.', path: '/pricing' },
  { type: 'Page', title: 'Our team', description: 'The partners and leaders behind Globalyn.', path: '/team' },
  { type: 'Page', title: 'Testimonials', description: 'What clients say about working with us.', path: '/testimonials' },
  { type: 'Page', title: 'Journal', description: 'Perspectives on strategy, technology, design and culture.', path: '/journal' },
  { type: 'Page', title: 'Careers', description: 'Open roles and life at Globalyn.', path: '/careers' },
  { type: 'Page', title: 'Contact', description: 'Start a conversation with our team.', path: '/contact' },
  { type: 'Page', title: 'FAQ', description: 'Answers to common questions.', path: '/faq' },
  { type: 'Page', title: 'Partners', description: 'The organisations we work with.', path: '/partners' },
  { type: 'Page', title: 'Resources', description: 'Guides, research and toolkits.', path: '/resources' },
  { type: 'Page', title: 'Free business website', description: 'Download this open-source React business website template.', path: '/free-business-website' },
];

export const searchIndex = [
  ...searchablePages,
  ...services.map((s) => ({
    type: 'Service',
    title: s.title,
    description: s.short,
    path: `/services/${s.slug}`,
  })),
  ...projects.map((p) => ({
    type: 'Project',
    title: p.title,
    description: `${p.client} · ${p.category}`,
    path: `/work/${p.slug}`,
  })),
  ...caseStudies.map((c) => ({
    type: 'Case study',
    title: c.title,
    description: `${c.industry} · ${c.service}`,
    path: `/case-studies/${c.slug}`,
  })),
  ...posts.map((p) => ({
    type: 'Journal',
    title: p.title,
    description: p.excerpt,
    path: `/journal/${p.slug}`,
  })),
  ...jobs.map((j) => ({
    type: 'Role',
    title: j.title,
    description: `${j.team} · ${j.location}`,
    path: `/careers/${j.slug}`,
  })),
  ...resources.map((r) => ({
    type: 'Resource',
    title: r.title,
    description: r.description,
    path: '/resources',
  })),
];

export const navItems = [
  {
    label: 'Services',
    path: '/services',
    mega: {
      intro: 'Six connected practices, one accountable team.',
      columns: [
        {
          title: 'What we do',
          links: services.slice(0, 3).map((s) => ({ label: s.title, path: `/services/${s.slug}` })),
        },
        {
          title: 'How we build',
          links: services.slice(3).map((s) => ({ label: s.title, path: `/services/${s.slug}` })),
        },
        {
          title: 'Explore',
          links: [
            { label: 'All services', path: '/services' },
            { label: 'Industries we serve', path: '/industries' },
            { label: 'Pricing and packages', path: '/pricing' },
            { label: 'Case studies', path: '/case-studies' },
          ],
        },
      ],
      feature: {
        eyebrow: 'Selected work',
        title: 'A new operating model for a Rs 14T platform',
        text: 'One client spine, three shared capabilities, and the autonomy specialist teams needed to keep winning.',
        path: '/work/meridian-capital',
      },
    },
  },
  { label: 'Industries', path: '/industries' },
  { label: 'Pricing', path: '/pricing' },
  {
    label: 'Work',
    path: '/work',
    dropdown: [
      { label: 'Portfolio', path: '/work', description: 'Selected projects across sectors.' },
      { label: 'Case studies', path: '/case-studies', description: 'The challenge, the work and the result.' },
      { label: 'Testimonials', path: '/testimonials', description: 'In our clients’ words.' },
    ],
  },
  {
    label: 'Insights',
    path: '/journal',
    dropdown: [
      { label: 'Journal', path: '/journal', description: 'Ideas on strategy, design and technology.' },
      { label: 'Resources', path: '/resources', description: 'Guides, research and practical toolkits.' },
      { label: 'FAQ', path: '/faq', description: 'The answers we give most often.' },
    ],
  },
  {
    label: 'Company',
    path: '/about',
    dropdown: [
      { label: 'About Globalyn', path: '/about', description: 'Our story, values and ambition.' },
      { label: 'Our team', path: '/team', description: 'The people accountable for the work.' },
      { label: 'Careers', path: '/careers', description: 'Build consequential things with us.' },
      { label: 'Partners', path: '/partners', description: 'The organisations we grow with.' },
      { label: 'Contact', path: '/contact', description: 'Start a conversation.' },
    ],
  },
];
