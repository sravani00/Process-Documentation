export const affiliateSops = [
  // Overview
  {
    id: 'aff-overview',
    title: 'Module Overview & Stakeholders',
    department: 'Overview',
    module: 'Affiliate Marketing',
    category: 'Overview',
    purpose: 'Affiliate Marketing is an email marketing model where a third-party product or service is promoted to a target audience through email campaigns, earning revenue on qualifying conversions (CPA, CPL, CPS, RevShare).',
    objective: 'Successfully onboard partners, validate offers, ensure deliverability compliance, configure ESP campaigns, execute QA, and monitor post-send conversions & revenue.',
    stakeholders: [
      { team: 'CSM', role: 'Partner onboarding, offer requirements, campaign requirements, client communication' },
      { team: 'Deliverability', role: 'Offer review, audience review, authentication, reputation, deliverability assessment' },
      { team: 'Operations', role: 'Campaign setup, data, creative, QA, scheduling, launch, post-send monitoring' }
    ],
    items: [
      'Successfully onboard affiliate partners and offers.',
      'Clearly understand campaign requirements & landing page redirects.',
      'Validate the offer before campaign execution.',
      'Ensure appropriate audience and data selection.',
      'Verify email deliverability requirements & domain reputation.',
      'Configure campaigns accurately in the selected ESP.',
      'Validate creative, links, tracking, and personalization.',
      'Complete pre-send QA and seed inbox testing.',
      'Launch campaigns according to approved requirements.',
      'Monitor delivery, engagement, conversions, and revenue.',
      'Identify and resolve campaign issues in a timely manner.'
    ],
    checklist: [
      'CSM onboarding intake form completed',
      'Deliverability risk assessment passed',
      'Operations setup & QA verified',
      'Conversion tracking & subIDs validated'
    ]
  },

  // CSM
  {
    id: 'aff-csm-onboarding',
    title: 'Affiliate Partner Onboarding',
    department: 'CSM',
    module: 'Affiliate Marketing',
    category: 'CSM',
    purpose: 'To collect all required partner, advertiser, offer, and campaign information before the campaign moves to Deliverability and Operations.',
    prerequisites: ['Partner Intake Form', 'Advertiser Business Profile', 'Commission Agreement'],
    steps: [
      {
        name: 'Step 1: Collect Affiliate Partner Information',
        details: 'CSM should collect and document affiliate/advertiser name, company name, network name, partner ID, primary contact name, email, billing/revenue contact, and technical contact.'
      },
      {
        name: 'Step 2: Understand the Advertiser',
        details: 'Obtain a clear understanding of company overview, product category, main benefits, target customer, geographic availability, pricing/promotions, eligibility requirements, and restrictions.'
      },
      {
        name: 'Step 3: Understand the Affiliate Model',
        details: 'Confirm revenue model (CPA, CPL, CPS, RevShare, Registration, Application, Signup), qualifying action, conversion criteria, commission structure, attribution method, and conversion window.'
      },
      {
        name: 'Step 4: Define Campaign Objective',
        details: 'Clearly identify primary campaign goals (Generate leads, sales, registrations, applications, signups, traffic, revenue).'
      }
    ],
    items: [
      'Collect affiliate/advertiser details and primary contact info.',
      'Document advertiser background, benefits, pricing, and geo availability.',
      'Confirm commission structure (CPA/CPL/CPS) and conversion triggers.',
      'Define primary campaign objectives before downstream handoff.'
    ],
    checklist: [
      'Affiliate contact details recorded in CRM tracker',
      'Product category & restrictions documented',
      'Commission model & conversion trigger confirmed',
      'Campaign objective defined'
    ]
  },
  {
    id: 'aff-csm-requirements',
    title: 'Offer & Campaign Requirements',
    department: 'CSM',
    module: 'Affiliate Marketing',
    category: 'CSM',
    purpose: 'To collect complete and accurate campaign information and ensure that all requirements are clearly communicated to downstream teams.',
    prerequisites: ['Offer Spec Brief', 'Landing Page URL', 'Creative HTML File'],
    items: [
      'Collect Offer Information: Offer name, ID, advertiser, description, benefits, promo copy, conversion action, geo availability, start/expiry dates, restrictions.',
      'Collect Landing Page Info: Landing page URL, destination URL, tracking URL, redirect URL, required URL parameters, conversion page details.',
      'Collect Creative Requirements: HTML creative, images, logos, copy, CTA, disclaimers, advertiser branding.',
      'Document Audience Requirements: Target audience, geo targeting, demographics, segments, inclusions, exclusions, suppressions, expected size.',
      'Document Campaign Requirements: Campaign objective, volume, sending frequency, send date/time, time zone, domain specs, ESP specs, tracking & reporting specs.'
    ],
    checklist: [
      'Offer ID & landing page redirect verified',
      'HTML creative file & images collected',
      'Audience size & suppression files received',
      'Send date, time, and timezone confirmed'
    ]
  },
  {
    id: 'aff-csm-handover',
    title: 'CSM Handover to Deliverability',
    department: 'CSM',
    module: 'Affiliate Marketing',
    category: 'CSM',
    purpose: 'Ensure that all required campaign information, creatives, links, and suppressions are 100% complete before moving to Deliverability.',
    prerequisites: ['Completed CSM Intake', 'Validated Creatives & Copy'],
    items: [
      'Perform complete audit of partner and advertiser specs.',
      'Verify that all landing pages, creative files, and suppressions are attached.',
      'Submit formal handover ticket to Deliverability team.'
    ],
    checklist: [
      'Partner details provided',
      'Advertiser details provided',
      'Offer details & Offer ID provided',
      'Conversion criteria confirmed',
      'Landing page provided',
      'Creative provided',
      'Target audience defined',
      'Geographic targeting confirmed',
      'Campaign objective defined',
      'Campaign restrictions documented',
      'Tracking requirements provided',
      'Required disclaimers provided',
      'Campaign timeline confirmed'
    ]
  },

  // Deliverability
  {
    id: 'aff-deliv-review',
    title: 'Offer & Deliverability Review',
    department: 'Deliverability',
    module: 'Affiliate Marketing',
    category: 'Deliverability',
    purpose: 'To evaluate the affiliate offer and campaign from an email deliverability perspective and identify potential risks before campaign execution.',
    prerequisites: ['Completed CSM Handover', 'Deliverability Review Matrix'],
    steps: [
      {
        name: 'Step 1: Offer Review',
        details: 'Review product category, promotional claims, advertiser reputation, landing page, destination URL, tracking domain, and campaign restrictions for delivery risks.'
      },
      {
        name: 'Step 2: Content Review',
        details: 'Review proposed HTML, subject line, sender info, CTA, disclaimers, unsubscribe functionality, link structure, and image-to-text ratio.'
      },
      {
        name: 'Step 3: Landing Page Review',
        details: 'Validate landing page availability, URL accessibility, redirect behavior, domain consistency, tracking parameters, and final destination.'
      },
      {
        name: 'Step 4: Deliverability Decision',
        details: 'Document Decision: Approved | Approved with Conditions | Needs Changes | Escalated for Review.'
      }
    ],
    items: [
      'Evaluate offer claims, advertiser reputation, and tracking domains.',
      'Inspect email HTML, subject lines, unsubscribe link, and disclaimers.',
      'Test destination landing page availability and redirect chain.',
      'Issue formal deliverability decision status.'
    ],
    checklist: [
      'Promotional content free of spam triggers',
      'Unsubscribe link 1-click compliant',
      'Landing page URL redirect verified active',
      'Deliverability decision logged in system'
    ]
  },
  {
    id: 'aff-deliv-audience',
    title: 'Audience & Data Review',
    department: 'Deliverability',
    module: 'Affiliate Marketing',
    category: 'Deliverability',
    purpose: 'Verify that the intended audience, data setup, suppressions, and sending volume are appropriate for the campaign.',
    prerequisites: ['Recipient Email File', 'Master Suppression Database'],
    items: [
      'Audience Review: Review data source, audience type, size, geo targeting, segmentation criteria, and previous campaign history.',
      'Suppression Review: Confirm availability of global suppressions, unsubscribes, advertiser suppressions, campaign exclusions, and internal opt-outs.',
      'Volume Review: Compare Requested Volume vs. Available Audience vs. Approved Sending Volume.'
    ],
    checklist: [
      'Data source opt-in origin verified',
      'Global & advertiser suppression lists applied',
      'Sending volume aligned with domain throttling limits'
    ]
  },
  {
    id: 'aff-deliv-domain',
    title: 'Domain & Authentication Review',
    department: 'Deliverability',
    module: 'Affiliate Marketing',
    category: 'Deliverability',
    purpose: 'Confirm that the sending environment, domain SPF/DKIM/DMARC authentication, and IP reputation are properly configured.',
    prerequisites: ['Sending Domain DNS Record', 'IP Reputation Monitor'],
    items: [
      'Review sending domain, SPF, DKIM, DMARC, tracking domain, Return-Path / Mail From, domain reputation, and IP reputation.',
      'Escalation Process: Operations → Deliverability Review → Issue Identification → Resolution → Validation → Campaign Approval.'
    ],
    checklist: [
      'SPF record passes (~all / -all)',
      'DKIM key aligned with sending domain',
      'DMARC policy verified (none/quarantine/reject)',
      'Domain & IP blacklists clean'
    ]
  },

  // Operations
  {
    id: 'aff-ops-setup',
    title: 'Affiliate Campaign Setup',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'To configure the approved affiliate campaign accurately in the selected ESP according to campaign requirements.',
    prerequisites: ['Deliverability Approval', 'Approved Creative & Copy', 'ESP Admin Access'],
    steps: [
      {
        name: 'Step 1: Campaign Input Validation',
        details: 'Verify available approved offer, offer ID, advertiser details, objective, creative, audience, suppression list, sender details, subject line, landing page, tracking links, domain, ESP, send date/time.'
      },
      {
        name: 'Step 2: Campaign Configuration',
        details: 'Configure campaign name, From name, From email, Reply-to address, subject line, preheader, HTML creative, audience list, suppression list, segmentation, personalization, tracking parameters.'
      },
      {
        name: 'Step 3: Affiliate Tracking Configuration',
        details: 'Verify affiliate tracking URL, tracking parameters, campaign identifiers, offer identifiers, SubID parameters, click tracking, conversion tracking, and redirect behavior.'
      }
    ],
    items: [
      'Validate campaign input materials before ESP configuration.',
      'Configure campaign metadata, sender info, creative, and lists in ESP.',
      'Inject affiliate tracking URLs, SubIDs, and conversion parameters.'
    ],
    checklist: [
      'Campaign metadata configured in ESP',
      'SubID tracking parameters attached',
      'Affiliate link redirects validated'
    ]
  },
  {
    id: 'aff-ops-data',
    title: 'Data Setup',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Prepare and configure the correct audience data for campaign execution.',
    prerequisites: ['Approved Recipient Data File', 'Suppression File'],
    items: [
      '1. Receive approved audience data.',
      '2. Verify data source.',
      '3. Validate record count.',
      '4. Apply required segmentation.',
      '5. Apply suppression files.',
      '6. Apply exclusion lists.',
      '7. Verify campaign-to-data mapping.',
      '8. Upload/import data into selected ESP.',
      '9. Validate final audience count.',
      '10. Record final approved count.'
    ],
    checklist: [
      'Correct data received',
      'Correct audience selected',
      'Data count verified',
      'Suppression applied',
      'Exclusions applied',
      'Segmentation verified',
      'Duplicate handling completed',
      'Final count verified',
      'ESP audience verified'
    ]
  },
  {
    id: 'aff-ops-creative',
    title: 'Creative Setup',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Configure approved affiliate creative, images, sender details, tracking links, and unsubscribe functionality in ESP.',
    prerequisites: ['HTML Template File', 'CDN Image Assets'],
    items: [
      'Configure HTML, images, From name, From email, Reply-to, Subject line, Preheader, CTA, tracking links, personalization, unsubscribe link.',
      'Verify: Correct creative used, correct offer represented, CTA works, links point to destination, tracking parameters present, disclaimers included, unsubscribe functional, personalization fields working.'
    ],
    checklist: [
      'HTML creative loaded without layout breakage',
      'Images hosted on secure HTTPS CDN',
      'Unsubscribe merge tag active',
      'CTA links verified'
    ]
  },
  {
    id: 'aff-ops-qa',
    title: 'Campaign QA',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Identify and resolve campaign configuration issues before scheduling or launching.',
    prerequisites: ['Configured Campaign Draft', 'QA Testing Matrix'],
    items: [
      'Campaign Details QA: Campaign name, advertiser, offer, offer ID, objective.',
      'Sender Details QA: From name, From email, Reply-to.',
      'Content QA: Creative, subject line, preheader, CTA, disclaimers.',
      'Data QA: Audience, data count, suppression, exclusions, segmentation.',
      'Tracking QA: Affiliate URL, tracking parameters, SubID, click tracking, conversion tracking.',
      'Technical QA: HTML rendering (Desktop & Mobile), links, images, personalization, unsubscribe.'
    ],
    checklist: [
      'Desktop & Mobile rendering pass',
      'All links tested & tracking verified',
      'Data counts matched between ESP and source file'
    ]
  },
  {
    id: 'aff-ops-test',
    title: 'Test & Approval',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Validate complete email experience through seed inbox testing before live campaign release.',
    prerequisites: ['Draft Campaign in ESP', 'Seed Box Test Matrix'],
    items: [
      '1. Send test email.',
      '2. Verify inbox delivery.',
      '3. Check email rendering.',
      '4. Check sender information.',
      '5. Check subject line.',
      '6. Click every link.',
      '7. Verify tracking parameters.',
      '8. Verify affiliate tracking.',
      '9. Verify landing page.',
      '10. Test personalization.',
      '11. Test unsubscribe.',
      '12. Complete final QA.',
      '13. Obtain required approval.'
    ],
    checklist: [
      'Seed inbox delivery confirmed in Gmail, Yahoo, Outlook',
      'Click tracking hit logged in affiliate portal',
      'Final sign-off approval received'
    ]
  },
  {
    id: 'aff-ops-scheduling',
    title: 'Campaign Scheduling',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Schedule approved campaign according to agreed campaign requirements.',
    prerequisites: ['Approved Test Pass', 'Final Sign-off Ticket'],
    items: [
      'Verify campaign, audience, final count, sending domain, ESP, send date, send time, time zone, sending volume, frequency, suppression, tracking.',
      'Complete Final Scheduling Checklist before locking queue.'
    ],
    checklist: [
      'Correct campaign selected',
      'Correct audience selected',
      'Final count verified',
      'Sending domain verified',
      'ESP verified',
      'Date verified',
      'Time verified',
      'Time zone verified',
      'Tracking verified',
      'Final approval received'
    ]
  },
  {
    id: 'aff-ops-launch',
    title: 'Campaign Launch',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Release campaign for sending and verify initial dispatch activity.',
    prerequisites: ['Scheduled Campaign Queue'],
    items: [
      '1. Release the campaign for sending.',
      '2. Confirm campaign status.',
      '3. Verify initial sending activity.',
      '4. Monitor delivery.',
      '5. Monitor bounce/deferral activity.',
      '6. Monitor engagement.',
      '7. Monitor tracking.',
      '8. Monitor conversions.'
    ],
    checklist: [
      'Campaign status set to Sending',
      'First 500 emails dispatched successfully',
      'Bounce rate under 1.5%'
    ]
  },
  {
    id: 'aff-ops-monitoring',
    title: 'Post-Launch Monitoring',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Monitor campaign delivery, engagement, affiliate conversions, and resolve unexpected issues.',
    prerequisites: ['Live Campaign ID', 'Analytics Dashboard'],
    items: [
      'Delivery Metrics: Sent, Delivered, Bounced, Deferred, Failed.',
      'Engagement Metrics: Opens, Clicks, Click-through rate, Unsubscribes, Complaints.',
      'Affiliate Metrics: Clicks, Leads, Registrations, Purchases, Applications, Conversions, Conversion rate, Commission, Revenue.',
      'Issue Monitoring: Unexpected bounce increases, delivery problems, tracking failures, incorrect landing page behavior, conversion tracking issues, unexpected volume, reputation concerns.'
    ],
    checklist: [
      'Delivery rate > 98%',
      'Unsubscribe rate < 0.3%',
      'Conversions & revenue tracking active'
    ]
  },
  {
    id: 'aff-ops-completion',
    title: 'Campaign Completion & Reporting',
    department: 'Operations',
    module: 'Affiliate Marketing',
    category: 'Operations',
    purpose: 'Document final volume, delivery, engagement, conversions, revenue, and share reporting with stakeholders.',
    prerequisites: ['Completed Campaign Dispatch'],
    items: [
      'Confirm final sending status.',
      'Record final volume, delivery results, engagement results, conversion results, revenue/commission.',
      'Document significant issues and corrective actions.',
      'Share required reporting deck with stakeholders.'
    ],
    checklist: [
      'Final campaign report compiled',
      'Revenue & commission reconciled',
      'Stakeholder report delivered'
    ]
  }
];

