// Warmup Services (IW Process) Master Data and Playbook Specifications

export const warmupPricingMatrix = {
  sendsOptions: [1, 3, 5, 10, 20, 30, 40, 50],
  seedSizes: [500, 1000, 1500, 2000, 2500, 3000, 4000, 5000],
  // Matrix format: [sends]: { [seedSize]: price }
  rates: {
    1: { 500: 109, 1000: 218, 1500: 326, 2000: 435, 2500: 544, 3000: 653, 4000: 870, 5000: 1088 },
    3: { 500: 218, 1000: 435, 1500: 653, 2000: 870, 2500: 1088, 3000: 1305, 4000: 1740, 5000: 2175 },
    5: { 500: 288, 1000: 576, 1500: 864, 2000: 1152, 2500: 1440, 3000: 1728, 4000: 2304, 5000: 2880 },
    10: { 500: 429, 1000: 858, 1500: 1144, 2000: 1573, 2500: 1859, 3000: 2145, 4000: 2860, 5000: 3575 },
    20: { 500: 781, 1000: 1349, 1500: 2059, 2000: 2627, 2500: 3337, 3000: 3905, 4000: 5183, 5000: 6390 },
    30: { 500: 917, 1000: 1833, 1500: 2679, 2000: 3525, 2500: 4301, 3000: 5429, 4000: 7050, 5000: 8742 },
    40: { 500: 1050, 1000: 2100, 1500: 3150, 2000: 4200, 2500: 5250, 3000: 6160, 4000: 8190, 5000: 10150 },
    50: { 500: 1390, 1000: 2572, 1500: 3823, 2000: 5213, 2500: 6255, 3000: 7993, 4000: 10217, 5000: 12302 }
  }
}

export const supportTiers = [
  {
    tier: 'Email Support',
    threshold: 'Under $1,000 / mo',
    minSpend: 0,
    maxSpend: 999,
    description: 'Direct email support for technical setup, domain whitelisting, and seed list queries.',
    badge: 'Standard',
    color: '#3b82f6',
    features: [
      'Email ticket support (Standard SLA)',
      'Seed-list provisioning & rotation',
      'Domain whitelisting verification',
      'Basic reputation checklist'
    ]
  },
  {
    tier: '+Plus Support',
    threshold: '$1,000+ / mo',
    minSpend: 1000,
    maxSpend: 1499,
    description: 'Expedited communication through the client’s preferred messenger channel (Slack, Skype, Teams, or Telegram).',
    badge: 'Popular',
    color: '#8b5cf6',
    features: [
      'Direct messenger support (Slack / Skype / Telegram)',
      'Priority domain whitelisting turnaround',
      'Proactive seed health & bounce monitoring',
      'Bi-weekly reputation checkpoint'
    ]
  },
  {
    tier: 'Consultation Tier',
    threshold: '$1,500+ / mo',
    minSpend: 1500,
    maxSpend: Infinity,
    description: 'Comprehensive tier including priority messenger support plus one complimentary strategic consultation call.',
    badge: 'Strategic',
    color: '#059669',
    features: [
      'One complimentary strategic consultation call (1-time)',
      'Direct preferred messenger priority channel',
      'Dedicated deliverability strategist review',
      'Google Postmaster 120-day trend analysis'
    ]
  }
]

export const onboardingSteps = [
  {
    step: 1,
    title: 'Share your setup',
    tagline: 'Client intake & domain profile submission',
    details: 'The customer submits the required sending domains, current/expected volume, historical Postmaster snapshots (120-day ideal), and authentication status (SPF, DKIM, DMARC).',
    actionItems: [
      'Submit sending domains and subdomains',
      'Confirm current vs. target daily sending volume',
      'Provide Google Postmaster access / screenshot history',
      'Verify SPF (~all/-all), DKIM, and DMARC record status'
    ]
  },
  {
    step: 2,
    title: 'Whitelist sending domains',
    tagline: 'Internal provisioning & network whitelisting',
    details: 'The operations and deliverability team whitelists all client sending domains and IPs within the private seed network to ensure seed inbox reception and natural device routing.',
    actionItems: [
      'Add sending domains to internal whitelist engine',
      'Validate TLS encryption in transit for all incoming pipes',
      'Verify alignment between RFC5322.From and return-path'
    ]
  },
  {
    step: 3,
    title: 'Assign seed-list volume',
    tagline: 'Seed volume distribution based on selected package',
    details: 'The seed volume is allocated and assigned. Minimum recommended is 3,000 seeds for stable inbox signals, with 5,000 seeds selected for faster domain stabilization and recovery.',
    actionItems: [
      'Provision seed list matching purchased capacity (500 – 5,000+)',
      'Distribute seed addresses across primary inbox providers (Gmail, etc.)',
      'Provide clean CSV seed file and instructions for client ESP upload'
    ]
  },
  {
    step: 4,
    title: 'Begin sending naturally',
    tagline: 'Controlled ramp-up & genuine sending pace',
    details: 'The customer starts mailing at a controlled, natural pace across the day. Avoid sudden volume spikes or blasting entire quotas in seconds. Mailing should simulate genuine subscriber behavior.',
    actionItems: [
      'Incorporate seed list into live, engaged mailing streams',
      'Spread sending across hours rather than bursting in seconds',
      'Maintain clean, permission-based subscriber data alongside seeds'
    ]
  },
  {
    step: 5,
    title: 'Maintain and monitor',
    tagline: 'Seed list hygiene, rotation & reputation tracking',
    details: 'Seed health is monitored continuously for bounces and technical issues. Regular hygiene checks and 10–20% monthly rotation ensure long-term program health and positive inbox engagement signals.',
    actionItems: [
      'Routine seed health checks for bounces, blocks, or latency',
      'Monthly list rotation (~10–20% accounts refreshed as needed)',
      'Monitor Google Postmaster trendlines (accounting for 48h data lag)'
    ]
  }
]

