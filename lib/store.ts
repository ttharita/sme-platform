"use client";

import type { AssessmentState, DiagnosticResult } from "@/types";

const ASSESSMENT_KEY = "sme_assessment";
const RESULT_KEY = "sme_result";

export function saveAssessment(state: AssessmentState): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ASSESSMENT_KEY, JSON.stringify(state));
}

export function loadAssessment(): AssessmentState | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(ASSESSMENT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AssessmentState;
  } catch {
    return null;
  }
}

export function clearAssessment(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(ASSESSMENT_KEY);
}

export function saveResult(result: DiagnosticResult): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(RESULT_KEY, JSON.stringify(result));
}

export function loadResult(): DiagnosticResult | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(RESULT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as DiagnosticResult;
  } catch {
    return null;
  }
}

export function clearResult(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(RESULT_KEY);
}

export function clearAll(): void {
  clearAssessment();
  clearResult();
}
