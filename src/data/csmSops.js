export const csmSops = [
  {
    id: 'csm-client-onboarding',
    title: 'Client Onboarding Process',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'Head of CSM',
    purpose: 'Standardize the technical, operational, and strategic intake of new client accounts to ensure alignment before campaign operations begin.',
    scope: 'Applies to all newly signed clients entering the Email Marketing organization pipeline.',
    prerequisites: [
      'Signed Service Agreement & SLA',
      'Client Primary Contact & Technical Leads Assigned',
      'Intake Questionnaire Sent to Client'
    ],
    flow: [
      'Client Signup & Contract Signature',
      'Initial Kickoff Meeting',
      'Requirement Gathering',
      'Technical Readiness Check',
      'CSM Handover to Deliverability'
    ],
    procedure: [
      { step: 1, title: 'Kickoff Call Scheduling', role: 'CSM Manager', desc: 'Schedule kickoff meeting within 24 hours of contract execution with key client stakeholders.' },
      { step: 2, title: 'Requirement Intake Collection', role: 'CSM Specialist', desc: 'Collect target verticals, sending domain preferences, seed lists, suppressions, and offer parameters.' },
      { step: 3, title: 'Account Portal & Tool Provisioning', role: 'CSM Ops', desc: 'Setup client directory, shared intake folders, communication channels, and security credentials.' },
      { step: 4, title: 'Deliverability & Ops Pre-flight Review', role: 'CSM Lead', desc: 'Submit client requirements package to Deliverability & Operations teams for initial validation.' }
    ],
    checklist: [
      'Signed contract archived in CRM',
      'Kickoff meeting held & minutes documented',
      'Sending domain requirements gathered',
      'Suppression & unsubscribe files received',
      'Brand guidelines & creative assets uploaded',
      'SLA targets confirmed with client'
    ],
    notes: [
      'Ensure client specifies exact sending frequency expectations during onboarding.',
      'Do not share internal ESP configuration details or API credentials directly with client.'
    ],
    exceptions: [
      'Enterprise high-volume clients require a custom 14-day phased onboarding plan.'
    ],
    commonIssues: [
      { issue: 'Delayed client response on assets', solution: 'Send automated reminder after 48h and notify CSM Account Director if unblocked.' }
    ],
    escalation: ['Client Delay', 'CSM Check', 'Send Follow-up', 'CSM Lead', 'Director Escalation', 'Client Resolution', 'Update SLA Docs'],
    related: ['csm-requirement-collection', 'csm-handover-deliverability'],
    lastUpdated: '2026-08-01',
    version: 'v2.1'
  },
  {
    id: 'csm-requirement-collection',
    title: 'Client Requirement Collection',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'CSM Lead',
    purpose: 'Systematically extract and validate client marketing goals, volume expectations, audience targeting rules, and technical boundaries.',
    scope: 'All active campaigns and client onboarding initiatives.',
    prerequisites: ['Completed Intake Questionnaire', 'Client Brand Guidelines'],
    flow: ['Send Questionnaire', 'Review Client Inputs', 'Validate Feasibility', 'Archive Requirements'],
    procedure: [
      { step: 1, title: 'Dispatch Questionnaire', role: 'CSM', desc: 'Send standardized intake sheet covering vertical, seed lists, sending caps, and compliance specs.' },
      { step: 2, title: 'Technical Feasibility Audit', role: 'CSM Lead', desc: 'Verify client requirements against current ESP capacity and deliverability policies.' },
      { step: 3, title: 'Sign-off Matrix', role: 'CSM Director', desc: 'Secure formal client email approval of the collected requirements.' }
    ],
    checklist: [
      'Volume thresholds defined',
      'Target geographical regions specified',
      'Offer links & tracking requirements documented',
      'Unsubscribe & suppression parameters confirmed'
    ],
    notes: ['Requirements must be locked 72 hours prior to scheduled send dates.'],
    exceptions: ['Flash sales require 24-hour expedited intake workflow.'],
    commonIssues: [{ issue: 'Incomplete targeting criteria', solution: 'Reject requirement form and request mandatory fields.' }],
    escalation: ['Missing Specs', 'Initial Review', 'Request Clarification', 'CSM Team', 'Escalate to Client Lead', 'Resolved Specs', 'Document Intake'],
    related: ['csm-client-onboarding', 'csm-campaign-requirement'],
    lastUpdated: '2026-08-02',
    version: 'v1.8'
  },
  {
    id: 'csm-campaign-requirement',
    title: 'Campaign Requirement Process',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'CSM Specialist',
    purpose: 'Formulate detailed campaign specification briefs for each execution cycle.',
    scope: 'Individual email campaign deployments.',
    prerequisites: ['Approved Master Client Requirement', 'Creative Brief'],
    flow: ['Intake Brief', 'Verify Assets', 'Check Dates & Volume', 'Submit to Ops'],
    procedure: [
      { step: 1, title: 'Compile Campaign Brief', role: 'CSM', desc: 'Document subject line, from name, offer URL, data segment, and launch time window.' },
      { step: 2, title: 'Asset Integrity Verification', role: 'CSM Specialist', desc: 'Check creative HTML file, image hosting links, and offer tracking parameters.' }
    ],
    checklist: ['Campaign target segment confirmed', 'Creative assets linked', 'Send window specified in UTC/EST', 'Offer cap limits recorded'],
    notes: ['Campaign briefs must follow the standard naming convention.'],
    exceptions: ['A/B testing campaigns require 2 distinct creative briefs.'],
    commonIssues: [{ issue: 'Expired offer links', solution: 'Verify destination URL live HTTP status code 200.' }],
    escalation: ['Broken Link', 'URL Check', 'Notify Client', 'CSM Lead', 'Account Director', 'Updated Link', 'Brief Approved'],
    related: ['csm-offer-requirement', 'csm-campaign-request'],
    lastUpdated: '2026-08-05',
    version: 'v2.0'
  },
  {
    id: 'csm-offer-requirement',
    title: 'Offer Requirement Process',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'CSM Lead',
    purpose: 'Validate affiliate/brand offer rules, suppression requirements, payouts, and compliance constraints.',
    scope: 'All email promotions containing monetized or tracked offers.',
    prerequisites: ['Offer Contract', 'Tracking Domain Details'],
    flow: ['Offer Intake', 'Compliance Check', 'Tracking Test', 'Approval'],
    procedure: [
      { step: 1, title: 'Offer Terms Review', role: 'CSM Specialist', desc: 'Verify payout terms, allowed traffic types, suppression file frequency, and caps.' },
      { step: 2, title: 'Compliance Verification', role: 'CSM Lead', desc: 'Confirm CAN-SPAM and GDPR compliance statements on destination pages.' }
    ],
    checklist: ['Allowed email traffic validated', 'Unsubscribe link in offer template present', 'Suppression download frequency noted'],
    notes: ['Offers with strict daily conversions caps must be flagged to Operations.'],
    exceptions: ['CPL/CPA direct offers bypass network middle layers.'],
    commonIssues: [{ issue: 'Suppression link expired', solution: 'Request fresh suppression download endpoint from offer owner.' }],
    escalation: ['Offer Compliance Issue', 'Legal Check', 'Pause Offer', 'CSM Lead', 'VP Operations', 'Offer Resolution', 'Document Status'],
    related: ['csm-campaign-requirement', 'ops-offer-validation'],
    lastUpdated: '2026-07-28',
    version: 'v1.5'
  },
  {
    id: 'csm-client-communication',
    title: 'Client Communication Process',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'Head of CSM',
    purpose: 'Define standard channels, turnaround times, and reporting cadences for client interaction.',
    scope: 'All client-facing communications across CSM team.',
    prerequisites: ['Assigned CSM Account Representative', 'Configured Communication Workspace'],
    flow: ['Inbound Query', 'Acknowledge within SLA', 'Resolve/Escalate', 'Outbound Update'],
    procedure: [
      { step: 1, title: 'Acknowledge Receipt', role: 'CSM', desc: 'Respond to client inquiries within 30 minutes during active business hours.' },
      { step: 2, title: 'Status Update Cadence', role: 'CSM Lead', desc: 'Provide daily campaign deployment digests and weekly performance overviews.' }
    ],
    checklist: ['Acknowledge within 30 min SLA', 'Log ticket in tracking system', 'Send performance summary weekly'],
    notes: ['Never disclose internal server IPs or raw backend log data to clients.'],
    exceptions: ['Emergency client outages trigger immediate phone escalation.'],
    commonIssues: [{ issue: 'Unclear client instructions', solution: 'Request formal clarification via recorded ticket.' }],
    escalation: ['Communication Breakdown', 'SLA Check', 'Management Call', 'CSM Lead', 'Account VP', 'Client Alignment', 'Log Summary'],
    related: ['csm-client-escalation', 'csm-client-onboarding'],
    lastUpdated: '2026-08-08',
    version: 'v2.2'
  },
  {
    id: 'csm-campaign-request',
    title: 'Campaign Request Process',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'CSM Specialist',
    purpose: 'Structure and validate incoming client campaign requests prior to queueing.',
    scope: 'All single and recurring campaign requests.',
    prerequisites: ['Active Client Contract', 'Available Campaign Volume'],
    flow: ['Request Received', 'Validation Check', 'Queue Assignment', 'Handover'],
    procedure: [
      { step: 1, title: 'Log Campaign Request', role: 'CSM', desc: 'Enter request into central workflow portal with timestamp and priority tag.' },
      { step: 2, title: 'Validate Lead Time', role: 'CSM Lead', desc: 'Ensure request meets minimum 24-hour advance submission window.' }
    ],
    checklist: ['Lead time >= 24h verified', 'Target send date/time specified', 'Volume within contract limits'],
    notes: ['Late campaign requests require CSM Lead priority override.'],
    exceptions: ['Breaking news or urgent alerts can use 4-hour rush queue.'],
    commonIssues: [{ issue: 'Short submission notice', solution: 'Apply rush fee protocol if approved by client.' }],
    escalation: ['Rush Request', 'Lead Time Check', 'Assess Ops Capacity', 'CSM Lead', 'Ops Lead', 'Expedited Approval', 'Log Rush'],
    related: ['csm-requirement-validation', 'csm-handover-operations'],
    lastUpdated: '2026-08-10',
    version: 'v2.0'
  },
  {
    id: 'csm-requirement-validation',
    title: 'Requirement Validation Process',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'CSM Lead',
    purpose: 'Ensure client-supplied assets and targeting specs meet technical sending guidelines.',
    scope: 'All incoming creative, list, and offer packages.',
    prerequisites: ['Submitted Campaign Request'],
    flow: ['Asset Inspection', 'Spec Check', 'Validation Pass/Fail', 'Notification'],
    procedure: [
      { step: 1, title: 'Creative & Spec Audit', role: 'CSM Specialist', desc: 'Check HTML syntax, missing image ALT tags, and link syntax.' },
      { step: 2, title: 'Validation Sign-off', role: 'CSM Lead', desc: 'Mark campaign package as Validated and ready for technical handover.' }
    ],
    checklist: ['HTML layout renders properly', 'From Name matches approved list', 'Unsubscribe link functional'],
    notes: ['Failed validations must be returned to client within 2 hours with specific failure reasons.'],
    exceptions: ['Plain-text email campaigns skip HTML audit step.'],
    commonIssues: [{ issue: 'Broken image URLs', solution: 'Notify client to upload images to CDN or host internally.' }],
    escalation: ['Validation Failure', 'Spec Audit', 'Client Notification', 'CSM Lead', 'Account Director', 'Re-submitted Specs', 'Final Pass'],
    related: ['csm-campaign-request', 'csm-handover-operations'],
    lastUpdated: '2026-08-04',
    version: 'v1.9'
  },
  {
    id: 'csm-handover-deliverability',
    title: 'CSM → Deliverability Handover',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'CSM Lead',
    purpose: 'Standardize technical handover of new domains, IPs, and sending profiles to Deliverability.',
    scope: 'New client setups, domain warm-ups, and reputation audits.',
    prerequisites: ['Client Onboarding Form', 'Domain List'],
    flow: ['Compile Handover Package', 'Submit Ticket', 'Deliverability Review', 'Sign-off'],
    procedure: [
      { step: 1, title: 'Assemble Domain Package', role: 'CSM Lead', desc: 'Package domain list, intended target ISPs, estimated initial volumes, and warm-up timelines.' },
      { step: 2, title: 'Deliverability Briefing', role: 'CSM Specialist', desc: 'Conduct 15-minute briefing with Deliverability Lead to review domain specs.' }
    ],
    checklist: ['Domain ownership verified', 'Target ISPs identified', 'Warm-up timeline agreed', 'Ticket logged in JIRA/Portal'],
    notes: ['Never initiate sending on new domains without Deliverability team sign-off.'],
    exceptions: ['Pre-warmed enterprise IP allocations require legacy history review.'],
    commonIssues: [{ issue: 'Missing target ISP details', solution: 'Gather historical list composition data from client.' }],
    escalation: ['Handover Rejection', 'Review Feedback', 'Update Package', 'CSM Lead', 'Deliverability Manager', 'Handover Approval', 'Log Handover'],
    related: ['deliv-domain-authentication', 'deliv-domain-warmup'],
    lastUpdated: '2026-08-06',
    version: 'v2.3'
  },
  {
    id: 'csm-handover-operations',
    title: 'CSM → Operations Handover',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'CSM Lead',
    purpose: 'Transfer fully validated campaign briefs, assets, and scheduling instructions to Campaign Operations.',
    scope: 'All validated campaign requests ready for execution.',
    prerequisites: ['Requirement Validation Pass', 'Deliverability Approval'],
    flow: ['Submit Ticket', 'Ops Intake Check', 'Accept Ticket', 'Queue Campaign'],
    procedure: [
      { step: 1, title: 'Handover Package Submission', role: 'CSM', desc: 'Attach validated creative HTML, suppression lists, schedule instructions, and ESP preferences.' },
      { step: 2, title: 'Ops Intake Confirmation', role: 'CSM Lead', desc: 'Verify Operations team has accepted ticket and assigned execution technician.' }
    ],
    checklist: ['All assets attached', 'Schedule timestamp specified', 'Target ESP specified', 'Handover ticket status = Accepted'],
    notes: ['Handover must occur at least 12 hours prior to scheduled send time.'],
    exceptions: ['Same-day emergency sends require Ops Team Lead verbal confirmation.'],
    commonIssues: [{ issue: 'Unattached asset files', solution: 'Re-attach missing files immediately to avoid queue delays.' }],
    escalation: ['Ops Handover Delay', 'Queue Inspection', 'Ping Ops Lead', 'CSM Lead', 'Head of Ops', 'Campaign Queued', 'Log Handover'],
    related: ['ops-campaign-intake', 'ops-campaign-setup'],
    lastUpdated: '2026-08-07',
    version: 'v2.1'
  },
  {
    id: 'csm-client-escalation',
    title: 'Client Escalation Process',
    department: 'CSM',
    category: 'CSM Processes',
    owner: 'Head of CSM',
    purpose: 'Standardized resolution workflow for client complaints, SLA breaches, or performance drop-offs.',
    scope: 'All client-reported critical issues.',
    prerequisites: ['Escalation Ticket', 'Impact Assessment'],
    flow: ['Issue Logged', 'Severity Triage', 'Action Plan Formulation', 'Client Communication', 'Resolution & Root Cause Analysis'],
    procedure: [
      { step: 1, title: 'Severity Assessment', role: 'CSM Lead', desc: 'Classify issue: Sev 1 (Sending halted), Sev 2 (Deliverability drop), Sev 3 (Minor delay).' },
      { step: 2, title: 'War Room Formation', role: 'Head of CSM', desc: 'Convene CSM, Deliverability, and Ops leads within 15 minutes for Sev 1 issues.' },
      { step: 3, title: 'Root Cause & RCA Report', role: 'CSM', desc: 'Deliver formal RCA document to client within 24 hours of resolution.' }
    ],
    checklist: ['Sev Level assigned', 'Stakeholders notified', 'Action plan communicated to client within 1h', 'RCA document published'],
    notes: ['Maintain transparent, empathetic, and objective tone during escalation management.'],
    exceptions: ['Force majeure events follow specialized Disaster Recovery SOP.'],
    commonIssues: [{ issue: 'Delayed internal diagnosis', solution: 'Provide hourly progress updates to client even if fix is ongoing.' }],
    escalation: ['Client Escalation', 'Initial Check', 'Form War Room', 'Head of CSM', 'VP Operations', 'RCA Delivered', 'Doc Update'],
    related: ['ops-escalation-process', 'deliv-escalation-process'],
    lastUpdated: '2026-08-11',
    version: 'v2.5'
  }
];