export const discoveryQuestions = [
  {
    id: 'current_challenge',
    number: 1,
    title: 'Current Challenge',
    question: 'What deliverability or domain-reputation issue are you currently seeing?',
    placeholder: 'e.g. Gmail spam folder placement, low open rates on new subdomains, recovering from a bad send...',
    hint: 'Helps diagnose whether warmup alone is sufficient or if deliverability remediation is required.'
  },
  {
    id: 'domain_setup',
    number: 2,
    title: 'Domain Setup & Age',
    question: 'How many sending domains need support? Are they new or established?',
    placeholder: 'e.g. 3 domains total: 1 established domain (2 years old), 2 newly registered domains (14 days old)...',
    hint: 'Determines the baseline warmup velocity and seed allocation requirements.'
  },
  {
    id: 'sending_volume',
    number: 3,
    title: 'Sending Volume & Cadence',
    question: 'What is your current daily sending volume, and what is your target expected volume?',
    placeholder: 'e.g. Currently sending 10,000/day, ramping up to 50,000/day over the next 30 days...',
    hint: 'Helps calculate the optimal seed list size (3,000 vs 5,000 seeds) and daily seed sends.'
  },
  {
    id: 'previous_warmup',
    number: 4,
    title: 'Previous Warmup Experience',
    question: 'Have you used a warmup service before? If yes, what was your experience and outcome?',
    placeholder: 'e.g. Used automated bot warmup for 2 months, saw temporary bump then dropped back to spam...',
    hint: 'Identifies previous bot penalties and sets realistic expectations for human-based seed accounts.'
  },
  {
    id: 'reputation_history',
    number: 5,
    title: 'Reputation History (Google Postmaster)',
    question: 'Please describe or share your Google Postmaster reputation/spam-rate history (ideally past 120 days).',
    placeholder: 'e.g. Domain reputation shows "Low" for past 3 weeks, user-reported spam rate is 0.15%, SPF/DKIM 100% pass...',
    hint: 'Crucial: Postmaster has a 48-hour reporting delay; "No data" indicates insufficient volume, not clean reputation.'
  }
]

export const warmupFaqs = [
  {
    q: 'What is the Warmup Service and how does it work?',
    a: 'Warmup combines a proprietary network of real, human-based seed accounts with reputation guidance (based on the selected plan) to establish and strengthen positive inbox signals on major mailbox providers like Gmail.'
  },
  {
    q: 'Is inbox placement or reputation recovery guaranteed?',
    a: 'No. Warmup is a reputation-building process, not an instant inbox-placement guarantee. Results depend on multiple factors including sending behavior, list hygiene, authentication (SPF/DKIM/DMARC), content quality, and existing domain reputation.'
  },
  {
    q: 'What seed-list size should I choose?',
    a: 'We recommend a minimum of 3,000 seeds for stable positive inbox signals. For accounts needing faster stabilization or recovering from past deliverability issues, 5,000 seeds is recommended.'
  },
  {
    q: 'Why does Google Postmaster show "No data"?',
    a: 'A "No data" result in Google Postmaster does not necessarily mean good reputation. It simply means there is not enough Gmail sending volume for Google to compute dashboard metrics.'
  },
  {
    q: 'Why do we need to allow at least 48 hours to evaluate changes?',
    a: 'Google Postmaster and major ISP feedback systems process data with an inherent 48-hour delay. Sending changes and positive seed signals take at least 2 days to reflect in public telemetry.'
  },
  {
    q: 'How does seed-list maintenance and rotation work?',
    a: 'We regularly check seed health for bounces and issues. Accounts are replaced as needed, and approximately 10–20% of accounts may be refreshed each month to keep engagement natural and effective.'
  },
  {
    q: 'What is included in the Warmup Service vs. Deliverability Consulting?',
    a: 'Warmup includes seed-list provisioning, domain whitelisting, seed hygiene/rotation, warmup strategy guidance, Postmaster guidance (based on package), and basic support. Hands-on campaign execution, infrastructure fixes, list cleaning, and deep forensic consulting are handled under our dedicated Deliverability Services.'
  },
  {
    q: 'What happens if I decide to stop the warmup service?',
    a: 'Billing is pay-and-use via Stripe. If the service is discontinued, you must immediately remove the seed list from your regular mailing campaigns to prevent bounces or disengagement.'
  },
  {
    q: 'Are the seed interactions performed by automated bots?',
    a: 'No. Our seed network is built entirely around real, human-operated accounts and devices with natural user engagement patterns, rather than synthetic server-side bots.'
  }
]

