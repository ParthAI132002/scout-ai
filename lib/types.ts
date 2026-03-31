export type Competitor = {
  name: string;
  strength: string;
  weakness: string;
  difference: string;
};

export type AnalysisResult = {
  company_summary: string;
  competitors: Competitor[];
  opportunities: string[];
  risks: string[];
  executive_takeaway: string;
};

export type AnalyzeRequest = {
  companyName: string;
  website?: string;
  researchGoal: string;
};