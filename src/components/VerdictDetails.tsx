/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  ShieldCheck, ShieldAlert, AlertTriangle, Info, HelpCircle, 
  Trash2, Settings, Ban, EyeOff, Sparkles, CheckCircle2, ArrowRight,
  Database, Cpu, Wifi, Radio, Download, Share2, Search, Baby, 
  FileText, Check, Shield, Sliders 
} from "lucide-react";
import { AppScanResult, PrivacyVerdict } from "../types";

interface VerdictDetailsProps {
  result: AppScanResult;
  activeMode: "normal" | "privacy" | "expert";
}

// Global dictionary for permission classifications and risk analogies
const DETAILED_PERMISSION_METERS: Record<string, { dangerLevel: "High" | "Medium" | "Low"; category: string; description: string; impact: string }> = {
  "ACCESS_FINE_LOCATION": {
    dangerLevel: "High",
    category: "Sensors & GPS",
    description: "Determines physical latitude/longitude coordinates up to 3 meters.",
    impact: "Can build precise maps of user's home address, physical routines, and retail visits."
  },
  "READ_CONTACTS": {
    dangerLevel: "High",
    category: "Identity & Social",
    description: "Inspects name catalogs, telephone indices, and emails.",
    impact: "Can map user's entire social circle and trace communication graphs without consent."
  },
  "READ_SMS": {
    dangerLevel: "High",
    category: "Communications",
    description: "Reads incoming and archived SMS strings.",
    impact: "Extremely hostile capability. Can capture financial verification codes & OTP passwords."
  },
  "RECORD_AUDIO": {
    dangerLevel: "High",
    category: "Sensors & Audio",
    description: "Activates microphone recording arrays in standby.",
    impact: "Enables ambient listening profiles, acoustic profiling of spaces, and speech harvesting."
  },
  "CAMERA": {
    dangerLevel: "Medium",
    category: "Sensors & Photo",
    description: "Powers cameras for digital frames or video captures.",
    impact: "Required for cameras, but represents unnecessary leaks on static calculator widgets."
  },
  "WRITE_EXTERNAL_STORAGE": {
    dangerLevel: "Medium",
    category: "Files & Storage",
    description: "Modifies directories and reads documents or logs.",
    impact: "Exposes private downloaded files, cached spreadsheets, and private media caches."
  },
  "INTERNET": {
    dangerLevel: "Low",
    category: "Network Protocols",
    description: "Transfers outbound network telemetry packages.",
    impact: "Required for web calls, but serves as the primary gateway for transmitting tracked data."
  },
  "VIBRATE": {
    dangerLevel: "Low",
    category: "Device Haptics",
    description: "Triggers minor mechanical feedback shaking.",
    impact: "Zero privacy risks mapped. Safe operational utility."
  }
};

