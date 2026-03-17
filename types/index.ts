export interface CompanyProfile {
  name: string;
  businessType: string;
  province: string;
  employeeCount: string;
  annualRevenue: string;
  operatingYears: string;
}

export interface Question {
  id: number;
  key: string;
  question: string;
  hint?: string;
  placeholder?: string;
  type: 'text' | 'textarea' | 'select';
  options?: string[];
  bmc_pillar: string;
}

export interface AssessmentAnswer {
  questionId: number;
  key: string;
  answer: string;
}

export interface AssessmentState {
  company: CompanyProfile;
  answers: AssessmentAnswer[];
  currentStep: number;
  completedAt?: string;
}

export type IssueCategory =
  | 'finance'
  | 'marketing_sales'
  | 'digital_transformation'
  | 'operations'
  | 'capability_building'
  | 'standards_expansion';

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';

export interface DiagnosedProblem {
  category: IssueCategory;
  title: string;
  description: string;
  severity: PriorityLevel;
  confidence: number; // 0-100
  evidenceKeywords: string[];
}

export interface DepartmentCategory {
  id: string;
  name: string;
  description: string;
  services: string[];
  icon: string;
  color: string;
  contacts: ContactInfo[];
}

export interface ContactInfo {
  label: string;
  phone: string;
  email: string;
  website: string;
  lineId?: string;
  address?: string;
  isPlaceholder: boolean;
}

export interface DiagnosticResult {
  sessionId: string;
  company: CompanyProfile;
  businessSummary: string;
  diagnosedProblems: DiagnosedProblem[];
  priorityLevel: PriorityLevel;
  overallScore: number; // 0-100 health score
  recommendedDepartments: DepartmentCategory[];
  recommendations: string[];
  nextActions: string[];
  generatedAt: string;
}

export interface KeywordMapping {
  category: IssueCategory;
  keywords: string[];
  weight: number;
}

export interface SampleSubmission {
  id: string;
  company: CompanyProfile;
  answers: AssessmentAnswer[];
  result: DiagnosticResult;
  submittedAt: string;
}