export const warmupSops = [
  {
    id: 'warmup-overview',
    title: 'IW Process & Warmup Module Overview',
    department: 'Overview',
    module: 'Warmup Services',
    category: 'Overview',
    purpose: 'Warmup combines a human-based seed network with reputation guidance to help establish and strengthen positive inbox signals for sender domains.',
    objective: 'Standardize client discovery, seed provisioning, domain whitelisting, natural ramp-up pacing, ongoing maintenance, and deliverability alignment.',
    stakeholders: [
      { team: 'Potential Clients', role: 'Understand human seed value, pricing tiers, and realistic expectations' },
      { team: 'Sales & Onboarding', role: 'Lead qualification, discovery questionnaire, domain intake, setup handoff' },
      { team: 'Deliverability & Ops', role: 'Domain whitelisting, seed provisioning, health checks, 10-20% monthly rotation' }
    ],
    items: [
      'Human-based seed accounts — no bots or automated scripts.',
      'Natural engagement from real devices simulating genuine subscriber behavior.',
      'Strategy and reputation guidance alongside seeds (based on selected plan).',
      'Realistic expectations: Warmup is a reputation-building process, not an instant guarantee.',
      'Transparent seed-volume pricing matrix (500 to 5,000 seeds, 1 to 50 sends/day).',
      'Clear scope boundaries between Warmup Services and Hands-on Deliverability Consulting.'
    ],
    checklist: [
      'Client discovery questionnaire completed',
      'Postmaster 120-day historical snapshot reviewed',
      'Domain SPF, DKIM, and DMARC authenticated',
      'Seed list provisioned & whitelisted in internal engine'
    ]
  },
  {
    id: 'warmup-discovery-sop',
    title: 'Client Discovery & Qualification SOP',
    department: 'Sales & Onboarding',
    module: 'Warmup Services',
    category: 'Discovery',
    purpose: 'To collect necessary domain setup, sending volume, previous warmup history, and Postmaster data prior to onboarding.',
    prerequisites: ['Completed Discovery Questionnaire', 'Google Postmaster Access / Snapshot', 'Domain List'],
    steps: [
      {
        name: 'Step 1: Identify Current Deliverability Challenge',
        details: 'Ascertain whether the domain has low reputation, spam placement, or is a brand-new sending identity needing gradual warmup.'
      },
      {
        name: 'Step 2: Audit Domain Setup & Quantity',
        details: 'Document number of sending domains, domain age, registrars, and ESP infrastructure.'
      },
      {
        name: 'Step 3: Calculate Daily Volume & Seed Requirements',
        details: 'Review current vs target volume. Recommend 3,000 seeds for stable signals, or 5,000 seeds for rapid recovery.'
      },
      {
        name: 'Step 4: Check Previous Warmup History & Bot Exposure',
        details: 'Determine if the domain previously used automated bot warmups which might have triggered ISP filtering heuristics.'
      },
      {
        name: 'Step 5: Review Google Postmaster 120-Day Telemetry',
        details: 'Analyze domain reputation trendlines and spam rate (<0.10% threshold). Account for the 48-hour Postmaster reporting delay.'
      }
    ],
    items: [
      'Collect 5-question discovery brief.',
      'Verify Postmaster data or note "No data ≠ Good reputation".',
      'Confirm pricing tier and preferred messenger channel.'
    ],
    checklist: [
      'Discovery questions answered in full',
      'Postmaster spam rate <0.3% verified',
      'Stripe pay-and-use agreement confirmed'
    ]
  },
  {
    id: 'warmup-onboarding-sop',
    title: '5-Step Warmup Onboarding Workflow SOP',
    department: 'Operations',
    module: 'Warmup Services',
    category: 'Onboarding',
    purpose: 'Step-by-step operational procedure for whitelisting sending domains, assigning seed lists, and starting natural dispatch.',
    prerequisites: ['Signed Agreement / Stripe Setup', 'Domain List', 'Verified DNS Records'],
    steps: [
      {
        name: 'Phase 1: Setup Intake & DNS Audit',
        details: 'Receive domain list. Audit SPF (~all/-all), DKIM (1024/2048-bit), DMARC (p=none/quarantine/reject), and TLS encryption.'
      },
      {
        name: 'Phase 2: Whitelist Sending Domains',
        details: 'Add sending domains to internal routing whitelist so seed accounts accept incoming messages with positive engagement triggers.'
      },
      {
        name: 'Phase 3: Seed List Allocation & Dispatch',
        details: 'Generate custom seed list (500–5,000 addresses) and deliver secure CSV file to client with ESP import instructions.'
      },
      {
        name: 'Phase 4: Natural Ramp-Up Enforcement',
        details: 'Guide client to spread sending across the day. Prohibit bursting full daily quotas in seconds.'
      },
      {
        name: 'Phase 5: Continuous Monitoring & 10–20% Rotation',
        details: 'Perform weekly bounce checks. Refresh ~10–20% of seed accounts monthly to maintain network vigor and avoid algorithmic fatigue.'
      }
    ],
    items: [
      'Whitelist sending domains in internal system.',
      'Deliver seed list CSV formatted for target ESP.',
      'Verify daily sending spread and natural pacing.',
      'Execute monthly 10–20% seed list rotation.'
    ],
    checklist: [
      'Domains whitelisted in seed engine',
      'Client confirmed seed list import in ESP',
      'Sending schedule throttled across working hours',
      'First 48h Postmaster telemetry monitored'
    ]
  },
  {
    id: 'warmup-reputation-sop',
    title: 'Reputation & Deliverability Guidance SOP',
    department: 'Deliverability',
    module: 'Warmup Services',
    category: 'Deliverability',
    purpose: 'Standard guidelines for natural sending pacing, Google Postmaster interpretation, authentication standards, and list hygiene.',
    prerequisites: ['Active Warmup Campaign', 'Google Postmaster Tools'],
    items: [
      'Maintain strict list hygiene: Seeds amplify good sending signals; they cannot fix unpermissioned or dirty subscriber lists.',
      'Natural sending pace: Avoid sudden volume spikes; spread deliveries evenly across daytime windows.',
      'Authentication compliance: SPF, DKIM, DMARC, TLS in transit, and functional 1-click unsubscribe headers.',
      'Postmaster interpretation: "No data" indicates insufficient Gmail volume, NOT a clean reputation.',
      '48-Hour delay rule: Postmaster telemetry reflects data from 2 days prior; evaluate trends on a 7-day rolling window.'
    ],
    checklist: [
      'SPF, DKIM, DMARC 100% passing in Postmaster',
      'Spam complaint rate below 0.10%',
      'Unsubscribe suppression verified within 24h',
      'Seed list removed immediately upon service termination'
    ]
  },
  {
    id: 'warmup-pricing-scope-sop',
    title: 'Scope, Support Tiers & Pricing SOP',
    department: 'Sales & Onboarding',
    module: 'Warmup Services',
    category: 'Commercial',
    purpose: 'Define exact service boundaries, monthly billing terms, seed-volume calculator rates, and support SLAs.',
    prerequisites: ['Warmup Pricing Matrix', 'Support Tier Table'],
    items: [
      'Pay-and-use monthly billing via mandatory Stripe payment.',
      'Scope includes: Seed provisioning, rotation, whitelisting, strategy & Postmaster guidance (based on package).',
      'Outside scope: Hands-on deliverability execution, campaign management, scaling, infrastructure fixes (referred to Deliverability Services).',
      'Support Tier 1 (<$1,000/mo): Standard email support.',
      'Support Tier 2 ($1,000+/mo): +Plus support via preferred messenger (Slack/Skype/Telegram).',
      'Support Tier 3 ($1,500+/mo): 1 complimentary strategic consultation call + priority messenger.'
    ],
    checklist: [
      'Selected combination verified against pricing table',
      'Support SLA and communication channel confirmed',
      'Stripe recurring billing active',
      'Client agreed to remove seeds if service is stopped'
    ]
  }
]
