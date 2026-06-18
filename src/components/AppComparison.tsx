/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Plus, ArrowRight, Shield, ShieldCheck, ShieldAlert, 
  AlertTriangle, ArrowLeftRight, Check, X, Sparkles, HelpCircle 
} from "lucide-react";
import { PRESET_APPS_FOR_SCANNING, AVAILABLE_PERMISSIONS } from "../data/mockApps";

const ALTERNATIVES_MAP: Record<string, { name: string; score: number; why: string }> = {
  "whatsapp": { name: "Signal", score: 94, why: "An encrypted client that collects zero social contact metadata or call archives." },
  "google chrome": { name: "Firefox Focus", score: 92, why: "Ultra-minimalistic mobile browser blocking online ac tracking scripts." },
  "chrome": { name: "Firefox Focus", score: 92, why: "Ultra-minimalistic mobile browser blocking online ac tracking scripts." },
  "truecaller": { name: "Native Phone Dialer", score: 95, why: "Default system dialer utilizing fully local caller caching layers without contact leaks." },
  "youtube": { name: "NewPipe", score: 96, why: "Lightweight alternative client requiring zero accounts, trackers, or system hooks." },
  "instagram": { name: "Pixelfed", score: 94, why: "Decentralized photo directory with zero behavioral algorithm tracking or ads." },
  "google maps": { name: "Organic Maps", score: 98, why: "Fully offline, open-source cartography navigation app with zero trace tracking." },
  "calculator": { name: "System Calculator", score: 100, why: "Built-in simple calculation tool operates completely offline with zero hooks." },
  "calc": { name: "System Calculator", score: 100, why: "Built-in simple calculation tool operates completely offline with zero hooks." }
};

interface AppComparisonProps {
  darkMode: boolean;
  onQuickScanPreset: (preset: typeof PRESET_APPS_FOR_SCANNING[0]) => void;
  onNavigateToScan: () => void;
}

