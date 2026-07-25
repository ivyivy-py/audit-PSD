import { PSDPrinciple } from '../types';

export const psd28PrinciplesData: PSDPrinciple[] = [
  // Primary Task Support (1-7)
  {
    number: 1,
    name: 'Reduction',
    category: 'Primary Task Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Filter',
    description: 'Breaks complex SG CPF grant & mortgage math into a sleek 3-step form, reducing cognitive effort for single buyers.',
    evidenceOnScreen: 'Step 1: Towns → Step 2: Budget Bounds → Step 3: Interest Benchmarks',
    opportunity: 'Maintain current wizard flow; ensure micro-copy explains term abbreviations.'
  },
  {
    number: 2,
    name: 'Tunneling',
    category: 'Primary Task Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Footprints',
    description: 'Guides users sequentially through Towns → Budget Bounds → Interest/Rental Benchmarks seamlessly.',
    evidenceOnScreen: 'Step-by-step breadcrumbs and locked forward progression until current stage valid.',
    opportunity: 'Add optional jump navigation for expert users who want to skip directly to results.'
  },
  {
    number: 3,
    name: 'Tailoring',
    category: 'Primary Task Support Principles',
    rating: 'HIGH',
    score: '10/10',
    iconName: 'Target',
    description: 'Exclusively tailored for Singaporean Singles, addressing specific policy limits (e.g. 2-Room Flexi vs Resale).',
    evidenceOnScreen: '100% focused on single homebuyer grant eligibility (EHG Single) and age 35 rules.',
    opportunity: 'Highlight Joint Singles Scheme (JSS) as a sub-toggle within tailoring.'
  },
  {
    number: 4,
    name: 'Personalization',
    category: 'Primary Task Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Sliders',
    description: 'Allows granular inputs for individual cash/CPF downpayments and monthly comfortable budget thresholds.',
    evidenceOnScreen: 'Interactive sliders for Monthly Income, Cash Savings, and CPF OA Balance.',
    opportunity: 'Allow custom interest rate override field for non-standard bank loans.'
  },
  {
    number: 5,
    name: 'Self-Monitoring',
    category: 'Primary Task Support Principles',
    rating: 'HIGH',
    score: '8/10',
    iconName: 'TrendingUp',
    description: 'Displays 5-year wealth projection matrix and cash flow feasibility directly based on user inputs.',
    evidenceOnScreen: 'Dynamic visual progress bars comparing monthly installment vs monthly income.',
    opportunity: 'Include long-term retirement CPF OA buffer meter.'
  },
  {
    number: 6,
    name: 'Simulation',
    category: 'Primary Task Support Principles',
    rating: 'HIGH',
    score: '9.5/10',
    iconName: 'Code',
    description: 'Instant empirical forecasting of wealth outcomes across 2-Room to 5-Room flats under different interest rate scenarios.',
    evidenceOnScreen: 'Live calculations update in <50ms without full page reload.',
    opportunity: 'Add scenario toggle for fixed vs floating bank interest rates.'
  },
  {
    number: 7,
    name: 'Rehearsal',
    category: 'Primary Task Support Principles',
    rating: 'MED',
    score: '6/10',
    iconName: 'RotateCcw',
    description: 'Allows users to test hypothetical property outcomes prior to actual HDB application.',
    evidenceOnScreen: 'Instant parameter tweaking lets users rehearse budget options.',
    opportunity: 'Lacks saved comparison tray state to compare "2-Room BTO" vs "3-Room Resale" side-by-side.'
  },

  // Dialogue Support (8-14)
  {
    number: 8,
    name: 'Praise',
    category: 'Dialogue Support Principles',
    rating: 'LOW',
    score: '3/10',
    iconName: 'Award',
    description: 'System does not offer positive feedback badges when budget is comfortable.',
    evidenceOnScreen: 'No celebration or positive feedback callouts upon prudent financial setup.',
    opportunity: 'Add positive feedback badges (e.g., "Great financial buffer!" or "Prudent Buyer Badge").'
  },
  {
    number: 9,
    name: 'Rewards',
    category: 'Dialogue Support Principles',
    rating: 'LOW',
    score: '3/10',
    iconName: 'Gift',
    description: 'No intrinsic virtual rewards or unlocked insights when completing all input parameters.',
    evidenceOnScreen: 'Results screen provides plain numerical output.',
    opportunity: 'Provide downloadable "Singles Financial Feasibility Certificate" or summary PDF.'
  },
  {
    number: 10,
    name: 'Reminders',
    category: 'Dialogue Support Principles',
    rating: 'LOW',
    score: '2/10',
    iconName: 'Bell',
    description: 'Static web app with no email/calendar reminders for key HDB BTO launch dates or policy updates.',
    evidenceOnScreen: 'No newsletter or calendar sync triggers.',
    opportunity: 'Add "Reminder for next BTO Launch" calendar export (.ics) button.'
  },
  {
    number: 11,
    name: 'Suggestion',
    category: 'Dialogue Support Principles',
    rating: 'HIGH',
    score: '8/10',
    iconName: 'Lightbulb',
    description: 'Provides actionable "Strategic Recommendations" based on cash flow mapping and rental baselines.',
    evidenceOnScreen: 'Callout box suggesting optimal downpayment strategy.',
    opportunity: 'Highlight specific grant application steps in the suggestion card.'
  },
  {
    number: 12,
    name: 'Similarity',
    category: 'Dialogue Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Users',
    description: 'Uses terminology and framing specific to Singaporean singles, creating an immediate sense of empathy.',
    evidenceOnScreen: 'Singapore HDB policy terms (EHG, CPF OA, BTO, Resale Levy).',
    opportunity: 'Maintain hyper-relevant local language and policy alignment.'
  },
  {
    number: 13,
    name: 'Liking',
    category: 'Dialogue Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Palette',
    description: 'Sleek dark-mode aesthetic, typography, and clear grid structure create high visual attraction and usability.',
    evidenceOnScreen: 'Modern dark canvas, subtle accent colors, clean card hierarchy.',
    opportunity: 'Offer high-contrast light mode toggle for daylight outdoor viewing.'
  },
  {
    number: 14,
    name: 'Social Role',
    category: 'Dialogue Support Principles',
    rating: 'MED',
    score: '6/10',
    iconName: 'UserCheck',
    description: 'Acts as an unbiased "Empirical Housing Strategist" rather than a commercial real estate agent.',
    evidenceOnScreen: 'Objective analytical tone with zero sales prompts.',
    opportunity: 'Add interactive AI assistant chat prompt grounded in official HDB policies.'
  },

  // System Credibility Support (15-21)
  {
    number: 15,
    name: 'Trustworthiness',
    category: 'System Credibility Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Shield',
    description: 'No ads, affiliate links, or hidden sales agendas. Appears purely educational and analytical.',
    evidenceOnScreen: 'Zero banner ads, sponsored links, or agent referral popups.',
    opportunity: 'Explicitly state "100% Free & Independent" badge on footer.'
  },
  {
    number: 16,
    name: 'Expertise',
    category: 'System Credibility Support Principles',
    rating: 'HIGH',
    score: '9.5/10',
    iconName: 'Brain',
    description: 'Demonstrates deep subject domain expertise regarding HDB concessionary rates (2.6%) and bank ranges.',
    evidenceOnScreen: 'Accurate EHG grant scaling tables & TDSR/MSR calculation rules.',
    opportunity: 'Add explicit citations to HDB & CPF official gazette documents.'
  },
  {
    number: 17,
    name: 'Surface Credibility',
    category: 'System Credibility Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Sparkles',
    description: 'Polished UI layout, high contrast readability, responsive elements give instant professional visual appeal.',
    evidenceOnScreen: 'Crisp typography, balanced padding, zero visual lag.',
    opportunity: 'Include official HDB policy version date stamp (e.g. "Updated July 2026").'
  },
  {
    number: 18,
    name: 'Real-World Feel',
    category: 'System Credibility Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Building',
    description: 'Includes actual SG town lists (Bedok, Bishan, Clementi, etc.) making calculations tangible and realistic.',
    evidenceOnScreen: 'Real median transaction prices across Singapore estates.',
    opportunity: 'Fetch live median transaction feeds via Data.gov.sg API.'
  },
  {
    number: 19,
    name: 'Authority',
    category: 'System Credibility Support Principles',
    rating: 'MED',
    score: '7/10',
    iconName: 'Scale',
    description: 'Reflects official HDB policy rules, though explicit statutory disclaimers or HDB/CPF citations would boost authority.',
    evidenceOnScreen: 'Policy rules modeled accurately in code.',
    opportunity: 'Add statutory disclaimer and official HDB/CPF logo citations.'
  },
  {
    number: 20,
    name: 'Third-Party Endorsement',
    category: 'System Credibility Support Principles',
    rating: 'LOW',
    score: '2/10',
    iconName: 'Sun',
    description: 'Lacks visible external validation, user reviews, or official data source badges (e.g. Data.gov.sg).',
    evidenceOnScreen: 'No third-party audit seal or data source badges.',
    opportunity: 'Add "Data source: Data.gov.sg & HDB InfoWEB" endorsement badge.'
  },
  {
    number: 21,
    name: 'Verifiability',
    category: 'System Credibility Support Principles',
    rating: 'HIGH',
    score: '9/10',
    iconName: 'Table',
    description: 'Provides a "Granular Financial Breakdown Table" allowing savvy users to verify underlying calculation math.',
    evidenceOnScreen: 'Line-by-line itemization of Principal, Interest, Grant Offset, and Monthly Outflow.',
    opportunity: 'Include copyable calculation formula tooltips on hover.'
  },

  // Social Support Principles (22-28)
  {
    number: 22,
    name: 'Social Learning',
    category: 'Social Support Principles',
    rating: 'LOW',
    score: '1/10',
    iconName: 'GraduationCap',
    description: 'Users cannot see strategies or choices made by other anonymous single buyers.',
    evidenceOnScreen: 'Private single-session tool with no peer activity feed.',
    opportunity: 'Add anonymized aggregate insights (e.g. "72% of single buyers in Bedok chose 2-Room Flexi").'
  },
  {
    number: 23,
    name: 'Social Comparison',
    category: 'Social Support Principles',
    rating: 'LOW',
    score: '2/10',
    iconName: 'GitCompare',
    description: 'No benchmark comparing user\'s housing budget against median single Singaporeans.',
    evidenceOnScreen: 'No percentile distribution curves for single buyer income.',
    opportunity: 'Display "Your cashflow buffer is in the top 25% of single buyers".'
  },
  {
    number: 24,
    name: 'Normative Influence',
    category: 'Social Support Principles',
    rating: 'LOW',
    score: '1/10',
    iconName: 'UsersRound',
    description: 'Does not display popular choices (e.g. "65% of singles in Bishan choose 3-Room Resale").',
    evidenceOnScreen: 'No social popularity tags on flat types.',
    opportunity: 'Add "Popular among Singles" badge on recommended flat configurations.'
  },
  {
    number: 25,
    name: 'Social Facilitation',
    category: 'Social Support Principles',
    rating: 'MED',
    score: '5/10',
    iconName: 'Share2',
    description: 'Basic URL sharing is possible, but lacks dedicated shareable report card graphics for social messaging.',
    evidenceOnScreen: 'URL parameter encoding enabled.',
    opportunity: 'Add one-click "Export Shareable Housing Summary Card" for WhatsApp/Telegram.'
  },
  {
    number: 26,
    name: 'Cooperation',
    category: 'Social Support Principles',
    rating: 'MED',
    score: '6/10',
    iconName: 'Handshake',
    description: 'Supports Joint Singles Scheme conceptual evaluation through custom downpayment input combinations.',
    evidenceOnScreen: 'Joint downpayment calculation mode.',
    opportunity: 'Allow dual-user link synchronization for co-singles planning.'
  },
  {
    number: 27,
    name: 'Competition',
    category: 'Social Support Principles',
    rating: 'LOW',
    score: '1/10',
    iconName: 'Trophy',
    description: 'Not applicable / deliberate design choice to avoid gamifying financial housing decisions.',
    evidenceOnScreen: 'No leaderboard or competitive scoring.',
    opportunity: 'Deliberately kept low to avoid inappropriate financial gamification.'
  },
  {
    number: 28,
    name: 'Recognition',
    category: 'Social Support Principles',
    rating: 'LOW',
    score: '2/10',
    iconName: 'Medal',
    description: 'Could provide a "Prudent Buyer Badge" or certificate upon achieving strong feasibility scores.',
    evidenceOnScreen: 'No visual completion badges.',
    opportunity: 'Award "Prudent Financial Planner" badge on achieving >25% cash buffer.'
  }
];
