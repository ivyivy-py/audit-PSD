import { ScorecardMetric } from '../types';

export const persuasiveTechScorecard: ScorecardMetric[] = [
  {
    dimension: 'Fogg Ability',
    metricEvaluated: 'Task Simplicity & Speed',
    mySgHousingScore: '3/10',
    mySgHousingRating: 'Low',
    singlesCalcScore: '9.5/10',
    singlesCalcRating: 'Exceptional'
  },
  {
    dimension: 'Fogg Motivation',
    metricEvaluated: 'Relevance to Single Buyers',
    mySgHousingScore: '4/10',
    mySgHousingRating: 'Generic',
    singlesCalcScore: '9/10',
    singlesCalcRating: 'Highly Tailored'
  },
  {
    dimension: 'Fogg Triggers',
    metricEvaluated: 'Actionable Prompts & Guidance',
    mySgHousingScore: '5/10',
    mySgHousingRating: 'Ad-Driven',
    singlesCalcScore: '8.5/10',
    singlesCalcRating: 'Empirical & Timely'
  },
  {
    dimension: 'Norman Signifiers',
    metricEvaluated: 'Interface Action Clarity',
    mySgHousingScore: '5.5/10',
    mySgHousingRating: 'Moderate',
    singlesCalcScore: '9/10',
    singlesCalcRating: 'High Contrast UI'
  },
  {
    dimension: 'Norman Feedback',
    metricEvaluated: 'Real-time Recalculation Speed',
    mySgHousingScore: '3/10',
    mySgHousingRating: 'Static',
    singlesCalcScore: '9.5/10',
    singlesCalcRating: 'Instant Reactive'
  }
];

export const psdAuditSummaryScorecard = [
  {
    psdCategory: 'Primary Task Support',
    avgScore: '8.6/10',
    keyStrengths: 'Exceptional reduction, simulation & domain tailoring.',
    primaryOpportunities: 'Add saved state comparison for rehearsal.'
  },
  {
    psdCategory: 'Dialogue Support',
    avgScore: '5.7/10',
    keyStrengths: 'High visual liking, similarity, & targeted suggestions.',
    primaryOpportunities: 'Incorporate positive feedback & progress badges.'
  },
  {
    psdCategory: 'System Credibility',
    avgScore: '8.8/10',
    keyStrengths: 'High surface credibility, verifiability, & expertise.',
    primaryOpportunities: 'Add Data.gov.sg citations & third-party validation.'
  },
  {
    psdCategory: 'Social Support',
    avgScore: '2.6/10',
    keyStrengths: 'Neutral non-intrusive environment for private planning.',
    primaryOpportunities: 'Add anonymous peer statistics & shareable summary card.'
  }
];

export const normanEmotionalUX = [
  {
    level: '1. Visceral Level',
    subtitle: 'First Impression',
    icon: 'Eye',
    description: 'The Singles Calculator uses a sleek dark-mode, modern typography, and clean grid card layout, invoking immediate professional authority.'
  },
  {
    level: '2. Behavioral Level',
    subtitle: 'Usability & Function',
    icon: 'Cpu',
    description: 'The calculator excels at seamless interaction, providing immediate utility with zero unnecessary form fields or page redirects.'
  },
  {
    level: '3. Reflective Level',
    subtitle: 'Long-term Impact',
    icon: 'Award',
    description: 'Empowers single Singaporeans with lasting confidence and clarity in their real-life housing and financial decisions.'
  }
];

export const strategicRecommendations = [
  {
    id: 1,
    title: '1. Side-by-Side Saved States',
    icon: 'GitCompare',
    description: 'Implement a scenario comparison tray so users can save and compare "2-Room BTO" vs "3-Room Resale" side-by-side.'
  },
  {
    id: 2,
    title: '2. Shareable URL Hash',
    icon: 'Share2',
    description: 'Encode user input parameters directly into the URL query hash to allow effortless sharing with family or financial advisors.'
  },
  {
    id: 3,
    title: '3. Policy Tooltip Signifiers',
    icon: 'Info',
    description: 'Add contextual micro-tooltips explaining grant criteria (e.g. EHG Single Grant caps) to heighten domain trust further.'
  }
];