export default function VerdictDetails({ result, activeMode }: VerdictDetailsProps) {
  const [selectedActionMessage, setSelectedActionMessage] = React.useState<string | null>(null);
  
  // States for new interactive functions
  const [beginnerMode, setBeginnerMode] = React.useState(false);
  const [permissionQuery, setPermissionQuery] = React.useState("");
  const [riskFilter, setRiskFilter] = React.useState<"All" | "High" | "Medium" | "Low">("All");
  const [hoveredGlossary, setHoveredGlossary] = React.useState<string | null>(null);
  const [activeExplainId, setActiveExplainId] = React.useState<string | null>(null);
  const [shareToast, setShareToast] = React.useState<string | null>(null);

  const triggerActionSim = (actionName: string, consequence: string) => {
    setSelectedActionMessage(`[Simulated] "${actionName}" executed: ${consequence}`);
    setTimeout(() => setSelectedActionMessage(null), 5000);
  };

  const currentPermissionsList = result.benchmarking.unnecessaryPermissions.concat(result.benchmarking.normalPermissions).filter(p => p !== "None required");
  // Default fallback permissions list if blank
  const permissionsToProcess = currentPermissionsList.length > 0 ? currentPermissionsList : ["INTERNET"];

  // Glossary tooltips dictionary for privacy jargon
  const TECHNICAL_GLOSSARY: Record<string, string> = {
    "ACCESS_FINE_LOCATION": "Precise GPS location. Can trace physical routes, home locations, and coordinate matching.",
    "READ_CONTACTS": "A complete inventory of storage numbers, contact relations, and communication directories.",
    "READ_SMS": "Reads incoming OTP passwords, 2FA triggers, and personal chat histories.",
    "RECORD_AUDIO": "Grants Access to microphone recording, possibly allowing ambient environment and acoustic scanning.",
    "CAMERA": "Physical camera trigger. Suspicious for widgets and calculators.",
    "WRITE_EXTERNAL_STORAGE": "Read/write access to user photos, logs, databases and locally saved files.",
    "INTERNET": "Ability to send data packets over network ports to cloud trackers and background CDNs.",
    "heuristics": "Rules-of-thumb tracking patterns which flag potential virus, spyware, or coordinate telemetry behavior.",
    "anomaly": "A security behavior which varies greatly from baseline industry averages of similar applications.",
    "telemetry": "Anonymous tracking metrics which describe user interactions, clicks, location, and hardware."
  };

  const getVerdictStyles = (verdict: PrivacyVerdict) => {
    switch (verdict) {
      case "Safe":
        return {
          bg: "bg-emerald-50/40 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-800",
          text: "text-emerald-700 dark:text-emerald-400",
          accent: "text-emerald-600",
          border: "border-emerald-150",
          ring: "ring-emerald-500/10",
          icon: ShieldCheck,
          label: "LOW RISK ASSIGNED"
        };
      case "Risky":
        return {
          bg: "bg-orange-50/40 border-orange-200 dark:bg-orange-950/20 dark:border-orange-850",
          text: "text-orange-700 dark:text-orange-400",
          accent: "text-orange-600",
          border: "border-orange-150",
          ring: "ring-orange-500/10",
          icon: AlertTriangle,
          label: "USE WITH CAUTION"
        };
      case "Dangerous":
        return {
          bg: "bg-rose-50/40 border-rose-200 dark:bg-rose-950/20 dark:border-rose-900",
          text: "text-rose-700 dark:text-rose-455 dark:text-rose-400",
          accent: "text-rose-600",
          border: "border-rose-150",
          ring: "ring-rose-500/10",
          icon: ShieldAlert,
          label: "HIGH PRIVACY THREAT"
        };
    }
  };

  const styles = getVerdictStyles(result.verdict);
  const IconComponent = styles.icon;

  // Compile Markdown report download payload
  const handleDownloadReportFile = () => {
    const textReport = `========================
GUARDLENS DIAGNOSTIC REPORT
========================
App Scanned: ${result.appName}
Package: ${result.packageName || "Unknown"}
Category: ${result.category}
Analysis Date: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}

OVERALL VERDICT: ${result.verdict}
PRIVACY SCORE: ${result.score}/100 
CONFIDENCE INDICATOR: ${result.confidence}%

------------------------
THREAT EVALUATION:
"${result.why}"

MATTERS FOR PRIVACY:
${result.mattersToYou}

STANDARD BASELINE USAGE:
- standard expected: ${result.benchmarking.normalPermissions.join(", ") || "None"}
- mismatched flagged: ${result.benchmarking.unnecessaryPermissions.join(", ") || "None"}

EXPERT RUNTIME METRICS:
- Standby data activity: ${result.advancedMetrics.backgroundData}
- Write out cycles: ${result.advancedMetrics.transmissionFrequency}
- Anomalies: ${result.advancedMetrics.anomalies.join("; ") || "None"}
- Static heuristics: ${result.advancedMetrics.heuristicsMatched.join("; ") || "None"}

------------------------
RECOMMENDED ACTION CHECKLIST
${result.recommActions.map((action, idx) => `${idx + 1}. ${action}`).join("\n")}

========================
Report generated by GuardLens Security Suite.
`;
    const element = document.createElement("a");
    const file = new Blob([textReport], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${result.appName.toLowerCase().replace(/\s+/g, "_")}_privacy_audit.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setShareToast("📥 Report summary downloaded successfully as .txt document!");
    setTimeout(() => setShareToast(null), 4000);
  };

  // Generate simulated clipboard share link
  const handleShareReportLinkSim = () => {
    const origin = window.location.origin;
    const shareUrl = `${origin}/?app=${encodeURIComponent(result.appName)}&score=${result.score}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareUrl).then(() => {
      setShareToast("🔗 Diagnostic share dynamic link copied to clipboard!");
      setTimeout(() => setShareToast(null), 4000);
    }).catch(() => {
      alert(`Share Link generated: ${shareUrl}`);
    });
  };

  // Beginner analogies
  const getBeginnerAnalogyText = () => {
    const ratingScore = result.score;
    if (ratingScore >= 80) {
      return "👶 Child-Friendly Analogy: This app acts like a nice postman who only knocks on your door when they actually have a package to hand over, then immediately waves goodbye and walks off.";
    }
    if (ratingScore >= 50) {
      return "👶 Child-Friendly Analogy: This app acts like a security guard who asks to make a photocopy of your social security card and keep three phone numbers of your cousins just to let you use a basic plastic swing.";
    }
    return "👶 Child-Friendly Analogy: This app behaves like a nosy stranger who unlocks your lock box, takes snapshots of all your personal handwritten diaries, and runs away to sell them to advertisers.";
  };

  // Diagnostic breakdown metrics
  const calculatedMetrics = {
    permissionsRisk: result.score < 50 ? 85 : result.score < 80 ? 55 : 15,
    sensitiveDataAccess: result.score < 50 ? 90 : result.score < 80 ? 40 : 10,
    networkTransmission: result.score < 50 ? 98 : result.score < 80 ? 65 : 8,
  };

  return (
    <div id="verdict-report-view" className="space-y-6 text-slate-800 dark:text-slate-100">
      
      {/* EXCEL TOAST */}
      {shareToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-slate-800 text-white px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-2 font-medium text-xs leading-none">
          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500" />
          <span>{shareToast}</span>
        </div>
      )}

      {/* ACTION CONTROLS / SIMULATION ROW */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200 dark:border-slate-850">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setBeginnerMode(!beginnerMode)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
              beginnerMode 
                ? "bg-amber-600 text-white shadow-sm shadow-amber-200" 
                : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100"
            }`}
          >
            <Baby className="h-4 w-4" />
            <span>{beginnerMode ? "Analogy Active" : "Explain to Beginner"}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShareReportLinkSim}
            className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-205/65 dark:border-slate-800 rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-blue-600" />
            <span>Share Report</span>
          </button>

          <button
            onClick={handleDownloadReportFile}
            className="flex items-center gap-1.5 bg-white dark:bg-slate-900 border border-slate-205/65 dark:border-slate-800 rounded-full px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-blue-600" />
            <span>Download .TXT</span>
          </button>
        </div>
      </div>

      {/* 1. DETECT STATE: THE ENHANCED CARD */}
      <section id="detect-stage" className={`relative overflow-hidden rounded-3xl border ${styles.bg} p-6 shadow-sm transition-all`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4.5">
            <div className={`rounded-full bg-white dark:bg-slate-900 p-4 ring-4 ${styles.ring} border border-slate-100 dark:border-slate-800 shadow-sm`}>
              <IconComponent className={`h-11 w-11 ${styles.text}`} />
            </div>
            <div>
              <span className={`inline-block rounded-full bg-white dark:bg-slate-900 px-3 py-1 text-[10px] font-bold tracking-widest ${styles.text} border border-slate-250 dark:border-slate-850 uppercase shadow-sm`}>
                {styles.label}
              </span>
              <h3 className="text-2xl font-extrabold tracking-tight mt-1.5 capitalize">{result.appName}</h3>
              <p className="text-xs text-slate-500 mt-1">App Category: <strong className="text-slate-700 dark:text-slate-305 font-semibold">{result.category}</strong></p>
            </div>
          </div>

          {/* safety Score explanation meter */}
          <div className="flex items-center gap-4 bg-white dark:bg-slate-900 rounded-2xl px-5 py-4 border border-slate-200 dark:border-slate-800 min-w-[210px] justify-center md:justify-start shadow-sm">
            <div className="relative flex items-center justify-center">
              <svg className="h-16 w-16 transform -rotate-90">
                <circle cx="32" cy="32" r="28" className="stroke-slate-100 dark:stroke-slate-800" strokeWidth="5" fill="transparent" />
                <circle
                  cx="32" cy="32" r="28"
                  className={`transition-all duration-1000 ${
                    result.verdict === "Safe" ? "stroke-emerald-500" :
                    result.verdict === "Risky" ? "stroke-orange-500" : "stroke-rose-500"
                  }`}
                  strokeWidth="5" fill="transparent" strokeDasharray={175} strokeDashoffset={175 - (175 * result.score) / 100}
                />
              </svg>
              <span className="absolute text-base font-bold font-mono tracking-tighter text-slate-850 dark:text-white">{result.score}%</span>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono font-bold leading-none">Privacy Rating</span>
              <span className="text-sm font-bold text-slate-850 dark:text-white mt-1 block">
                {result.score >= 80 ? "🟢 Safe App" : result.score >= 50 ? "🟡 Use Caution" : "🔴 Unsafe App"}
              </span>
              <span className="block text-[8px] text-slate-450 leading-tight mt-1 max-w-[120px]">
                This score represents how safe an app appears based on permissions.
              </span>
            </div>
          </div>
        </div>

        {/* Prediction Accuracy Indicator */}
        <div className="mt-5 border-t border-slate-200/50 dark:border-slate-800 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <div className="italic text-slate-600 dark:text-slate-400">
            <span className="font-bold text-slate-800 dark:text-slate-200 not-italic">Verdict:</span> "{result.why}"
          </div>
          <div className="flex items-center gap-1.5 self-end sm:self-center font-mono text-[10px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-full">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-slate-500 uppercase font-bold tracking-wider">Confidence Index:</span>
            <span className="text-blue-600 dark:text-blue-400 font-bold">{result.confidence}% Accurate</span>
          </div>
        </div>
      </section>

      {/* BEGINNER ANALOGY TRANSLATION BAR */}
      {beginnerMode && (
        <div className="p-5 rounded-3xl border border-amber-200 bg-amber-50/50 text-amber-950 text-xs leading-relaxed font-medium animate-fade-in flex items-start gap-3 shadow-sm shadow-amber-50">
          <Baby className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold uppercase tracking-wider text-[10px] block">Plain-English Analogy Explanation</span>
            <p className="text-xs text-amber-900">{getBeginnerAnalogyText()}</p>
          </div>
        </div>
      )}

      {/* BENTO SECTION: RISK BREAKDOWN & PRIVACY BAR METERS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* PRIVACY RISK BREAKDOWN */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4 md:col-span-1">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
            <FileText className="h-4.5 w-4.5 text-blue-600" />
            <span>Risk Breakdown Analysis</span>
          </h4>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className="text-xs">Permissions Footprint Impact</span>
                <span className="font-mono text-[11px] text-slate-500">{calculatedMetrics.permissionsRisk}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    result.verdict === "Safe" ? "bg-emerald-500" :
                    result.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"
                  }`}
                  style={{ width: `${calculatedMetrics.permissionsRisk}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className="text-xs">Sensitive Data Exposure</span>
                <span className="font-mono text-[11px] text-slate-500">{calculatedMetrics.sensitiveDataAccess}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    result.verdict === "Safe" ? "bg-emerald-500" :
                    result.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"
                  }`} 
                  style={{ width: `${calculatedMetrics.sensitiveDataAccess}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center text-xs font-semibold mb-1">
                <span className="text-xs">Background Network Usage</span>
                <span className="font-mono text-[11px] text-slate-500">{calculatedMetrics.networkTransmission}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    result.verdict === "Safe" ? "bg-emerald-500" :
                    result.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"
                  }`} 
                  style={{ width: `${calculatedMetrics.networkTransmission}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* PERMISSIONS SEVERITY SECTOR WITH SEARCH FILTER */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4 md:col-span-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
              <Sliders className="h-4.5 w-4.5 text-blue-605 text-blue-600" />
              <span>Permission Severity Registry</span>
            </h4>

            {/* SEVERITY FILTERS GRID */}
            <div className="flex gap-1 bg-slate-100 dark:bg-slate-950 p-0.5 rounded-lg border border-slate-200 dark:border-slate-800">
              {["All", "High", "Medium", "Low"].map((level) => (
                <button
                  key={level}
                  onClick={() => setRiskFilter(level as any)}
                  className={`px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${
                    riskFilter === level
                      ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* PERMISSION INPUT SEARCH BAR */}
          <div className="relative flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={permissionQuery}
              onChange={(e) => setPermissionQuery(e.target.value)}
              placeholder="Filter audited permissions list..."
              className="w-full bg-transparent text-xs text-slate-805 dark:text-slate-100 py-1.5 pl-8 pr-3 focus:outline-none placeholder-slate-400 pointer-events-auto"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-56 overflow-y-auto scrollbar-thin pr-1">
            {permissionsToProcess
              .map((p) => ({ key: p, blueprint: DETAILED_PERMISSION_METERS[p] || { dangerLevel: "Low", category: "General", description: "Standard utility query.", impact: "No serious telemetry noted." } }))
              .filter(({ key, blueprint }) => {
                const matchesSearch = key.toLowerCase().includes(permissionQuery.toLowerCase()) || blueprint.description.toLowerCase().includes(permissionQuery.toLowerCase());
                const matchesFilter = riskFilter === "All" || blueprint.dangerLevel === riskFilter;
                return matchesSearch && matchesFilter;
              })
              .map(({ key, blueprint }) => {
                const isHovered = hoveredGlossary === key;
                return (
                  <div 
                    key={key} 
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/20 relative group hover:shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-1.5">
                      <div className="overflow-hidden">
                        <span className="text-xs font-bold text-slate-900 dark:text-white block truncate uppercase">{key.replace("ACCESS_", "").replace("READ_", "").replace("WRITE_", "")}</span>
                        <span className="text-[9px] text-slate-400 font-medium tracking-wide leading-none">{blueprint.category}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveExplainId(activeExplainId === key ? null : key)}
                        onMouseEnter={() => setHoveredGlossary(key)}
                        onMouseLeave={() => setHoveredGlossary(null)}
                        className="rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 p-1 text-slate-400 hover:text-slate-800 cursor-pointer"
                      >
                        <HelpCircle className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-normal mt-1.5 select-none">{blueprint.description}</p>
                    
                    {/* SEVERITY METER COLORED BAR */}
                    <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-150 dark:border-slate-850">
                      <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase font-mono tracking-wider ${
                        blueprint.dangerLevel === "High" ? "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400" :
                        blueprint.dangerLevel === "Medium" ? "bg-orange-50 text-orange-700 dark:bg-orange-950 dark:text-orange-400" :
                        "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400"
                      }`}>
                        {blueprint.dangerLevel} Danger
                      </span>
                      <div className="flex-1 bg-slate-200 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            blueprint.dangerLevel === "High" ? "bg-rose-500" :
                            blueprint.dangerLevel === "Medium" ? "bg-orange-500" : "bg-emerald-500"
                          }`}
                          style={{ width: blueprint.dangerLevel === "High" ? "100%" : blueprint.dangerLevel === "Medium" ? "60%" : "20%" }}
                        />
                      </div>
                    </div>

                    {/* Popover glossary notes */}
                    {(isHovered || activeExplainId === key) && (
                      <div className="absolute inset-0 z-10 bg-slate-900 border border-slate-800 text-white rounded-2xl p-3 text-[11px] leading-relaxed flex flex-col justify-between shadow-lg">
                        <div>
                          <strong className="text-orange-400 uppercase font-bold text-[9px] tracking-wider block mb-1">Privacy Threat Exposure:</strong>
                          <p className="text-slate-200 leading-relaxed italic">"{blueprint.impact}"</p>
                        </div>
                        <button 
                          onClick={() => setActiveExplainId(null)}
                          className="self-end text-[9px] text-blue-400 underline font-semibold mt-1"
                        >
                          Got It
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

            {permissionsToProcess.length === 0 && (
              <div className="sm:col-span-2 text-center py-6 text-slate-400">
                No sensitivities checked inside packaging manifest.
              </div>
            )}
          </div>
        </section>
      </div>

      {/* 2. EXPLAIN STATE: WHY THIS RISKY & IMPACT */}
      <section id="explain-stage" className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-sm">
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
          <Info className="h-4.5 w-4.5 text-blue-600" />
          <span>Explain: Behavioral Diagnostics</span>
        </h4>

        {/* NORMAL USER MODE */}
        {activeMode === "normal" && (
          <div className="space-y-4 animate-fade-in">
            <div className={`rounded-2xl p-5 border ${
              result.verdict === "Dangerous" ? "bg-rose-50/40 border-rose-100 text-rose-950 dark:bg-rose-950/20 dark:border-rose-950/60 dark:text-rose-300" : 
              result.verdict === "Risky" ? "bg-orange-50/40 border-orange-100 text-orange-950 dark:bg-orange-950/20 dark:border-orange-950/60 dark:text-orange-300" : 
              "bg-emerald-50/40 border-emerald-100 text-emerald-999 dark:bg-emerald-950/20 dark:border-emerald-950/60 dark:text-emerald-300"
            }`}>
              <h5 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                ⚠️ Why this matters to you
              </h5>
              <p className="text-sm leading-relaxed">
                {result.mattersToYou}
              </p>
            </div>

            {/* Simulated hardware warning triggers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-2">
              <div className="p-4 bg-slate-50/60 dark:bg-slate-950/50 rounded-2xl border border-slate-200/80 dark:border-slate-850">
                <span className="text-xs font-bold text-slate-850 dark:text-white block">🔋 Battery Impact Analysis</span>
                <p className="text-[11px] text-slate-505 dark:text-slate-400 mt-1 leading-relaxed">
                  Persistent background network timers trigger device processor wake-locks, resulting in above-average operational drain.
                </p>
              </div>
              <div className="p-4 bg-slate-50/60 dark:bg-slate-950/50 rounded-2xl border border-slate-200/80 dark:border-slate-850">
                <span className="text-xs font-bold text-slate-850 dark:text-white block">📡 Telemetry Sockets</span>
                <p className="text-[11px] text-slate-505 dark:text-slate-400 mt-1 leading-relaxed">
                  Built-in analytical libraries stream configuration coordinate bundles to advertising tracking registries.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* PRIVACY REPORT MODE */}
        {activeMode === "privacy" && (
          <div className="space-y-4 animate-fade-in">
            {/* Category Benchmarking */}
            <div className="rounded-2xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 p-4">
              <h5 className="text-[10px] font-bold text-blue-800 dark:text-blue-300 uppercase tracking-widest mb-1.5">Category Benchmarking: {result.category}</h5>
              <p className="text-xs text-blue-900 dark:text-blue-200 leading-relaxed">
                {result.benchmarking.explanation}
              </p>
            </div>

            {/* Mismatched indicator logic */}
            <div>
              <span className="block text-xs font-bold text-slate-805 dark:text-white uppercase tracking-wider mb-2 font-mono">Permission Mismatch Audit</span>
              <div className="space-y-2">
                {result.benchmarking.unnecessaryPermissions.length > 0 ? (
                  result.benchmarking.unnecessaryPermissions.map((perm) => (
                    <div key={perm} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-rose-50/30 dark:bg-rose-950/10 border border-rose-100 dark:border-rose-950">
                      <HelpCircle 
                        className="h-4.5 w-4.5 text-rose-500 mt-0.5 cursor-help"
                        onMouseEnter={() => setHoveredGlossary(perm)}
                        onMouseLeave={() => setHoveredGlossary(null)}
                      />
                      <div className="relative">
                        <span className="text-xs font-bold text-rose-700 dark:text-rose-400">{perm}</span>
                        <p className="text-[10px] text-rose-600 dark:text-rose-500 uppercase tracking-wider font-bold mt-0.5 animate-pulse">
                          ⚠️ Warning: Mismatch detected for category "{result.category}"
                        </p>
                        <p className="text-[11px] text-slate-600 dark:text-slate-350 mt-1">
                          This is highly unusual. Applications in this bracket generally operate with zero trace triggers for this protocol.
                        </p>

                        {/* Interactive Glossary tooltip */}
                        {hoveredGlossary === perm && (
                          <div className="absolute top-1/2 left-0 mt-3 z-50 w-64 p-3 bg-slate-900 border border-slate-800 rounded-xl shadow-xl text-xs text-slate-200">
                            <strong>Audit Note:</strong> {TECHNICAL_GLOSSARY[perm] || "Custom device privilege monitored."}
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex items-center gap-2 p-3.5 bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100 dark:border-emerald-900 rounded-2xl text-emerald-700 dark:text-emerald-400 text-xs font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>Baseline Mismatch Check: 100% matched to design specifications. No unnecessary permissions checked.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Normal category baseline */}
            <div className="p-3.5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
              <span className="block text-xs font-bold text-slate-600 dark:text-slate-400">Standard Category Baselines:</span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {result.benchmarking.normalPermissions.map((normPerm) => (
                  <span key={normPerm} className="rounded bg-white dark:bg-slate-900 px-2.5 py-1 text-[11px] text-slate-500 dark:text-slate-300 border border-slate-200 dark:border-slate-850 font-medium">
                    {normPerm}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* EXPERT / DEVELOPER MODE */}
        {activeMode === "expert" && (
          <div className="space-y-4 animate-fade-in">
            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-950 p-4 font-mono text-xs text-slate-600 dark:text-slate-300 space-y-2.5">
              <div className="flex items-center justify-between border-b border-slate-150 dark:border-slate-800 pb-2">
                <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1">
                  <Cpu className="h-3.5 w-3.5" /> Security Heuristics Core Log
                </span>
                <span className="text-[10px] text-slate-400 font-bold">Virtual Engine Trace</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-slate-450 block font-bold uppercase">Idle stand-by uplink state:</span>
                  <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-semibold">
                    <Database className="h-3.5 w-3.5 text-slate-400/80" />
                    <span>{result.advancedMetrics.backgroundData}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-slate-450 block font-bold uppercase">Socket write frequency:</span>
                  <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-semibold">
                    <Radio className="h-3.5 w-3.5 text-slate-400/85" />
                    <span>{result.advancedMetrics.transmissionFrequency}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-150 dark:border-slate-805 pt-2.5 space-y-1.5">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Matched Static Signature Rules:</span>
                <div className="flex flex-wrap gap-1.5">
                  {result.advancedMetrics.heuristicsMatched.length > 0 ? (
                    result.advancedMetrics.heuristicsMatched.map((h, i) => (
                      <span key={i} className="bg-rose-50 text-rose-700 border border-rose-100 dark:bg-rose-950 dark:text-rose-400 dark:border-rose-900 px-2 py-0.5 rounded text-[10px] font-bold">
                        {h}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-450 text-[10px]">No host signatures matched. Clean static sandbox compilation.</span>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-bold">Anomaly Trace Flags:</span>
                <ul className="list-disc list-inside space-y-1 text-slate-750 dark:text-slate-300 pl-1">
                  {result.advancedMetrics.anomalies.length > 0 ? (
                    result.advancedMetrics.anomalies.map((anom, i) => (
                      <li key={i} className="text-orange-650 dark:text-orange-400 font-bold leading-normal">{anom}</li>
                    ))
                  ) : (
                    <li className="text-slate-455 list-none font-semibold">Zero anomaly flags found in thread queue check.</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 3. ACTION PLAN: DEVICE CONSTRAINTS */}
      <section id="action-stage" className="rounded-3xl border border-slate-205 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-sm">
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
            <Settings className="h-4.5 w-4.5 text-blue-600" />
            <span>Action: Device Isolation Protocols</span>
          </h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Explicit command controls to isolate leaked coordinates or prevent unauthorized communications.
          </p>
        </div>

        {/* Feedback message display for simulated actions */}
        {selectedActionMessage && (
          <div className="rounded-xl bg-blue-50 dark:bg-blue-950 border border-blue-105 px-4 py-3 text-xs text-blue-700 dark:text-blue-300 font-semibold animate-pulse">
            {selectedActionMessage}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2">
          {/* Action 1: Uninstall */}
          <button
            onClick={() => triggerActionSim(
              "Uninstall recommendation", 
              `Dispatched Adb bundle package uninstall intent. Purged active hardware caches and terminated tasks.`
            )}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/20 p-4 text-slate-707 hover:border-rose-450 dark:hover:border-rose-900 hover:bg-rose-50/30 dark:hover:bg-rose-950/20 transition-all text-left group cursor-pointer pointer-events-auto shadow-sm"
          >
            <div className="rounded bg-rose-50 dark:bg-rose-950 p-2 text-rose-600 group-hover:bg-rose-100">
              <Trash2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-bold block text-slate-850 dark:text-white">Uninstall Package</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Purges app binary, files, and background logs.</span>
            </div>
          </button>

          {/* Action 2: Open Settings */}
          <button
            onClick={() => triggerActionSim(
              "Open app settings", 
              `Dispatched native activity settings payload for package ${result.packageName}. Settings overlay opened.`
            )}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/20 p-4 text-slate-705 hover:border-blue-400 dark:hover:border-blue-905 hover:bg-blue-50/30 dark:hover:bg-blue-950/20 transition-all text-left group cursor-pointer pointer-events-auto shadow-sm"
          >
            <div className="rounded bg-blue-50 dark:bg-blue-950/50 p-2 text-blue-600 group-hover:bg-blue-100">
              <Settings className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-bold block text-slate-850 dark:text-white">Open Settings</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Manage permissions and usage statistics.</span>
            </div>
          </button>

          {/* Action 3: Block permissions */}
          <button
            onClick={() => triggerActionSim(
              "Block permissions", 
              `Revoked OS permission manifest descriptors. Suspended active coordinates transmission.`
            )}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/20 p-4 text-slate-700 hover:border-orange-400 dark:hover:border-orange-900 hover:bg-orange-50/30 dark:hover:bg-orange-950/20 transition-all text-left group cursor-pointer pointer-events-auto shadow-sm"
          >
            <div className="rounded bg-orange-50 dark:bg-orange-950 p-2 text-orange-600 group-hover:bg-orange-100">
              <Ban className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-bold block text-slate-850 dark:text-white">Block Permissions</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Revokes active access to camera or location.</span>
            </div>
          </button>

          {/* Action 4: Ignore / false positive */}
          <button
            onClick={() => triggerActionSim(
              "Ignore / false positive", 
              `Cached bypass token. Whitelisted subsequent static checks.`
            )}
            className="flex items-center gap-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/20 p-4 text-slate-705 hover:border-slate-400 hover:bg-slate-100 transition-all text-left group cursor-pointer pointer-events-auto shadow-sm"
          >
            <div className="rounded bg-slate-100 dark:bg-slate-800 p-2 text-slate-500 group-hover:bg-slate-250">
              <EyeOff className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-xs font-bold block text-slate-850 dark:text-white">Ignore Warnings</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">Mutes alerts and registers safe bypass profile.</span>
            </div>
          </button>
        </div>

        {/* Action list summary */}
        <div className="rounded-2xl bg-slate-55 dark:bg-slate-955 bg-slate-50 p-4 text-[11px] text-slate-550 dark:text-slate-350 border border-slate-200 dark:border-slate-800 leading-relaxed font-semibold">
          <span className="font-extrabold text-slate-750 dark:text-slate-200 uppercase tracking-wilder text-[9px] block mb-1">Recommended Response Order:</span>
          <ul className="list-decimal list-inside space-y-1">
            {result.recommActions.map((action, i) => (
              <li key={i}>{action}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. RECOMMEND STATE: SAFER DESIGN ALTERNATIVES */}
      <section id="recommend-stage" className="rounded-3xl border border-slate-210 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-sm">
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none">
            <Sparkles className="h-4.5 w-4.5 text-blue-600" />
            <span>Recommend: Certified Clean Alternatives</span>
          </h4>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Privacy-focused alternatives. Replace target container requests with open-source parameters or offline utilities.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {result.alternatives.map((alt) => (
            <div key={alt.name} className="flex flex-col justify-between rounded-2xl bg-slate-50/45 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-805 p-4 transition-all hover:bg-white dark:hover:bg-slate-950 hover:shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-805 dark:text-white">{alt.name}</span>
                  <span className="inline-flex items-center text-[10px] font-bold text-emerald-700 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-450 px-2 py-0.5 rounded border border-emerald-150 dark:border-emerald-900">
                    {alt.score}% Safe
                  </span>
                </div>

                <p className="text-[11px] text-slate-505 dark:text-slate-400 leading-relaxed italic">
                  "{alt.why}"
                </p>
              </div>

              <div className="border-t border-slate-150 dark:border-slate-850 mt-3.5 pt-3.5 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {alt.permissions.length > 0 ? (
                    alt.permissions.map((p) => (
                      <span key={p} className="text-[9px] text-slate-500 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-1.5 py-0.5 rounded uppercase font-semibold">
                        {p}
                      </span>
                    ))
                  ) : (
                    <span className="text-[9px] text-emerald-700 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900 px-1.5 py-0.5 rounded font-mono font-bold">
                      Offline / Zero Privs
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => triggerActionSim(`Redirect to replacement "${alt.name}"`, "Initiated safe-install store redirection.")}
                  className="flex items-center gap-1 text-[11px] font-bold text-blue-650 hover:text-blue-700 dark:text-blue-400 cursor-pointer pointer-events-auto"
                >
                  <span>Install Alt</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
