// Case-study content for every project, in one place.
//
// WHY a data file: the case-study page is one reusable template. Adding a
// project means adding an entry here, not copy-pasting a whole page.
// The `id` must match the id in ProjectGallery.tsx, or the card links to a 404.

export type LiveSite = {
  label: string
  url: string
}

export type CaseStudy = {
  name: string
  category: string
  headline: string
  description: string
  challenge: string
  solution: string
  technologies: string[]
  // Matches the gallery card background (visual-print, visual-growth, ...)
  visual: string
  // Public addresses only. Never an admin panel or anything with real customer data.
  // More than one site? Each gets its own tab in the live window.
  liveSites?: LiveSite[]
  // Honest one-liner shown above the live window.
  liveNote: string
}

export const caseStudies: Record<string, CaseStudy> = {
  copp: {
    name: 'CO Print Press',
    category: 'COMMERCE / OPERATIONS / SOFTWARE',
    headline: 'FROM ORDER TO PRODUCTION.',
    description:
      'A custom software platform designed around the real-world operations of a print business.',
    challenge:
      'Custom print orders involve artwork, specifications, payments, production stages, and customer communication. Coordinating those steps can create operational bottlenecks.',
    solution:
      'A unified ordering and management experience designed to bring customers, payments, and production workflows together.',
    technologies: ['Laravel', 'PHP', 'Stripe', 'Tailwind CSS'],
    visual: 'print',
    liveSites: [{ label: 'Storefront', url: 'https://coprintingpress.com' }],
    liveNote:
      'The real, live storefront. Browse freely. Orders placed here are real, so maybe don’t buy 500 banners by accident.',
  },
  runthe: {
    name: 'RunThe Ecosystem',
    category: 'PLATFORM / OPERATIONS / SAAS',
    headline: 'ONE ENGINE. THREE EXPERIENCES.',
    description:
      'One multi-tenant SaaS engine powering three products: RunTheJob for roofing and restoration contractors, RunTheBiz for small businesses, and RunTheAgency for agencies.',
    challenge:
      'Contractors juggle a CRM, a canvassing app, a photo app, a scheduling tool, invoicing and spreadsheets for insurance math. Every extra app is another login, another bill, and another place where a job falls through the cracks.',
    solution:
      'One Laravel engine with strict company isolation and three branded editions on top: pipeline boards, insurance claim math to the penny, door-knocking maps with live storm reports, estimates and invoices with Stripe, two-way texting, a crew time clock, money reports, an AI office assistant that runs on each company’s own AI key, and native phone apps. Covered by 700+ automated tests and deployed from GitHub on every merge.',
    technologies: ['Laravel', 'Livewire', 'PHP', 'MySQL', 'Stripe', 'Twilio', 'Flutter', 'AI'],
    visual: 'operations',
    liveSites: [
      { label: 'RunTheJob', url: 'https://runthejob.app' },
      { label: 'RunTheBiz', url: 'https://runthebiz.app' },
      { label: 'RunTheAgency', url: 'https://runtheagency.app' },
    ],
    liveNote: 'The real, live sites. Press “Try the demo” on any of them to click around a sample company: every name and number in it is made up.',
  },
  frap: {
    name: 'FRAP',
    category: 'MEMBERSHIP / GROWTH / PLATFORM',
    headline: 'COMMUNITY THAT PAYS FOR ITSELF.',
    description:
      'A membership and business growth platform connecting community, operations, and recurring revenue.',
    challenge:
      'Membership programs tend to live across a payment tool, a spreadsheet, and a group chat. Growth stalls when nobody can see the whole picture.',
    solution:
      'One platform for members, recurring billing, and growth tracking, so the business side of community runs on a system instead of memory.',
    technologies: ['PHP', 'MySQL', 'Stripe'],
    visual: 'growth',
    liveNote: 'Product in development. A sanitized demo with fictional data is on the way.',
  },
  isolated: {
    name: 'Isolated Bodywork',
    category: 'CLIENT PROJECT / WEBSITE / APPLICATION',
    headline: 'CALM ON THE FRONT. ORGANIZED IN THE BACK.',
    description:
      'A client website paired with a business management application.',
    challenge:
      'A bodywork practice needs a site that feels as calm as the service — and a back office that keeps clients, scheduling, and operations from becoming a second job.',
    solution:
      'A client-facing website built alongside a Filament-powered management application for running the business.',
    technologies: ['Laravel', 'Filament', 'Tailwind CSS'],
    visual: 'bodywork',
    liveNote: 'Client project. Live preview coming once the public site address is confirmed.',
  },
  nlcs: {
    name: 'NLCS',
    category: 'CLIENT PROJECT / WORDPRESS / CONTRACTING',
    headline: 'BUILT FOR THE JOB SITE.',
    description:
      'Website, SEO and lead capture for a Colorado roofing and insurance restoration contractor, moving off WordPress to a fast custom PHP build.',
    challenge:
      'Homeowners dealing with damage and insurance claims need fast answers and trust. A slow, boxy template doesn’t earn either, and leads were getting lost.',
    solution:
      'A custom rebuild with every old URL redirected, structured SEO, downloadable homeowner guides that email themselves, and leads that land straight in the contractor’s job board. The current WordPress site stays live until the owner approves the new one.',
    technologies: ['PHP', 'SEO', 'JavaScript', 'WordPress (current site)'],
    visual: 'contracting',
    liveSites: [{ label: 'Website', url: 'https://nlcontractingservices.com' }],
    liveNote: 'The live client website, shown with permission. The rebuild is on a preview address until the owner signs off.',
  },
  pool: {
    name: 'USA Pool Madness',
    category: 'DIGITAL PRODUCT / COMMUNITY / IN DEVELOPMENT',
    headline: 'EVERY TOURNAMENT. ONE TABLE.',
    description:
      'An evolving digital product for the competitive pool and billiards community.',
    challenge:
      'Pool tournaments and players are scattered across flyers, group pages, and word of mouth. Finding where to play shouldn’t require a detective.',
    solution:
      'A community platform bringing tournaments and players into one place — starting in Colorado and growing nationwide.',
    technologies: ['PHP', 'Product Design', 'Architecture'],
    visual: 'pool',
    liveSites: [{ label: 'Platform', url: 'https://usapoolmadness.com' }],
    liveNote:
      'Live and actively in development. Some features are still being built — what you see is what exists today.',
  },
  lingo: {
    name: 'LingoVenture',
    category: 'LEARNING / GAMIFIED / IN DEVELOPMENT',
    headline: 'SPEAK IT BEFORE YOU STUDY IT.',
    description:
      'A gamified, conversation-first language learning platform, starting with Tagalog and Taglish and growing to Spanish and French.',
    challenge:
      'Most language apps teach vocabulary drills. Families who want to actually talk to each other need real conversations, at the right level, that feel like a game instead of homework.',
    solution:
      'Conversation-based lessons organized by CEFR-style levels, user accounts and progress tracking, built to be universal so new languages slot in without a rewrite. Self-hosted on infrastructure I run.',
    technologies: ['PHP', 'JavaScript', 'Gamification', 'Self-hosted'],
    visual: 'language',
    liveNote: 'In active development. A live preview arrives once the first course is public.',
  },
  orbit: {
    name: 'Orbit Your Marketing',
    category: 'MARKETING / PLATFORM / IN DEVELOPMENT',
    headline: 'MARKETING ON AUTOPILOT.',
    description:
      'A marketing platform for small service businesses, included in my coaching program as its marketing system.',
    challenge:
      'Owners know they should post, follow up and show up online, but marketing loses to the work in front of them every week.',
    solution:
      'One place to plan and publish marketing, with screen casting and social publishing (starting with Facebook) on the roadmap, built so it runs without me in the room.',
    technologies: ['PHP', 'Social APIs', 'Product Design'],
    visual: 'orbit',
    liveNote: 'In development. Screen casting and Facebook publishing are being built now.',
  },
  elevated: {
    name: 'Elevated Financial',
    category: 'WEBSITE / FINANCE / MY BUSINESS',
    headline: 'NUMBERS YOU CAN ACT ON.',
    description:
      'The website for my accounting, bookkeeping, fractional CFO and tax strategy practice.',
    challenge:
      'Business owners shopping for financial help need to trust you before they ever book a call, and most accounting sites read like a tax form.',
    solution:
      'A clear, plain-language site built around what owners actually ask for: clean books, a CFO view of the numbers, and tax strategy.',
    technologies: ['Web Design', 'SEO', 'Copywriting'],
    visual: 'finance',
    liveNote: 'My own business. Live preview coming once the refreshed site is published.',
  },
  motm: {
    name: 'Marketing Over The Moon',
    category: 'STUDIO / WEB / HOSTING',
    headline: 'THE STUDIO BEHIND THE SITES.',
    description:
      'My web design, development and hosting studio. Most of the sites on this page are built and hosted under it.',
    challenge:
      'Small businesses need a site that looks great, loads fast and brings in work, without becoming their own IT department.',
    solution:
      'Done-for-you design, development, hosting and growth on infrastructure I run myself, with every project deployed from GitHub.',
    technologies: ['PHP', 'Laravel', 'WHM / cPanel', 'GitHub Actions'],
    visual: 'studio',
    liveNote: 'You are looking at one of its sites right now.',
  },
  orchid: {
    name: 'Midnight Orchid TC',
    category: 'BRAND / LAUNCH / IN PROGRESS',
    headline: 'A BUSINESS, FROM NAME TO LAUNCH.',
    description:
      'A full launch package for a real estate transaction coordination business: name, brand, website and setup.',
    challenge:
      'A new service business needs to look established on day one, and every piece (name, brand, site, systems) has to agree.',
    solution:
      'One launch plan covering naming, brand direction, the website and the tools to run it, built alongside the owner.',
    technologies: ['Branding', 'Web Design', 'Business Setup'],
    visual: 'orchid',
    liveNote: 'In progress. The site goes live with the brand.',
  },
}
