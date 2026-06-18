/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PrivacyVerdict = "Safe" | "Risky" | "Dangerous";

export interface MobileAppAlternative {
  name: string;
  score: number;
  why: string;
  permissions: string[];
}

export interface AppBenchmarking {
  explanation: string;
  unnecessaryPermissions: string[];
  normalPermissions: string[];
}

export interface AdvancedMetrics {
  backgroundData: string;
  transmissionFrequency: string;
  anomalies: string[];
  heuristicsMatched: string[];
}

export interface AppScanResult {
  appName: string;
  packageName?: string;
  category: string;
  verdict: PrivacyVerdict;
  score: number; // 0 - 100, where higher is safer (e.g., 95 = Safe, 25 = Dangerous)
  confidence: number; // percentage (e.g. 85%)
  why: string;
  mattersToYou: string;
  recommActions: string[];
  benchmarking: AppBenchmarking;
  alternatives: MobileAppAlternative[];
  advancedMetrics: AdvancedMetrics;
  communityInsights?: {
    scanCount: number;
    flaggedCount: number;
    previousReportsCount: number;
  };
}

export interface ScanHistoryItem {
  id: string;
  appName: string;
  packageName?: string;
  category: string;
  verdict: PrivacyVerdict;
  score: number;
  scannedAt: string;
}

export interface UserAccount {
  email: string;
  name: string;
  isAuthenticated: boolean;
}

export interface CommunityReport {
  appName: string;
  category: string;
  reportedAt: string;
  issues: string[];
  comment?: string;
}
