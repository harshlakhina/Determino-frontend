import type { ReactNode } from "react";

export interface PrivacyPolicySubsection {
  title: string;
  content: ReactNode;
}

export interface PrivacyPolicySectionProps {
  id: string;
  number: number;
  title: string;
  paragraphs?: ReactNode[];
  subsections?: PrivacyPolicySubsection[];
  children?: ReactNode;
}

export interface PrivacyPolicySectionData {
  id: string;
  title: string;
}

export interface TermsOfServiceSectionData {
  id: string;
  title: string;
}

export interface TermsOfServiceSectionProps {
  id: string;
  number: number;
  title: string;
  children: ReactNode;
}