export default function AppComparison({ darkMode, onQuickScanPreset, onNavigateToScan }: AppComparisonProps) {
  const [appA, setAppA] = React.useState(PRESET_APPS_FOR_SCANNING[0].name);
  const [appB, setAppB] = React.useState(PRESET_APPS_FOR_SCANNING[1].name);

  // Derive app specifications
  const getAppStatsDef = (appName: string) => {
    const preset = PRESET_APPS_FOR_SCANNING.find(a => a.name === appName) || PRESET_APPS_FOR_SCANNING[0];
    const category = preset.category;
    const permissions = preset.permissions;
    const normName = appName.toLowerCase().trim();

    // 1. UNIQUE RISK SCORE DETERMINATION
    let score = 95;
    if (normName.includes("calculator") || normName.includes("calc") || normName.includes("easy light") || normName.includes("quick calc")) {
      const hasSMS = permissions.includes("READ_SMS");
      const hasMic = permissions.includes("RECORD_AUDIO");
      if (hasSMS && hasMic) {
        score = 20;
      } else if (permissions.length > 2) {
        score = 28;
      } else {
        score = 85;
      }
    } else if (normName === "whatsapp") {
      score = 72; // WhatsApp + Camera + Contacts + Microphone -> Score: 72/100, Medium Risk
    } else if (normName === "google maps") {
      score = 85; // Google Maps + Location -> Score: 85/100, Low Risk
    } else if (normName === "youtube") {
      score = 78; // YouTube + Storage + Microphone -> Score: 78/100, Low-Medium Risk
    } else if (normName === "google chrome") {
      score = 70; // Chrome + Camera + Microphone + Location -> Score: 70/100, Medium Risk
    } else if (normName === "instagram" || normName.includes("filters pro")) {
      score = 68; // Instagram
    } else if (normName === "truecaller") {
      score = 32; // Truecaller
    } else {
      // General dynamic scoring heuristic
      let baseScore = 100;
      const hasSMS = permissions.includes("READ_SMS");
      const hasMic = permissions.includes("RECORD_AUDIO");
      const hasContacts = permissions.includes("READ_CONTACTS");
      const hasGPS = permissions.includes("ACCESS_FINE_LOCATION");

      const expectedPermissions: Record<string, string[]> = {
        "Communication": ["INTERNET", "RECORD_AUDIO", "CAMERA", "READ_CONTACTS", "POST_NOTIFICATIONS"],
        "Social Media": ["INTERNET", "RECORD_AUDIO", "CAMERA", "WRITE_EXTERNAL_STORAGE", "ACCESS_FINE_LOCATION", "POST_NOTIFICATIONS"],
        "Entertainment": ["INTERNET", "WRITE_EXTERNAL_STORAGE", "RECORD_AUDIO", "POST_NOTIFICATIONS"],
        "Browser": ["INTERNET", "WRITE_EXTERNAL_STORAGE", "CAMERA", "RECORD_AUDIO", "ACCESS_FINE_LOCATION"],
        "Navigation": ["ACCESS_FINE_LOCATION", "WRITE_EXTERNAL_STORAGE", "INTERNET", "RECORD_AUDIO"],
        "Utilities": ["INTERNET", "VIBRATE", "POST_NOTIFICATIONS"],
        "Productivity": ["INTERNET", "WRITE_EXTERNAL_STORAGE", "POST_NOTIFICATIONS", "VIBRATE"],
        "Photography": ["CAMERA", "WRITE_EXTERNAL_STORAGE", "RECORD_AUDIO", "INTERNET"],
        "Games": ["INTERNET", "VIBRATE", "POST_NOTIFICATIONS"],
        "Health & Fitness": ["ACCESS_FINE_LOCATION", "WRITE_EXTERNAL_STORAGE", "INTERNET"]
      };

      const expected = expectedPermissions[category] || [];

      if ((category === "Utilities" || category === "Productivity") && hasSMS && hasMic) {
        baseScore = 20;
      } else if (category === "Games" && (hasSMS || hasContacts || hasGPS)) {
        baseScore = 30;
      } else {
        for (const p of permissions) {
          if (!expected.includes(p)) {
            if (p === "READ_SMS") baseScore -= 35;
            else if (p === "READ_CONTACTS") baseScore -= 30;
            else if (p === "ACCESS_FINE_LOCATION") baseScore -= 25;
            else if (p === "RECORD_AUDIO") baseScore -= 20;
            else if (p === "CAMERA") baseScore -= 15;
            else baseScore -= 10;
          } else {
            if (p === "READ_SMS") baseScore -= 12;
            else if (p === "READ_CONTACTS") baseScore -= 8;
            else if (p === "ACCESS_FINE_LOCATION") baseScore -= 5;
          }
        }
      }
      score = Math.max(12, Math.min(99, baseScore));
    }

    let verdict: "Safe" | "Risky" | "Dangerous" = "Safe";
    if (score >= 80) verdict = "Safe";
    else if (score >= 50) verdict = "Risky";
    else verdict = "Dangerous";

    // 2. UNIQUE BEGINNER ANALOGY
    let mattersSimple = "";
    const hasSMS = permissions.includes("READ_SMS");
    const hasMic = permissions.includes("RECORD_AUDIO");
    const hasContacts = permissions.includes("READ_CONTACTS");
    const hasGPS = permissions.includes("ACCESS_FINE_LOCATION");

    if (normName.includes("calculator") || normName.includes("calc") || normName.includes("easy light") || normName.includes("quick calc")) {
      if (hasSMS) {
        mattersSimple = "This is like giving your calculator access to your text messages and microphone.";
      } else {
        mattersSimple = "This is simple utility hardware seeking general system tools purely to load screens offline.";
      }
    } else if (normName === "google maps") {
      mattersSimple = "This is similar to sharing your location with a navigation app so it can guide you.";
    } else if (normName === "whatsapp") {
      mattersSimple = "This is like allowing a messaging app to access your contacts and camera to send messages and media.";
    } else if (normName === "google chrome") {
      mattersSimple = "This is similar to giving a web browser temporary access to your location and microphone when required.";
    } else if (normName === "youtube") {
      mattersSimple = "This is similar to allowing a video streaming app to access media storage for offline downloads and your microphone for voice searching.";
    } else if (normName === "instagram" || normName.includes("filters pro")) {
      mattersSimple = "This is like giving photo/video capture and storage access to a social network tracker, along with optional location tracking.";
    } else if (normName === "truecaller") {
      mattersSimple = "This is like giving background dialers permanent access to read your entire contacts book, phone state logs, and personal text messages.";
    } else {
      if (hasSMS && hasMic) {
        mattersSimple = `This is like giving your utility app access to your private text messages and microphone environment triggers.`;
      } else if (hasSMS && hasContacts) {
        mattersSimple = `This is like giving this client full unrequested permissions to scan your sensitive SMS verification alerts and contact lists.`;
      } else if (hasGPS) {
        mattersSimple = `This is similar to allowing this category app to track your physical coordinates during background routes.`;
      } else if (permissions.length > 0) {
        mattersSimple = `This is like handing temporary permissions to display basic media modules or run active background system signals.`;
      } else {
        mattersSimple = `This sandboxed client runs fully closed inside local device bounds with absolute privacy.`;
      }
    }

    // 3. UNIQUE RISK ANALYSIS RATINGS PERCENTAGES
    const permissionRisk = Math.min(100, Math.max(12, 
      (permissions.length * 14) + (hasSMS ? 30 : 0) + (hasGPS ? 15 : 0)
    ));

    const sensitiveDataAccess = Math.min(100, Math.max(8,
      (hasSMS ? 45 : 0) + (hasContacts ? 28 : 0) + (hasGPS ? 22 : 0) + (hasMic ? 12 : 0)
    ));

    const networkTelemetry = Math.min(100, Math.max(15,
      (permissions.includes("INTERNET") ? 55 : 20) + (permissions.length * 8)
    ));

    // 4. UNIQUE RECOMMENDED ALTERNATIVES
    let alternative = {
      name: "No verified privacy-friendly alternative found.",
      score: 0,
      why: ""
    };

    let matchedKey = "";
    for (const key of Object.keys(ALTERNATIVES_MAP)) {
      if (normName.includes(key)) {
        matchedKey = key;
        break;
      }
    }

    if (matchedKey) {
      alternative = ALTERNATIVES_MAP[matchedKey];
    }

    return {
      ...preset,
      score,
      verdict,
      explanation: `Configured on independent evaluation heuristics mapping ${category} expectations.`,
      mattersSimple,
      permissionRisk,
      sensitiveDataAccess,
      networkTelemetry,
      alternative
    };
  };

  const statA = getAppStatsDef(appA);
  const statB = getAppStatsDef(appB);

  const getVerdictBadge = (verdict: "Safe" | "Risky" | "Dangerous") => {
    switch (verdict) {
      case "Safe":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/60 font-font-sans">
            <ShieldCheck className="h-3.5 w-3.5" /> Low Risk
          </span>
        );
      case "Risky":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400 border border-orange-200 dark:border-orange-900/60 font-font-sans">
            <AlertTriangle className="h-3.5 w-3.5" /> Medium Risk
          </span>
        );
      case "Dangerous":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-755 text-rose-700 dark:bg-rose-950/40 dark:text-rose-450 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60 font-font-sans">
            <ShieldAlert className="h-3.5 w-3.5" /> High Risk
          </span>
        );
    }
  };

  return (
    <div className={`space-y-6 ${darkMode ? "text-slate-100" : "text-slate-800"}`}>
      
      {/* HEADER SECTION */}
      <div className={`p-6 rounded-3xl border ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"} shadow-sm`}>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold flex items-center gap-2">
              <ArrowLeftRight className="h-5 w-5 text-blue-600" />
              <span>Smart Comparison Matrix</span>
            </h3>
            <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              Select any two mobile application blueprints below to inspect side-by-side privacy scores and necessary permissions.
            </p>
          </div>
          <button
            onClick={onNavigateToScan}
            className="self-start md:self-center bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-full transition-all shadow-sm"
          >
            ← Back to Scan Center
          </button>
        </div>

        {/* SELECTORS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className={`p-4 rounded-2xl border ${darkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
              🔵 Application A (Baseline)
            </label>
            <select
              value={appA}
              onChange={(e) => setAppA(e.target.value)}
              className={`w-full rounded-xl border p-2.5 text-xs font-bold ${
                darkMode ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-slate-250 text-slate-800"
              }`}
            >
              {PRESET_APPS_FOR_SCANNING.map((app) => (
                <option key={app.name} value={app.name}>
                  {app.name} ({app.category})
                </option>
              ))}
            </select>
          </div>

          <div className={`p-4 rounded-2xl border ${darkMode ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"}`}>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-mono">
              🟢 Application B (Challenger)
            </label>
            <select
              value={appB}
              onChange={(e) => setAppB(e.target.value)}
              className={`w-full rounded-xl border p-2.5 text-xs font-bold ${
                darkMode ? "bg-slate-900 border-slate-700 text-white" : "bg-white border-slate-250 text-slate-805"
              }`}
            >
              {PRESET_APPS_FOR_SCANNING.map((app) => (
                <option key={app.name} value={app.name}>
                  {app.name} ({app.category})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* CORE COMPARISON BENTO GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* APP A REPORT */}
        <div className={`p-6 rounded-3xl border space-y-6 ${
          darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
        } shadow-sm overflow-hidden relative`}>
          <div className="flex items-center justify-between border-b pb-4 border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-500">
                App A: {statA.category}
              </span>
              <h4 className="text-xl font-bold mt-1 tracking-tight capitalize">{statA.name}</h4>
            </div>
            {getVerdictBadge(statA.verdict)}
          </div>

          {/* safety circle progress meter */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-slate-950/40 border border-neutral-100 dark:border-slate-850">
            <div className="relative flex items-center justify-center">
              <svg className="h-16 w-16 transform -rotate-90">
                <circle cx="32" cy="32" r="28" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="5" fill="transparent" />
                <circle
                  cx="32" cy="32" r="28"
                  className={`transition-all duration-1000 ${
                    statA.verdict === "Safe" ? "stroke-emerald-500" :
                    statA.verdict === "Risky" ? "stroke-orange-500" : "stroke-rose-500"
                  }`}
                  strokeWidth="5" fill="transparent" strokeDasharray={175} strokeDashoffset={175 - (175 * statA.score) / 100}
                />
              </svg>
              <span className="absolute text-sm font-bold font-mono text-slate-800 dark:text-slate-100">{statA.score}</span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold tracking-wider">Privacy Rating Score</span>
              <p className="text-xs font-semibold leading-relaxed mt-0.5">
                {statA.score >= 80 ? "Safe Experience" : statA.score >= 50 ? "Use with Care" : "Hostile Risk Level"}
              </p>
            </div>
          </div>

          {/* Diagnostic breakdown lists */}
          <div className="space-y-3.5">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Simulated Privacy Risks Analysis</h5>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Permissions Footprint</span>
                  <span className="font-mono">{statA.permissionRisk}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${statA.verdict === "Safe" ? "bg-emerald-500" : statA.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"}`} 
                    style={{ width: `${statA.permissionRisk}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Sensitive Data Exposure</span>
                  <span className="font-mono">{statA.sensitiveDataAccess}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${statA.verdict === "Safe" ? "bg-emerald-500" : statA.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"}`} 
                    style={{ width: `${statA.sensitiveDataAccess}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Network Transmission Sockets</span>
                  <span className="font-mono">{statA.networkTelemetry}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${statA.verdict === "Safe" ? "bg-emerald-500" : statA.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"}`} 
                    style={{ width: `${statA.networkTelemetry}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Requested permissions */}
          <div className="space-y-2">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Audited System Privileges</h5>
            <div className="flex flex-wrap gap-1.5">
              {statA.permissions.map((p) => {
                const detail = AVAILABLE_PERMISSIONS.find(api => api.key === p);
                return (
                  <span 
                    key={p} 
                    title={detail?.description}
                    className={`text-[10px] font-bold rounded-lg px-2 py-1 border cursor-help uppercase ${
                      detail?.dangerLevel === "High" 
                        ? "bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/30 dark:border-rose-900/40 dark:text-rose-300"
                        : detail?.dangerLevel === "Medium"
                        ? "bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-950/30 dark:border-orange-900/40 dark:text-orange-300"
                        : "bg-slate-50 border-slate-250 text-slate-655 dark:bg-slate-800/50 dark:border-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {p.replace("ACCESS_", "").replace("READ_", "").replace("WRITE_", "")}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Explain to Non-Technical */}
          <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
            statA.verdict === "Dangerous" 
              ? "bg-rose-50/40 border-rose-100 text-rose-900 dark:bg-rose-950/20 dark:border-rose-950 dark:text-rose-300"
              : statA.verdict === "Risky"
              ? "bg-orange-50/40 border-orange-100 text-orange-900 dark:bg-orange-950/20 dark:border-orange-950 dark:text-orange-300"
              : "bg-emerald-50/40 border-emerald-100 text-emerald-999 dark:bg-emerald-950/20 dark:border-emerald-950 dark:text-emerald-300"
          }`}>
            <span className="font-bold flex items-center gap-1.5 mb-1 text-[11px]">
              👶 Beginner Analogy Description:
            </span>
            "{statA.mattersSimple}"
          </div>

          {/* Clean alternatives suggestion */}
          <div className={`p-4 rounded-2xl border space-y-1 bg-blue-50/40 border-blue-100 dark:bg-blue-950/20 dark:border-blue-950`}>
            <span className="text-[9px] font-bold font-mono uppercase text-blue-600 block">Recommended Alternative App</span>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">{statA.alternative.name}</span>
              {statA.alternative.score > 0 && (
                <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-1.5 py-0.5 rounded border border-emerald-100 dark:bg-emerald-950/25 dark:text-emerald-400 dark:border-emerald-900/60">
                  {statA.alternative.score}% Safe
                </span>
              )}
            </div>
            {statA.alternative.why && (
              <p className="text-[10px] text-slate-500 leading-normal italic select-none">"{statA.alternative.why}"</p>
            )}
          </div>
        </div>

        {/* APP B REPORT */}
        <div className={`p-6 rounded-3xl border space-y-6 ${
          darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
        } shadow-sm overflow-hidden relative`}>
          <div className="flex items-center justify-between border-b pb-4 border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-500">
                App B: {statB.category}
              </span>
              <h4 className="text-xl font-bold mt-1 tracking-tight capitalize">{statB.name}</h4>
            </div>
            {getVerdictBadge(statB.verdict)}
          </div>

          {/* safety circle progress meter */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 dark:bg-slate-950/40 border border-neutral-100 dark:border-slate-850">
            <div className="relative flex items-center justify-center">
              <svg className="h-16 w-16 transform -rotate-90">
                <circle cx="32" cy="32" r="28" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="5" fill="transparent" />
                <circle
                  cx="32" cy="32" r="28"
                  className={`transition-all duration-1000 ${
                    statB.verdict === "Safe" ? "stroke-emerald-500" :
                    statB.verdict === "Risky" ? "stroke-orange-500" : "stroke-rose-500"
                  }`}
                  strokeWidth="5" fill="transparent" strokeDasharray={175} strokeDashoffset={175 - (175 * statB.score) / 100}
                />
              </svg>
              <span className="absolute text-sm font-bold font-mono text-slate-800 dark:text-slate-100">{statB.score}</span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 font-mono uppercase font-bold tracking-wider">Privacy Rating Score</span>
              <p className="text-xs font-semibold leading-relaxed mt-0.5">
                {statB.score >= 80 ? "Safe Experience" : statB.score >= 50 ? "Use with Care" : "Hostile Risk Level"}
              </p>
            </div>
          </div>

          {/* Diagnostic breakdown lists */}
          <div className="space-y-3.5">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Simulated Privacy Risks Analysis</h5>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Permissions Footprint</span>
                  <span className="font-mono">{statB.permissionRisk}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${statB.verdict === "Safe" ? "bg-emerald-500" : statB.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"}`} 
                    style={{ width: `${statB.permissionRisk}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Sensitive Data Exposure</span>
                  <span className="font-mono">{statB.sensitiveDataAccess}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${statB.verdict === "Safe" ? "bg-emerald-500" : statB.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"}`} 
                    style={{ width: `${statB.sensitiveDataAccess}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span>Network Transmission Sockets</span>
                  <span className="font-mono">{statB.networkTelemetry}%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${statB.verdict === "Safe" ? "bg-emerald-500" : statB.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"}`} 
                    style={{ width: `${statB.networkTelemetry}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Requested permissions */}
          <div className="space-y-2">
            <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Audited System Privileges</h5>
            <div className="flex flex-wrap gap-1.5">
              {statB.permissions.map((p) => {
                const detail = AVAILABLE_PERMISSIONS.find(api => api.key === p);
                return (
                  <span 
                    key={p} 
                    title={detail?.description}
                    className={`text-[10px] font-bold rounded-lg px-2 py-1 border cursor-help uppercase ${
                      detail?.dangerLevel === "High" 
                        ? "bg-rose-50 border-rose-200 text-rose-700 dark:bg-rose-950/30 dark:border-rose-900/40 dark:text-rose-300"
                        : detail?.dangerLevel === "Medium"
                        ? "bg-orange-50 border-orange-200 text-orange-700 dark:bg-orange-950/30 dark:border-orange-900/40 dark:text-orange-300"
                        : "bg-slate-50 border-slate-250 text-slate-655 dark:bg-slate-800/50 dark:border-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {p.replace("ACCESS_", "").replace("READ_", "").replace("WRITE_", "")}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Explain to Non-Technical */}
          <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
            statB.verdict === "Dangerous" 
              ? "bg-rose-50/40 border-rose-100 text-rose-900 dark:bg-rose-950/20 dark:border-rose-950 dark:text-rose-300"
              : statB.verdict === "Risky"
              ? "bg-orange-50/40 border-orange-100 text-orange-900 dark:bg-orange-950/20 dark:border-orange-950 dark:text-orange-300"
              : "bg-emerald-50/40 border-emerald-100 text-emerald-999 dark:bg-emerald-950/20 dark:border-emerald-950 dark:text-emerald-300"
          }`}>
            <span className="font-bold flex items-center gap-1.5 mb-1 text-[11px]">
              👶 Beginner Analogy Description:
            </span>
            "{statB.mattersSimple}"
          </div>

          {/* Clean alternatives suggestion */}
          <div className={`p-4 rounded-2xl border space-y-1 bg-blue-50/40 border-blue-100 dark:bg-blue-950/20 dark:border-blue-950`}>
            <span className="text-[9px] font-bold font-mono uppercase text-blue-600 block">Recommended Alternative App</span>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold">{statB.alternative.name}</span>
              {statB.alternative.score > 0 && (
                <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-1.5 py-0.5 rounded border border-emerald-100 dark:bg-emerald-950/25 dark:text-emerald-400 dark:border-emerald-900/60">
                  {statB.alternative.score}% Safe
                </span>
              )}
            </div>
            {statB.alternative.why && (
              <p className="text-[10px] text-slate-500 leading-normal italic select-none">"{statB.alternative.why}"</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
