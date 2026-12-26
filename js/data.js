/* ==========================================================================
   HERO ACADEMY USA — SAMPLE DATA & CURRICULUM STORE
   Prototype educational data (no backend required)
   ========================================================================== */

window.HERO_DATA = {
  student: {
    name: "Marcus Vance",
    initials: "MV",
    cohort: "Autumn Stewardship Cohort",
    track: "Business Credit & Funding Readiness",
    streakDays: 6,
    weeklyGoalHours: 4.5,
    completedHours: 3.25,
    scriptureOfWeek: {
      ref: "Proverbs 21:5",
      text: "The plans of the diligent lead surely to abundance, but everyone who is hasty comes only to poverty."
    }
  },

  courses: [
    {
      id: "credit-stewardship-101",
      title: "Biblical Stewardship & Personal Credit Foundations",
      track: "Personal Credit Foundations",
      level: "Foundational",
      duration: "4h 20m",
      modulesCount: 4,
      lessonsCount: 16,
      instructor: "Dr. Evelyn Brooks",
      instructorTitle: "Director of Financial Stewardship",
      image: "assets/images/hero-study.jpg",
      progress: 75,
      enrolled: true,
      featured: false,
      summary: "Understand how consumer credit reporting works, how payment history and utilization are evaluated, and how to build disciplined household financial habits rooted in stewardship.",
      outcomes: [
        "Interpret all three major consumer credit bureau reports accurately",
        "Apply structured budgeting and utilization-awareness habits",
        "Identify and dispute factual reporting inaccuracies through official channels",
        "Establish a faith-centered household debt-reduction rhythm"
      ],
      modules: [
        {
          id: "m1",
          title: "Module 1: Principles of Faithful Stewardship",
          duration: "55m",
          lessons: [
            { id: "l1", title: "Stewardship vs. Ownership Mindset", duration: "12:40", type: "Video", completed: true },
            { id: "l2", title: "Anatomy of a Consumer Credit Report", duration: "16:15", type: "Video", completed: true },
            { id: "l3", title: "Reading Equifax, Experian & TransUnion Files", duration: "14:50", type: "Video", completed: true },
            { id: "l4", title: "Weekly Household Audit Worksheet", duration: "11:15", type: "Workbook", completed: true }
          ]
        },
        {
          id: "m2",
          title: "Module 2: Payment History & Utilization Mechanics",
          duration: "1h 10m",
          lessons: [
            { id: "l5", title: "Why Payment Timing & Statement Dates Matter", duration: "18:20", type: "Video", completed: true },
            { id: "l6", title: "Understanding Revolving Utilization Ratios", duration: "19:05", type: "Video", completed: true },
            { id: "l7", title: "Credit Mix, Age & Inquiry Discipline", duration: "17:30", type: "Video", completed: false },
            { id: "l8", title: "Case Study: Reorganizing Revolving Balances", duration: "15:05", type: "Case Study", completed: false }
          ]
        },
        {
          id: "m3",
          title: "Module 3: Accuracy Verification & Dispute Ethics",
          duration: "1h 05m",
          lessons: [
            { id: "l9", title: "Documenting Factual Reporting Errors", duration: "21:10", type: "Video", completed: false },
            { id: "l10", title: "Writing Clear, Honest Verification Letters", duration: "18:45", type: "Template", completed: false },
            { id: "l11", title: "Tracking Bureau Responses Responsibly", duration: "25:05", type: "Video", completed: false }
          ]
        }
      ]
    },
    {
      id: "business-credit-architecture",
      title: "Business Credit Architecture & Entity Compliance",
      track: "Business Credit Architecture",
      level: "Intermediate",
      duration: "6h 15m",
      modulesCount: 5,
      lessonsCount: 22,
      instructor: "David Sterling, CPA",
      instructorTitle: "Senior Business Credit Advisor",
      image: "assets/images/live-workshop.jpg",
      progress: 45,
      enrolled: true,
      featured: true,
      summary: "Establish a compliant business entity, separate personal and commercial finances, register with commercial bureaus (D&B, Experian Business, Equifax Business), and build vendor trade lines responsibly.",
      outcomes: [
        "Verify 14-point lender compliance across Secretary of State, IRS, and directory listings",
        "Establish a dedicated business banking and accounting foundation",
        "Navigate D-U-N-S, PAYDEX, and commercial bureau profiles",
        "Sequence Net-30 vendor accounts responsibly with clear cash-flow discipline"
      ],
      modules: [
        {
          id: "bm1",
          title: "Module 1: Entity Formation & Lender Compliance",
          duration: "1h 15m",
          lessons: [
            { id: "bl1", title: "LLC vs. S-Corp Structural Considerations", duration: "19:30", type: "Video", completed: true },
            { id: "bl2", title: "The 14-Point Business Credibility Checklist", duration: "22:10", type: "Video", completed: true },
            { id: "bl3", title: "EIN, NAICS Codes & High-Risk Classification Awareness", duration: "16:45", type: "Video", completed: true },
            { id: "bl4", title: "Business Banking & Bookkeeping Separation", duration: "16:35", type: "Workbook", completed: true }
          ]
        },
        {
          id: "bm2",
          title: "Module 2: Commercial Credit Bureaus & Profiles",
          duration: "1h 25m",
          lessons: [
            { id: "bl5", title: "Dun & Bradstreet D-U-N-S & PAYDEX Explained", duration: "24:15", type: "Video", completed: true },
            { id: "bl6", title: "Experian Intelliscore & Equifax Business", duration: "20:40", type: "Video", completed: false },
            { id: "bl7", title: "Auditing Your Commercial Profile for Consistency", duration: "18:50", type: "Video", completed: false },
            { id: "bl8", title: "Tier 1 Net-30 Vendor Account Strategy", duration: "21:15", type: "Case Study", completed: false }
          ]
        },
        {
          id: "bm3",
          title: "Module 3: Scaling to Revolving Commercial Accounts",
          duration: "1h 35m",
          lessons: [
            { id: "bl9", title: "Evaluating Store & Fleet Credit Responsibly", duration: "23:10", type: "Video", completed: false },
            { id: "bl10", title: "Cash-Flow Guardrails Before Taking Credit", duration: "19:45", type: "Video", completed: false },
            { id: "bl11", title: "Preparing Financial Statements for Underwriting", duration: "26:30", type: "Template", completed: false }
          ]
        }
      ]
    },
    {
      id: "funding-readiness-mastery",
      title: "Funding Readiness & Underwriting Preparation",
      track: "Funding Readiness",
      level: "Advanced",
      duration: "5h 40m",
      modulesCount: 4,
      lessonsCount: 18,
      instructor: "Rachelle Bennett",
      instructorTitle: "Former Commercial Underwriter",
      image: "assets/images/mentor-session.jpg",
      progress: 15,
      enrolled: true,
      featured: false,
      summary: "Learn how banks, credit unions, and SBA lenders evaluate applications—covering DSCR, bank statement health, documentation packages, and prudent capital allocation.",
      outcomes: [
        "Assemble a lender-ready business documentation & financial package",
        "Calculate Debt Service Coverage Ratio (DSCR) and cash-flow buffers",
        "Evaluate SBA, community bank, and line-of-credit options objectively",
        "Avoid predatory lending structures and high-factor merchant cash advances"
      ],
      modules: [
        {
          id: "fm1",
          title: "Module 1: Inside the Underwriter's Desk",
          duration: "1h 20m",
          lessons: [
            { id: "fl1", title: "The Five C's of Commercial Credit", duration: "21:00", type: "Video", completed: true },
            { id: "fl2", title: "Average Daily Balance & Bank Statement Hygiene", duration: "24:30", type: "Video", completed: false },
            { id: "fl3", title: "Calculating DSCR & Operating Margin", duration: "19:40", type: "Workbook", completed: false }
          ]
        }
      ]
    },
    {
      id: "faith-leadership-enterprise",
      title: "Kingdom Enterprise: Ethics, Contracts & Cash Flow",
      track: "Faith & Stewardship",
      level: "All Levels",
      duration: "3h 10m",
      modulesCount: 3,
      lessonsCount: 12,
      instructor: "Pastor Samuel Okafor",
      instructorTitle: "Academy Chaplain & Business Mentor",
      image: "assets/images/hero-study.jpg",
      progress: 0,
      enrolled: false,
      featured: false,
      summary: "Integrate integrity, generosity, and disciplined cash-flow governance into your growing enterprise while navigating vendor contracts and team growth.",
      outcomes: [
        "Draft a values-driven business stewardship charter",
        "Establish reserve funds and tithe/generosity accounting",
        "Navigate commercial contracts with clarity and fairness"
      ],
      modules: [
        {
          id: "km1",
          title: "Module 1: Integrity in Commerce",
          duration: "1h 05m",
          lessons: [
            { id: "kl1", title: "Honest Scales & Transparent Financials", duration: "18:10", type: "Video", completed: false },
            { id: "kl2", title: "Building Operating Reserves Before Expansion", duration: "22:00", type: "Video", completed: false }
          ]
        }
      ]
    },
    {
      id: "sba-7a-readiness-lab",
      title: "SBA & Community Bank Relationship Lab",
      track: "Funding Readiness",
      level: "Advanced",
      duration: "3h 45m",
      modulesCount: 3,
      lessonsCount: 11,
      instructor: "Rachelle Bennett",
      instructorTitle: "Former Commercial Underwriter",
      image: "assets/images/live-workshop.jpg",
      progress: 0,
      enrolled: false,
      featured: false,
      summary: "A practical, step-by-step walkthrough of preparing personal financial statements (SBA Form 413), business projections, and relationship-banking conversations.",
      outcomes: [
        "Complete a sample SBA Form 413 Personal Financial Statement",
        "Prepare a 12-month cash-flow projection that withstands review",
        "Structure an introductory meeting with a local commercial banker"
      ],
      modules: [
        {
          id: "sm1",
          title: "Module 1: Documentation & Projections",
          duration: "1h 15m",
          lessons: [
            { id: "sl1", title: "Demystifying SBA Form 413", duration: "25:00", type: "Video", completed: false }
          ]
        }
      ]
    },
    {
      id: "vendor-trade-line-clinic",
      title: "Commercial Trade Lines & Bookkeeping Clinic",
      track: "Business Credit Architecture",
      level: "Intermediate",
      duration: "2h 50m",
      modulesCount: 3,
      lessonsCount: 10,
      instructor: "David Sterling, CPA",
      instructorTitle: "Senior Business Credit Advisor",
      image: "assets/images/mentor-session.jpg",
      progress: 0,
      enrolled: false,
      featured: false,
      summary: "Hands-on clinic covering QuickBooks/Xero chart-of-accounts setup, reconciling Net-30 invoices, and maintaining clean commercial payment histories.",
      outcomes: [
        "Configure a lender-friendly chart of accounts",
        "Track Net-30 payment cycles without late fees",
        "Reconcile monthly P&L and Balance Sheet statements"
      ],
      modules: [
        {
          id: "vm1",
          title: "Module 1: Clean Books, Clear Decisions",
          duration: "55m",
          lessons: [
            { id: "vl1", title: "Chart of Accounts for Service & Retail Businesses", duration: "20:15", type: "Video", completed: false }
          ]
        }
      ]
    }
  ],

  liveSessions: [
    {
      id: "live-1",
      title: "Commercial Underwriting Q&A: What Banks Look for in Q1",
      host: "Rachelle Bennett",
      hostRole: "Former Commercial Underwriter",
      date: "2026-12-17",
      dateLabel: "Thu, Dec 17",
      time: "7:00 PM EST",
      duration: "75 min",
      category: "Live Coaching",
      status: "upcoming",
      featured: true,
      rsvpCount: 142,
      image: "assets/images/live-workshop.jpg",
      description: "Bring your anonymized financial readiness questions. We will walk through real bank-statement hygiene patterns, DSCR calculations, and how to prepare for a commercial banker introduction."
    },
    {
      id: "live-2",
      title: "Morning Prayer & Stewardship Accountability Circle",
      host: "Pastor Samuel Okafor",
      hostRole: "Academy Chaplain",
      date: "2026-12-18",
      dateLabel: "Fri, Dec 18",
      time: "8:00 AM EST",
      duration: "45 min",
      category: "Prayer & Stewardship",
      status: "upcoming",
      featured: false,
      rsvpCount: 89,
      image: "assets/images/hero-study.jpg",
      description: "A calm, encouraging start to your Friday—scripture meditation on diligence, prayer for business owners, and weekly goal check-ins."
    },
    {
      id: "live-3",
      title: "14-Point Business Compliance Audit Workshop",
      host: "David Sterling, CPA",
      hostRole: "Senior Business Credit Advisor",
      date: "2026-12-21",
      dateLabel: "Mon, Dec 21",
      time: "6:30 PM EST",
      duration: "90 min",
      category: "Q&A Office Hours",
      status: "upcoming",
      featured: false,
      rsvpCount: 118,
      image: "assets/images/mentor-session.jpg",
      description: "Live walkthrough of Secretary of State records, EIN verification letters, business phone directories, and commercial bureau consistency."
    },
    {
      id: "live-4",
      title: "Personal Credit Report Reading Clinic",
      host: "Dr. Evelyn Brooks",
      hostRole: "Director of Financial Stewardship",
      date: "2026-12-23",
      dateLabel: "Wed, Dec 23",
      time: "7:30 PM EST",
      duration: "60 min",
      category: "Live Coaching",
      status: "upcoming",
      featured: false,
      rsvpCount: 96,
      image: "assets/images/hero-study.jpg",
      description: "Step-by-step guidance on reading your consumer credit reports from AnnualCreditReport.com and spotting factual discrepancies."
    }
  ],

  calendarEvents: [
    { id: "ev-1", date: "2026-12-03", title: "Cohort Orientation & Stewardship Charter", time: "7:00 PM EST", category: "Live Coaching", host: "Dr. Evelyn Brooks" },
    { id: "ev-2", date: "2026-12-07", title: "Entity Compliance Office Hours", time: "6:30 PM EST", category: "Q&A Office Hours", host: "David Sterling, CPA" },
    { id: "ev-3", date: "2026-12-11", title: "Friday Prayer & Financial Peace Circle", time: "8:00 AM EST", category: "Prayer & Stewardship", host: "Pastor Samuel Okafor" },
    { id: "ev-4", date: "2026-12-14", title: "Module 2 Workbook Submission Window", time: "11:59 PM EST", category: "Cohort Deadline", host: "Academic Team" },
    { id: "ev-5", date: "2026-12-17", title: "Commercial Underwriting Q&A: What Banks Look for in Q1", time: "7:00 PM EST", category: "Live Coaching", host: "Rachelle Bennett" },
    { id: "ev-6", date: "2026-12-18", title: "Morning Prayer & Stewardship Accountability Circle", time: "8:00 AM EST", category: "Prayer & Stewardship", host: "Pastor Samuel Okafor" },
    { id: "ev-7", date: "2026-12-21", title: "14-Point Business Compliance Audit Workshop", time: "6:30 PM EST", category: "Q&A Office Hours", host: "David Sterling, CPA" },
    { id: "ev-8", date: "2026-12-23", title: "Personal Credit Report Reading Clinic", time: "7:30 PM EST", category: "Live Coaching", host: "Dr. Evelyn Brooks" },
    { id: "ev-9", date: "2026-12-28", title: "Year-End Bookkeeping & Tax Readiness Review", time: "7:00 PM EST", category: "Q&A Office Hours", host: "David Sterling, CPA" }
  ],

  replays: [
    {
      id: "rep-1",
      title: "Avoiding Predatory Capital: MCA vs. Term Loans vs. Lines of Credit",
      speaker: "Rachelle Bennett",
      date: "Dec 10, 2026",
      duration: "58:14",
      topic: "Funding Readiness",
      views: 412,
      image: "assets/images/mentor-session.jpg",
      summary: "An objective breakdown of cost-of-capital math, factor rates vs. APR, and how to protect your business cash flow from high-frequency daily debits.",
      chapters: [
        "00:00 — Opening Prayer & Case Setup",
        "08:45 — Factor Rates Converted to True APR",
        "24:10 — When a Revolving Line of Credit Makes Sense",
        "41:30 — Live Student Q&A"
      ]
    },
    {
      id: "rep-2",
      title: "Setting Up Your D-U-N-S Profile & Avoiding Common Address Mismatches",
      speaker: "David Sterling, CPA",
      date: "Dec 04, 2026",
      duration: "49:32",
      topic: "Business Credit",
      views: 538,
      image: "assets/images/live-workshop.jpg",
      summary: "Practical screen-by-screen walkthrough of matching your registered agent, virtual office vs. physical suite rules, and NAICS classification.",
      chapters: [
        "00:00 — Why Consistency Triggers Automated Approvals",
        "12:20 — Physical vs. Virtual Office Policies",
        "29:05 — Auditing Your D&B Record",
        "40:15 — Q&A"
      ]
    },
    {
      id: "rep-3",
      title: "Stewardship Under Pressure: Navigating Debt Reduction with Peace",
      speaker: "Pastor Samuel Okafor & Dr. Evelyn Brooks",
      date: "Nov 28, 2026",
      duration: "44:18",
      topic: "Faith & Stewardship",
      views: 620,
      image: "assets/images/hero-study.jpg",
      summary: "Biblical encouragement paired with practical snowball vs. avalanche debt-paydown math for households and solo founders.",
      chapters: [
        "00:00 — Scripture Foundation (Romans 13:8 & Proverbs 22:7)",
        "14:00 — Household Cash-Flow Triage",
        "31:10 — Community Encouragement"
      ]
    },
    {
      id: "rep-4",
      title: "Understanding Statement Closing Dates vs. Payment Due Dates",
      speaker: "Dr. Evelyn Brooks",
      date: "Nov 20, 2026",
      duration: "37:45",
      topic: "Personal Credit",
      views: 489,
      image: "assets/images/hero-study.jpg",
      summary: "How reported revolving balances are captured each month and how to time payments responsibly without carrying unnecessary interest.",
      chapters: [
        "00:00 — The Billing Cycle Timeline",
        "11:50 — Utilization Snapshot Mechanics",
        "26:40 — Practical Calendar Setup"
      ]
    }
  ],

  communityPosts: [
    {
      id: "post-1",
      author: "Elena Ramirez",
      initials: "ER",
      role: "Cohort Member • Texas",
      channel: "Funding Readiness Wins",
      time: "2 hours ago",
      title: "Completed our 14-point compliance audit & opened dedicated business checking!",
      body: "After 3 weeks of cleaning up our Secretary of State address mismatch and updating our NAICS code, everything finally aligns across our EIN letter, bank account, and D&B listing. Thank you to David Sterling for the office hours feedback! Taking it one faithful step at a time.",
      likes: 24,
      comments: 6,
      answered: true
    },
    {
      id: "post-2",
      author: "Derrick Thompson",
      initials: "DT",
      role: "Cohort Member • Georgia",
      channel: "Credit Foundations Q&A",
      time: "5 hours ago",
      title: "Question on disputing an outdated medical collection with TransUnion",
      body: "I pulled all three reports from AnnualCreditReport.com as taught in Module 1. Two bureaus show a paid balance as $0, while one still shows an open balance from 2023. Should I attach the paid-in-full receipt with my written verification letter?",
      likes: 15,
      comments: 4,
      answered: true
    },
    {
      id: "post-3",
      author: "Grace Chen",
      initials: "GC",
      role: "Mentor • California",
      channel: "Prayer & Encouragement",
      time: "Yesterday",
      title: "Mid-week reminder: Diligence beats haste every single time",
      body: "If you feel behind on your modules this week, pause and breathe. Building an ethical, bankable business is a marathon of clean books, consistent habits, and integrity. Drop one prayer request or milestone you are working toward below!",
      likes: 41,
      comments: 14,
      answered: false
    },
    {
      id: "post-4",
      author: "Jordan Miles",
      initials: "JM",
      role: "Cohort Member • Ohio",
      channel: "Business Structure & DUNS",
      time: "2 days ago",
      title: "Comparing Net-30 office supply vendors—anyone have experience with reporting timelines?",
      body: "I placed my first small budgeted order ($75) on a Net-30 vendor account for actual business supplies we needed this month. Curious how many billing cycles it typically took for the trade line to appear on your D&B report.",
      likes: 11,
      comments: 5,
      answered: false
    }
  ],

  adminStudents: [
    { name: "Marcus Vance", email: "m.vance@example.com", cohort: "Autumn Stewardship", track: "Business Credit", progress: 68, status: "On Track", lastActive: "Today" },
    { name: "Elena Ramirez", email: "e.ramirez@example.com", cohort: "Autumn Stewardship", track: "Funding Readiness", progress: 84, status: "On Track", lastActive: "2h ago" },
    { name: "Derrick Thompson", email: "d.thompson@example.com", cohort: "Autumn Stewardship", track: "Personal Credit", progress: 52, status: "On Track", lastActive: "5h ago" },
    { name: "Jordan Miles", email: "j.miles@example.com", cohort: "Winter Foundations", track: "Business Credit", progress: 29, status: "Needs Check-in", lastActive: "4d ago" },
    { name: "Hannah Osei", email: "h.osei@example.com", cohort: "Autumn Stewardship", track: "Funding Readiness", progress: 91, status: "Completed", lastActive: "Yesterday" },
    { name: "Caleb Foster", email: "c.foster@example.com", cohort: "Winter Foundations", track: "Personal Credit", progress: 18, status: "Needs Check-in", lastActive: "6d ago" }
  ],

  membershipTiers: [
    {
      id: "tier-foundations",
      name: "Stewardship Foundations",
      priceMonthly: 39,
      billingNote: "Billed monthly • Cancel anytime",
      activeMembers: 128,
      status: "Active",
      badge: "Core Curriculum",
      description: "Self-paced access to Personal Credit Foundations, household budgeting workbooks, and monthly prayer & Q&A circles.",
      features: [
        "Personal Credit Foundations (16 lessons)",
        "Faith & Stewardship Devotional Library",
        "Monthly Live Q&A & Prayer Circle",
        "Community Fellowship Access"
      ]
    },
    {
      id: "tier-builder",
      name: "Business Credit Builder",
      priceMonthly: 79,
      billingNote: "Billed monthly • Most Popular",
      activeMembers: 112,
      status: "Active",
      badge: "Most Popular",
      featured: true,
      description: "Full access to Business Credit Architecture, 14-point entity compliance workshops, weekly Office Hours, and replay archive.",
      features: [
        "All Foundations + Business Credit Architecture",
        "Weekly CPA & Compliance Office Hours",
        "Full Session Replays & Chapter Archive",
        "Downloadable Compliance & Net-30 Trackers"
      ]
    },
    {
      id: "tier-enterprise",
      name: "Funding Readiness Cohort",
      priceMonthly: 149,
      billingNote: "Billed monthly • Cohort Mentorship",
      activeMembers: 44,
      status: "Active",
      badge: "Executive Cohort",
      description: "Comprehensive curriculum including Underwriting Preparation, SBA Form 413 walkthroughs, and small-group faculty reviews.",
      features: [
        "Everything in Business Credit Builder",
        "Funding Readiness & Underwriting Mastery",
        "Small-Group Document Readiness Reviews",
        "Priority Faculty Q&A & Accountability Pod"
      ]
    }
  ],

  adminReports: {
    completionByTrack: [
      { track: "Personal Credit Foundations", enrolled: 196, completionRate: 74, avgHours: 3.8 },
      { track: "Business Credit Architecture", enrolled: 164, completionRate: 61, avgHours: 4.9 },
      { track: "Funding Readiness Mastery", enrolled: 92, completionRate: 48, avgHours: 3.2 },
      { track: "Kingdom Enterprise & Ethics", enrolled: 118, completionRate: 69, avgHours: 2.6 }
    ],
    weeklyEngagement: [
      { week: "Week 1", lessonsCompleted: 312, liveAttendance: 168 },
      { week: "Week 2", lessonsCompleted: 358, liveAttendance: 184 },
      { week: "Week 3", lessonsCompleted: 402, liveAttendance: 195 },
      { week: "Week 4", lessonsCompleted: 429, liveAttendance: 212 }
    ]
  },

  platformData: {
    auditLogs: [
      { time: "Dec 16, 18:12", actor: "Dr. Evelyn Brooks", action: "Updated Lesson bl6 notes & compliance disclaimer", scope: "Curriculum" },
      { time: "Dec 16, 14:40", actor: "David Sterling, CPA", action: "Published Dec 21 Compliance Audit Workshop to Calendar", scope: "Live Events" },
      { time: "Dec 15, 20:05", actor: "System Moderation", action: "Flagged 1 community post for sensitive EIN review", scope: "Community" },
      { time: "Dec 14, 09:30", actor: "Rachelle Bennett", action: "Uploaded SBA Form 413 sample worksheet PDF", scope: "Resources" }
    ],
    moderationQueue: [
      { id: "mod-1", author: "Marcus Vance", channel: "Business Structure & DUNS", reason: "Contains partial business phone listing — verify privacy guidelines", status: "Pending Review" },
      { id: "mod-2", author: "Jordan Miles", channel: "Funding Readiness Wins", reason: "External vendor link shared — verify approved partner list", status: "Pending Review" }
    ]
  }
};
