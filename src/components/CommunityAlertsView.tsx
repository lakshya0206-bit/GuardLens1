/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AlertTriangle, Plus, Users, ShieldAlert, ShieldCheck } from "lucide-react";
import { CommunityReport } from "../types";

interface CommunityAlertsViewProps {
  reports: CommunityReport[];
  currentAppName?: string;
  currentCategory?: string;
  onAddReport: (report: { appName: string; category: string; issues: string[]; comment: string }) => void;
}

export default function CommunityAlertsView({
  reports,
  currentAppName = "",
  currentCategory = "Utilities",
  onAddReport
}: CommunityAlertsViewProps) {
  const [showAddForm, setShowAddForm] = React.useState(false);
  const [issues, setIssues] = React.useState<string[]>([]);
  const [comment, setComment] = React.useState("");
  const [customAppName, setCustomAppName] = React.useState(currentAppName);
  const [customCategory, setCustomCategory] = React.useState(currentCategory);
  const [successMsg, setSuccessMsg] = React.useState(false);

  React.useEffect(() => {
    if (currentAppName) {
      setCustomAppName(currentAppName);
    }
  }, [currentAppName]);

  React.useEffect(() => {
    if (currentCategory) {
      setCustomCategory(currentCategory);
    }
  }, [currentCategory]);

  const currentAppReports = reports.filter(
    (r) => r.appName.toLowerCase() === (currentAppName || customAppName).toLowerCase()
  );

  const reportCount = currentAppReports.length;

  const toggleIssue = (issue: string) => {
    if (issues.includes(issue)) {
      setIssues(issues.filter((i) => i !== issue));
    } else {
      setIssues([...issues, issue]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customAppName.trim()) return;

    onAddReport({
      appName: customAppName.trim(),
      category: customCategory,
      issues: issues.length > 0 ? issues : ["Unexpected behavior"],
      comment: comment.trim()
    });

    setIssues([]);
    setComment("");
    setSuccessMsg(true);
    setShowAddForm(false);
    setTimeout(() => setSuccessMsg(false), 4000);
  };

  const allIssuesFlattened = reports.flatMap((r) => r.issues);
  const issueCounts = allIssuesFlattened.reduce((acc, issue) => {
    acc[issue] = (acc[issue] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const topIssue = Object.keys(issueCounts).reduce((a, b) => (issueCounts[a] > issueCounts[b] ? a : b), "None");

  return (
    <div id="community-alerts-widget" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm text-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-150 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <h4 className="text-base font-bold text-slate-800">Crowdsourced Alerts Registry</h4>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Anonymous community reports directory containing monitored package anomaly reports.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setCustomAppName(currentAppName || "");
            setShowAddForm(!showAddForm);
          }}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-700 hover:bg-slate-100 hover:text-slate-800 font-bold transition-all cursor-pointer pointer-events-auto shadow-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Report Threat/Anomalies</span>
        </button>
      </div>

      {/* Success Notification */}
      {successMsg && (
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-emerald-50 border border-emerald-150 p-4 text-xs text-emerald-800 font-semibold shadow-inner">
          <ShieldCheck className="h-4.5 w-4.5 flex-shrink-0 text-emerald-600" />
          <span>Anonymous trace request dispatched! Community registry successfully updated.</span>
        </div>
      )}

      {/* Scan App Alert Status */}
      {(currentAppName || customAppName) && (
        <div className="mt-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className={`h-5 w-5 mt-0.5 ${reportCount > 0 ? "text-orange-600" : "text-slate-400"}`} />
            <div>
              <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none font-mono">
                App Alert Status: <span className="text-slate-850 font-sans font-bold normal-case">"{currentAppName || customAppName}"</span>
              </h5>
              {reportCount > 0 ? (
                <div className="mt-2 text-sm leading-relaxed text-slate-650">
                  <span className="font-bold text-orange-700">Community Warning:</span> {reportCount} user{reportCount > 1 ? "s" : ""} reported suspicious anomalies.
                  <p className="text-slate-500 text-xs mt-1 font-medium leading-relaxed">
                    Primary indicator warning: <span className="font-bold text-slate-700">"{currentAppReports[0]?.issues[0]}"</span>.
                  </p>
                </div>
              ) : (
                <p className="text-slate-500 text-xs mt-2 font-medium">
                  No active warnings reported for this app yet. If you witness battery drain or background transmissions, submit an anomaly audit above.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Report Form toggle */}
      {showAddForm && (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 shadow-inner">
          <h5 className="text-xs font-bold text-slate-800 uppercase tracking-wider">File Threat Incident Report</h5>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Target App Name</label>
              <input
                type="text"
                required
                value={customAppName}
                onChange={(e) => setCustomAppName(e.target.value)}
                placeholder="e.g. Free Flashlight Widget"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-500 shadow-sm"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">App Category</label>
              <select
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-500 shadow-sm shadow-slate-50"
              >
                <option value="Utilities">Utilities</option>
                <option value="Productivity">Productivity</option>
                <option value="Photography">Photography</option>
                <option value="Social & Entertainment">Social & Entertainment</option>
                <option value="Games">Games</option>
                <option value="Health & Fitness">Health & Fitness</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Observed Misbehaviors</span>
            <div className="grid grid-cols-2 gap-2">
              {["Unexpected permissions", "Background data usage", "Ads / spam", "Battery drain"].map((issue) => (
                <button
                  type="button"
                  key={issue}
                  onClick={() => toggleIssue(issue)}
                  className={`flex items-center text-left text-xs px-3 py-2 rounded-xl border transition-all cursor-pointer pointer-events-auto ${
                    issues.includes(issue)
                      ? "bg-blue-50 border-blue-400 text-slate-800 font-bold shadow-sm"
                      : "bg-white border-slate-200 text-slate-500 hover:border-slate-300 font-semibold"
                  }`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full mr-2 ${issues.includes(issue) ? "bg-blue-600 animate-pulse" : "bg-slate-300"}`} />
                  {issue}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Witness Details & Testimony</label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Detail reasons why you flagged background transmissions or unprompted system accesses..."
              rows={2}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-500 resize-none shadow-sm"
            />
          </div>

          <div className="flex justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="rounded-xl bg-slate-200 hover:bg-slate-300 px-4 py-2 text-xs text-slate-700 font-bold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700 shadow-lg shadow-blue-105 cursor-pointer"
            >
              Submit Anonymously
            </button>
          </div>
        </form>
      )}

      {/* Global Community Feeds list */}
      <div className="mt-6 space-y-3.5">
        <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between font-mono">
          <span>Global Incident Directory</span>
          <span className="text-[9px] text-slate-500 normal-case font-mono font-bold">
            Primary Signal: <strong className="text-slate-700">"{topIssue}"</strong>
          </span>
        </h5>

        <div className="max-h-52 overflow-y-auto space-y-2.5 pr-1 text-sm scrollbar-thin">
          {reports.length === 0 ? (
            <p className="text-center text-xs text-slate-450 py-6">No anonymous reports logged yet.</p>
          ) : (
            [...reports].reverse().map((report, idx) => (
              <div key={idx} className="bg-slate-50/60 border border-slate-200 rounded-2xl p-4 transition-all hover:shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-bold text-slate-800 capitalize leading-none">{report.appName}</span>
                    <span className="ml-2 inline-block rounded bg-slate-200/50 px-2 py-0.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">
                      {report.category}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono font-semibold">
                    {new Date(report.reportedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {report.issues.map((iss, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center text-[10px] text-orange-700 font-bold bg-orange-50 px-2 py-0.5 border border-orange-100 rounded-full"
                    >
                      <ShieldAlert className="h-3 w-3 mr-1 text-orange-600" />
                      {iss}
                    </span>
                  ))}
                </div>

                {report.comment && (
                  <p className="text-xs text-slate-500 mt-2 bg-white p-2.5 rounded-xl border border-slate-150 leading-relaxed italic">
                    "{report.comment}"
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
