/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Subsection {
  id: string;
  title: string;
  content: string[];
  bullets?: string[];
  callout?: string;
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface Chapter {
  id: string;
  number: number | string;
  title: string;
  introduction?: string;
  subsections?: Subsection[];
  bullets?: string[];
  callout?: string;
  illustrationType: 'manual' | 'teamparo' | 'auditor' | 'admin' | 'technical' | 'not-credentialed' | 'parental' | 'family' | 'school' | 'crisis' | 'discharge' | 'qualification' | 'coverage' | 'nonconformity' | 'glosa' | 'reception' | 'biometrics' | 'risks' | 'checklist' | 'references';
  imageSrc?: string;
  imageCaption?: string;
}

export interface RiskItem {
  risk: string;
  impact: string;
  mitigation: string;
}

export interface TissGlosaCode {
  code: string;
  description: string;
}

export interface RequirementItem {
  title: string;
  importance: string;
  evidence: string[];
}