export const consultingSops = [
  // Overview
  {
    id: 'con-overview',
    title: 'Module Overview & Stakeholders',
    department: 'Overview',
    module: 'Consulting',
    category: 'Overview',
    purpose: 'Consulting Marketing is the process of promoting professional consulting expertise, advisory services, solutions, or business capabilities through email marketing to generate qualified leads, consultation requests, or discovery calls.',
    objective: 'Successfully onboard consulting clients, understand service value propositions, define Ideal Customer Profiles (ICP), validate deliverability compliance, configure campaigns, and track qualified leads & ROI.',
    stakeholders: [
      { team: 'CSM', role: 'Client onboarding, service requirements, campaign objectives, audience requirements, client communication' },
      { team: 'Deliverability', role: 'Audience review, data quality, authentication, reputation, deliverability assessment' },
      { team: 'Operations', role: 'Campaign setup, data, creative, QA, scheduling, launch, monitoring, lead tracking, reporting' }
    ],
    items: [
      'Successfully onboard consulting clients and services.',
      'Understand the consulting offering and value proposition.',
      'Define the target audience and Ideal Customer Profile (ICP).',
      'Establish clear campaign and conversion objectives.',
      'Validate audience and data requirements.',
      'Review deliverability and sending requirements.',
      'Configure campaigns accurately in the selected ESP.',
      'Validate creative, links, forms, CTAs, and tracking.',
      'Complete pre-send QA and testing.',
      'Launch campaigns according to approved requirements.',
      'Monitor engagement and lead-generation performance.',
      'Track qualified leads and consultation requests.',
      'Measure campaign effectiveness and ROI.'
    ],
    checklist: [
      'Consulting client onboarding intake complete',
      'ICP definition & target criteria approved',
      'Deliverability & domain SPF/DKIM/DMARC 100% aligned',
      'Lead routing rules established in CRM'
    ]
  },

  // CSM
  {
    id: 'con-csm-onboarding',
    title: 'Consulting Client Onboarding',
    department: 'CSM',
    module: 'Consulting',
    category: 'CSM',
    purpose: 'To collect all required client, company, consulting service, audience, and campaign information before the campaign moves to Deliverability and Operations.',
    prerequisites: ['Client Intake Brief', 'Consulting SLA Agreement'],
    steps: [
      {
        name: 'Step 1: Collect Client Information',
        details: 'Collect company name, website, primary contact, email, business info, service owner, campaign owner, sales contact, and communication contacts.'
      },
      {
        name: 'Step 2: Understand the Consulting Business',
        details: 'Document company overview, consulting specialization, services offered, key areas of expertise, industry focus, geo coverage, target business size, differentiators, and value proposition.'
      },
      {
        name: 'Step 3: Understand the Consulting Service',
        details: 'Document specific services (Business, Tech, Financial, Marketing, Management, Strategy, Advisory) including service name, description, benefits, target customer, problem addressed, and expected outcome.'
      },
      {
        name: 'Step 4: Define Campaign Objective',
        details: 'Clearly identify desired conversion actions (Generate qualified leads, book consultations, schedule discovery calls, generate inquiries, request quotes, submit contact forms).'
      }
    ],
    items: [
      'Collect client contact details and company profile.',
      'Document consulting specialization, expertise, and target business size.',
      'Define specific consulting service benefits and problem addressed.',
      'Establish primary campaign conversion objective before execution.'
    ],
    checklist: [
      'Client company profile recorded in CRM',
      'Consulting specialization documented',
      'Target business size & ICP criteria defined',
      'Campaign conversion objective approved'
    ]
  },
  {
    id: 'con-csm-requirements',
    title: 'Service & Campaign Requirements',
    department: 'CSM',
    module: 'Consulting',
    category: 'CSM',
    purpose: 'To collect all campaign requirements necessary to promote the consulting service accurately and effectively.',
    prerequisites: ['Service Specs Brief', 'Booking Calendar Link / Form URL'],
    items: [
      'Service Information: Service name, description, key benefits, value proposition, target industries, company types, geo targeting, eligibility, restrictions.',
      'Ideal Customer Profile (ICP): Industry, company size, job title, seniority, geo location, business needs, pain points, buying intent, decision-makers.',
      'Conversion Requirements: CTA (Book a Call, Schedule Consultation, Request Quote, Submit Inquiry), CTA destination URLs.',
      'Landing Page & Form Info: Landing page URL, consultation booking URL, contact form URL, lead form, calendar link, tracking URL, redirect URL, tracking parameters.',
      'Campaign Requirements & Restrictions: Objective, target audience, ICP, volume, send frequency, send date/time, timezone, domain/ESP specs, messaging restrictions, branding, claims, client approval rules.'
    ],
    checklist: [
      'ICP definition & target job titles documented',
      'Booking calendar link & CTA destination tested',
      'Landing page URL & form parameters verified',
      'Client approval rules & restrictions recorded'
    ]
  },
  {
    id: 'con-csm-handover',
    title: 'CSM Handover to Deliverability',
    department: 'CSM',
    module: 'Consulting',
    category: 'CSM',
    purpose: 'Verify that all required client, service, audience, ICP, CTA, and creative specifications are 100% complete before moving to Deliverability.',
    prerequisites: ['Completed Consulting Intake', 'Approved CTA & Copy Brief'],
    items: [
      'Audit all client and service requirements for completeness.',
      'Ensure landing pages, booking forms, and ICP criteria are verified.',
      'Issue formal handover ticket to Deliverability team.'
    ],
    checklist: [
      'Client details provided',
      'Company information provided',
      'Consulting service defined',
      'Service value proposition documented',
      'Target industry defined',
      'ICP defined',
      'Target audience defined',
      'Campaign objective defined',
      'CTA defined',
      'Landing page/form provided',
      'Creative requirements provided',
      'Campaign restrictions documented',
      'Tracking requirements provided',
      'Campaign timeline confirmed'
    ]
  },

  // Deliverability
  {
    id: 'con-deliv-review',
    title: 'Consulting Offer & Deliverability Review',
    department: 'Deliverability',
    module: 'Consulting',
    category: 'Deliverability',
    purpose: 'To review the consulting service, campaign content, destination URLs, and sending environment from a deliverability perspective before campaign execution.',
    prerequisites: ['Completed CSM Handover', 'B2B Spam Check Tool'],
    steps: [
      {
        name: 'Step 1: Service Review',
        details: 'Review consulting service, industry, target audience, promotional claims, value proposition, landing page, booking form, destination URL for reputation risks.'
      },
      {
        name: 'Step 2: Content Review',
        details: 'Review subject line, email copy, sender info, CTA, promotional language, claims, links, disclaimers, and 1-click unsubscribe functionality.'
      },
      {
        name: 'Step 3: Landing Page Review',
        details: 'Validate landing page availability, booking page, contact form, URL accessibility, redirect behavior, domain consistency, and tracking parameters.'
      }
    ],
    items: [
      'Evaluate consulting service value proposition for B2B compliance.',
      'Inspect subject line, From Name, and B2B spam trigger keywords.',
      'Validate booking calendar link and landing page availability.'
    ],
    checklist: [
      'B2B email copy free of spam trigger phrases',
      'Sender From Name & physical address verified',
      'Booking form URL accessible without redirects',
      'Deliverability approval status logged'
    ]
  },
  {
    id: 'con-deliv-audience',
    title: 'Audience & Data Review',
    department: 'Deliverability',
    module: 'Consulting',
    category: 'Deliverability',
    purpose: 'Ensure that the selected audience is relevant to the consulting service, aligns with the defined ICP, and is clean for campaign deployment.',
    prerequisites: ['Target B2B Contact List', 'Suppression File'],
    items: [
      'Audience Review: Review data source, audience type, industry, job roles, seniority, geo targeting, company size, segmentation, audience size.',
      'ICP Validation: Confirm audience aligns with defined ICP (e.g. B2B Tech companies 100-1,000 employees, C-level/VP decision makers).',
      'Suppression Review: Confirm global suppressions, unsubscribes, client suppressions, campaign exclusions, internal opt-outs, and previous-contact exclusions.'
    ],
    checklist: [
      'B2B contacts verified active & deliverable',
      'Job titles match approved ICP definition',
      'Global & client suppression files applied'
    ]
  },
  {
    id: 'con-deliv-domain',
    title: 'Domain & Authentication Review',
    department: 'Deliverability',
    module: 'Consulting',
    category: 'Deliverability',
    purpose: 'Ensure that the sending domain SPF, DKIM, DMARC, Return-Path, and IP reputation are 100% properly configured.',
    prerequisites: ['DNS Control Access', 'Domain Reputation Monitor'],
    items: [
      'Review sending domain, SPF, DKIM, DMARC, tracking domain, Return-Path / Mail From, domain reputation, and IP reputation.',
      'Escalation Flow: Issue Identified → Deliverability Review → Root Cause Identification → Required Action → Validation → Approval → Operations.'
    ],
    checklist: [
      'SPF record passes (~all / -all)',
      'DKIM key aligned with sending domain',
      'DMARC policy active (none/quarantine/reject)',
      'Domain & IP blacklists clean'
    ]
  },

  // Operations
  {
    id: 'con-ops-validation',
    title: 'Consulting Campaign Input Validation',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Verify that all approved campaign requirements, assets, landing pages, and tracking parameters are available before campaign setup.',
    prerequisites: ['Deliverability Approval', 'Creative HTML & Copy Brief'],
    items: [
      'Verify: Approved service info, objective, target audience, ICP, creative, data, suppression lists, sender info, subject line, CTA, landing page, booking/contact form, tracking, sending domain, ESP, send date/time.',
      'Operations should not begin final setup if critical inputs are missing.'
    ],
    checklist: [
      'Service specs & CTA destination verified',
      'Data file & suppression list attached',
      'Sending domain & ESP route active'
    ]
  },
  {
    id: 'con-ops-data',
    title: 'Data & Audience Setup',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Configure the correct audience and ensure that the campaign reaches the intended target ICP.',
    prerequisites: ['Approved Contact List', 'Suppression File'],
    items: [
      '1. Receive approved audience data.',
      '2. Verify data source.',
      '3. Review audience criteria.',
      '4. Validate audience count.',
      '5. Apply segmentation.',
      '6. Apply suppression lists.',
      '7. Apply exclusions.',
      '8. Verify ICP alignment.',
      '9. Upload/import data into ESP.',
      '10. Validate final audience count.',
      '11. Record approved count.'
    ],
    checklist: [
      'Correct audience received',
      'Audience criteria verified',
      'ICP alignment checked',
      'Data count verified',
      'Suppression applied',
      'Exclusions applied',
      'Segmentation verified',
      'Final count verified',
      'ESP audience verified'
    ]
  },
  {
    id: 'con-ops-creative',
    title: 'Creative & Campaign Setup',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Configure consulting campaign according to approved messaging, CTAs, sender details, and value proposition.',
    prerequisites: ['HTML Template', 'CTA Booking Link'],
    items: [
      'Configure campaign name, From name, From email, Reply-to, subject line, preheader, HTML creative, CTA, personalization, tracking, landing page, consultation/booking URL, contact form URL.',
      'Messaging Validation: Ensure email clearly communicates who the consulting company is, what service is offered, problem addressed, why recipient should care, value proposition, desired action, and clear CTA.'
    ],
    checklist: [
      'From Name & From Email configured',
      'Consulting value proposition clear in preview text',
      'CTA link points to calendar/form URL',
      'Personalization tags tested'
    ]
  },
  {
    id: 'con-ops-cta-validation',
    title: 'CTA, Link & Form Validation',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Ensure every conversion path works correctly from Email CTA → Landing Page → Booking Form → Lead Submission → CRM Routing.',
    prerequisites: ['Live Booking URL', 'Test Form Input'],
    items: [
      'Test CTA links, landing pages, booking links, consultation forms, contact forms, calendar links, tracking parameters, and redirects.',
      'Verify conversion path: Email CTA → Landing Page → Consultation/Contact Form → Lead Submission → Lead Tracking → Sales/Consulting Team.'
    ],
    checklist: [
      'Email CTA click opens landing page',
      'Booking calendar link opens correct date grid',
      'Form submission test trigger verified'
    ]
  },
  {
    id: 'con-ops-qa',
    title: 'Campaign QA',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Identify and resolve campaign configuration issues before scheduling.',
    prerequisites: ['Configured ESP Campaign Draft', 'QA Matrix'],
    items: [
      'Campaign Details QA: Campaign name, client, service, objective.',
      'Sender Details QA: From name, From email, Reply-to.',
      'Content QA: Creative, subject line, preheader, service description, value proposition, CTA.',
      'Data QA: Audience, segment, data count, suppression, exclusions.',
      'Links QA: CTA link, landing page, booking link, contact form, tracking, redirects.',
      'Technical QA: HTML rendering (Mobile/Desktop), images, personalization, unsubscribe, tracking.'
    ],
    checklist: [
      'Mobile & Desktop layout rendering verified',
      'All CTAs and booking links functional',
      'Data counts matched between ESP and source file'
    ]
  },
  {
    id: 'con-ops-test',
    title: 'Test & Approval',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Validate complete email and lead-generation journey before live deployment.',
    prerequisites: ['Draft Campaign in ESP', 'Seed Box Test Matrix'],
    items: [
      '1. Send test email.',
      '2. Verify inbox delivery.',
      '3. Check rendering.',
      '4. Verify sender details.',
      '5. Verify subject line.',
      '6. Click all links.',
      '7. Test CTA.',
      '8. Test landing page.',
      '9. Test booking/contact form.',
      '10. Verify tracking.',
      '11. Test personalization.',
      '12. Test unsubscribe.',
      '13. Complete final QA.',
      '14. Obtain required approval.'
    ],
    checklist: [
      'Seed box delivery confirmed in B2B inboxes',
      'Booking form submission test pass',
      'Final sign-off approval received'
    ]
  },
  {
    id: 'con-ops-scheduling',
    title: 'Campaign Scheduling',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Schedule approved campaign according to agreed campaign plan.',
    prerequisites: ['Approved Test Pass', 'Client Approval Sign-off'],
    items: [
      'Verify campaign, audience, final audience count, sending domain, ESP, send date, send time, time zone, sending volume, suppression, tracking, final approval.',
      'Complete Final Scheduling Checklist before queue locking.'
    ],
    checklist: [
      'Campaign verified',
      'Audience verified',
      'Final count verified',
      'Domain verified',
      'ESP verified',
      'Date verified',
      'Time verified',
      'Time zone verified',
      'CTA verified',
      'Tracking verified',
      'Final approval received'
    ]
  },
  {
    id: 'con-ops-launch',
    title: 'Campaign Launch',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Release campaign for sending and monitor initial dispatch activity.',
    prerequisites: ['Scheduled Campaign Queue'],
    items: [
      '1. Release the campaign for sending.',
      '2. Confirm campaign status.',
      '3. Verify initial sending activity.',
      '4. Monitor delivery.',
      '5. Monitor bounces and deferrals.',
      '6. Monitor engagement.',
      '7. Monitor CTA clicks.',
      '8. Monitor landing-page activity.',
      '9. Monitor lead submissions.'
    ],
    checklist: [
      'Campaign status set to Sending',
      'Initial dispatch delivery confirmed',
      'CTA clicks & landing page hits active'
    ]
  },
  {
    id: 'con-ops-monitoring',
    title: 'Post-Launch Monitoring',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Monitor delivery, engagement, lead generation, and business performance metrics.',
    prerequisites: ['Live Campaign ID', 'CRM Lead Tracker'],
    items: [
      'Delivery Metrics: Sent, Delivered, Bounced, Deferred, Failed.',
      'Engagement Metrics: Opens, Clicks, Click-through rate, Unsubscribes, Complaints.',
      'Lead Generation Metrics: Landing-page visits, Form submissions, Consultation requests, Discovery calls, Qualified leads, Lead-to-opportunity conversion, Conversion rate.',
      'Business Performance: Qualified leads, Consultation bookings, Opportunities generated, Revenue generated, Campaign ROI.'
    ],
    checklist: [
      'Delivery rate > 98%',
      'Form submission rate tracked in analytics',
      'Qualified leads synced to CRM'
    ]
  },
  {
    id: 'con-ops-lead-tracking',
    title: 'Lead Tracking & Follow-up',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Ensure that leads generated from the email campaign are captured, tracked, and routed to the appropriate sales/consulting team.',
    prerequisites: ['CRM Integration', 'Automated Lead Routing Rules'],
    items: [
      'Lead Management Pipeline: Email Campaign → Recipient Click → Landing Page → Form/Booking → Lead Generated → Lead Qualification → Sales/Consulting Team → Follow-up → Opportunity → Conversion.',
      'Track Lead Records: Lead name, Company, Email, Lead source, Campaign, Service requested, Lead date, Lead status, Qualification status, Assigned owner, Follow-up status, Conversion status.'
    ],
    checklist: [
      'Leads automatically synced to CRM',
      'Automated email notification sent to sales team',
      'Lead qualification status updated'
    ]
  },
  {
    id: 'con-ops-completion',
    title: 'Campaign Completion & Reporting',
    department: 'Operations',
    module: 'Consulting',
    category: 'Operations',
    purpose: 'Document final performance, leads generated, consultation requests, conversions, campaign ROI, and share report with stakeholders.',
    prerequisites: ['Completed Campaign Dispatch'],
    items: [
      'Confirm final sending status, volume, delivery performance, engagement, CTA performance, leads generated, consultation requests, qualified leads, conversions, and campaign ROI.',
      'Document significant issues and corrective actions.',
      'Share required reporting deck with stakeholders.'
    ],
    checklist: [
      'Final campaign report compiled',
      'Lead generation & ROI metrics reconciled',
      'Stakeholder report delivered'
    ]
  }
];

