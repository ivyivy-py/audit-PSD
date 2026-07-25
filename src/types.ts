export type AuditCategory = 
  | 'Primary Task Support'
  | 'Dialogue Support'
  | 'System Credibility'
  | 'Social Support'
  | 'Norman UX'
  | 'Fogg Behavior Model'
  | 'Cognitive System 1/2';

export type AuditRating = 'HIGH' | 'MED' | 'LOW' | 'EXCEPTIONAL' | 'GENERIC' | 'MODERATE' | 'STATIC' | 'INSTANT';

export interface AuditPoint {
  id: number;
  badgeNumber: number;
  title: string;
  categoryTag: string;
  frameworkCategory: AuditCategory;
  systemTag?: string; // e.g. "System 1 Kahneman", "Fogg B=MAP"
  onScreen: string;
  whyItWorks: string;
  evidence: string;
  ratingScore?: string; // e.g. "9.5/10" or "HIGH (9/10)"
  xPercent: number; // Position percentage X on mock UI for circle badge
  yPercent: number; // Position percentage Y on mock UI for circle badge
  badgeColor?: 'red' | 'green' | 'amber' | 'blue' | 'purple';
}

export interface TeardownSurface {
  id: string;
  title: string;
  subtitle: string;
  categoryBreadcrumb: string;
  description: string;
  mockType: 'freshmart' | 'hdb_calculator' | 'mysghousing';
  auditPoints: AuditPoint[];
}

export interface PSDPrinciple {
  number: number;
  name: string;
  category: string;
  rating: 'HIGH' | 'MED' | 'LOW';
  score: string;
  iconName: string;
  description: string;
  evidenceOnScreen: string;
  opportunity: string;
}

export interface ScorecardMetric {
  dimension: string;
  metricEvaluated: string;
  mySgHousingScore: string;
  mySgHousingRating: string;
  singlesCalcScore: string;
  singlesCalcRating: string;
}
