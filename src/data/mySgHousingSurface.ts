import { TeardownSurface } from '../types';

export const mySgHousingSurface: TeardownSurface = {
  id: 'mysghousing-portal',
  title: 'MySGHousing.com',
  subtitle: 'Commercial Listing Portal - High Friction Audit',
  categoryBreadcrumb: 'MYSGHOUSING.COM > COMMERCIAL REAL ESTATE PORTAL',
  description: 'A critical UX and persuasive audit of mysghousing.com highlighting high cognitive overhead, ad-driven spark triggers, weak visual signifiers, and wide Gulf of Execution.',
  mockType: 'mysghousing',
  auditPoints: [
    {
      id: 301,
      badgeNumber: 1,
      title: 'High Cognitive Overhead & Manual Brain Cycles',
      categoryTag: 'Low Ability / High Friction',
      frameworkCategory: 'Fogg Behavior Model',
      systemTag: 'Task Complexity (3/10)',
      onScreen: 'Fragmented property listing grid with manual grant filters and unlinked HDB loan tables',
      whyItWorks: 'Requires manual calculation of CPF grants, HDB concessionary rates, and loan eligibilities. Users must navigate fragmented listing pages to piece together realistic budget boundaries.',
      evidence: 'Fogg Behavior Model: When Ability is low and friction is high, user hesitation and drop-off spike dramatically.',
      ratingScore: 'LOW (3/10)',
      xPercent: 20,
      yPercent: 30,
      badgeColor: 'red'
    },
    {
      id: 302,
      badgeNumber: 2,
      title: 'Commercial Spark Triggers & Ad Fatigue',
      categoryTag: 'Ad-Driven Spark Triggers',
      frameworkCategory: 'Fogg Behavior Model',
      systemTag: 'Commercial Skepticism (5/10)',
      onScreen: 'Prominent popup ad banners, sponsored mortgage links, and agent contact form callouts',
      whyItWorks: 'Relies on generic ad banners and agent contact forms which trigger commercial skepticism rather than helpful engagement or trust.',
      evidence: 'PSD Principle #15 (Trustworthiness): Overt monetization triggers user guard rails and reduces authority.',
      ratingScore: 'LOW (3/10)',
      xPercent: 80,
      yPercent: 20,
      badgeColor: 'amber'
    },
    {
      id: 303,
      badgeNumber: 3,
      title: 'Weak Visual Signifiers & Static Tables',
      categoryTag: 'Norman Signifiers & Affordance',
      frameworkCategory: 'Norman UX',
      systemTag: 'Interface Clarity (5.5/10)',
      onScreen: 'Static property feature tables & static image carousels without interactive state feedback',
      whyItWorks: 'Weak visual signifiers for filter controls leads to confusion regarding active search states and lack clear click affordances.',
      evidence: 'Norman UX Principles: Unclear signifiers force users to guess which elements respond to touch or click.',
      ratingScore: 'MODERATE (5.5/10)',
      xPercent: 50,
      yPercent: 55,
      badgeColor: 'amber'
    },
    {
      id: 304,
      badgeNumber: 4,
      title: 'Family Bias & Missing Single Buyer Framing',
      categoryTag: 'Lack of Tailoring & In-Group Fit',
      frameworkCategory: 'Primary Task Support',
      systemTag: 'Generic Audience (4/10)',
      onScreen: 'Filters default to 4-Room & 5-Room family listings; single buyer income caps & EHG grants omitted',
      whyItWorks: 'Designed primarily for nuclear family buyers; single buyers feel overlooked in UI framing and policy calculation options.',
      evidence: 'PSD Principle #3 (Tailoring): Generic tools fail to address single-buyer specific policy constraints, causing uncertainty.',
      ratingScore: 'GENERIC (4/10)',
      xPercent: 30,
      yPercent: 75,
      badgeColor: 'red'
    },
    {
      id: 305,
      badgeNumber: 5,
      title: 'Wide Gulf of Execution & Static Page Reloads',
      categoryTag: 'Norman Feedback & Gulf of Execution',
      frameworkCategory: 'Norman UX',
      systemTag: 'Static Real-Time Speed (3/10)',
      onScreen: '"Submit Inquiry" form requiring full page redirects to view property suitability',
      whyItWorks: 'Requires submit-form cycles and page redirects to view property suitability, creating a wide Gulf of Execution and breaking mental momentum.',
      evidence: 'Norman Design Principles: Page reloads disrupt mental spatial mapping and discourage exploratory modeling.',
      ratingScore: 'STATIC (3/10)',
      xPercent: 75,
      yPercent: 75,
      badgeColor: 'red'
    }
  ]
};