import { warmupSops } from './warmupSops';

export const modulesList = [
  {
    id: 'affiliate-marketing',
    title: 'Affiliate Marketing',
    name: 'Affiliate Marketing',
    icon: 'Share2',
    departments: [
      { name: 'Overview', sops: affiliateSops.filter(s => s.department === 'Overview') },
      { name: 'CSM', sops: affiliateSops.filter(s => s.department === 'CSM') },
      { name: 'Deliverability', sops: affiliateSops.filter(s => s.department === 'Deliverability') },
      { name: 'Operations', sops: affiliateSops.filter(s => s.department === 'Operations') }
    ]
  },
  {
    id: 'consulting',
    title: 'Consulting Marketing',
    name: 'Consulting Marketing',
    icon: 'Briefcase',
    departments: [
      { name: 'Overview', sops: consultingSops.filter(s => s.department === 'Overview') },
      { name: 'CSM', sops: consultingSops.filter(s => s.department === 'CSM') },
      { name: 'Deliverability', sops: consultingSops.filter(s => s.department === 'Deliverability') },
      { name: 'Operations', sops: consultingSops.filter(s => s.department === 'Operations') }
    ]
  },
  {
    id: 'warmup-services',
    title: 'Warmup Services (IW Process)',
    name: 'Warmup Services',
    icon: 'Flame',
    departments: [
      { name: 'Overview', sops: warmupSops.filter(s => s.department === 'Overview') },
      { name: 'Sales & Onboarding', sops: warmupSops.filter(s => s.department === 'Sales & Onboarding') },
      { name: 'Operations', sops: warmupSops.filter(s => s.department === 'Operations') },
      { name: 'Deliverability', sops: warmupSops.filter(s => s.department === 'Deliverability') }
    ]
  }
];

export const allSops = [...affiliateSops, ...consultingSops, ...warmupSops];
export const categoriesMap = modulesList;
export const modulesData = modulesList;

export function getAllSops() {
  return [...affiliateSops, ...consultingSops, ...warmupSops];
}

export const sopsList = getAllSops();

export function getSopById(sopId) {
  const all = getAllSops();
  return all.find(s => s.id === sopId) || all[0];
}

export function getModuleById(id) {
  return modulesList.find(m => m.id === id || m.id.includes(id)) || modulesList[0];
}
