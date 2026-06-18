/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  User, Mail, ArrowRight, ShieldCheck, Clock, FileText, 
  Trash2, AlertCircle, ShieldAlert, BarChart3, LockKeyhole, Zap 
} from "lucide-react";
import { UserAccount, ScanHistoryItem } from "../types";

interface DashboardHistoryProps {
  user: UserAccount;
  history: ScanHistoryItem[];
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  onSelectHistoryItem: (appName: string, category: string, score: number) => void;
  onClearHistory: () => void;
}

export default function DashboardHistory({
  user,
  history,
  onSignIn,
  onSignOut,
  onSelectHistoryItem,
  onClearHistory
}: DashboardHistoryProps) {
  const [emailInput, setEmailInput] = React.useState("");

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      onSignIn(emailInput.trim());
      setEmailInput("");
    }
  };

  // Statistic derivations
  const totalScans = history.length;
  const dangerousCount = history.filter((h) => h.verdict === "Dangerous").length;
  const riskyCount = history.filter((h) => h.verdict === "Risky").length;
  const averageScore = totalScans > 0 ? Math.round(history.reduce((acc, current) => acc + current.score, 0) / totalScans) : 100;

  return (
    <div id="user-dashboard-widget" className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-slate-800">
      
      {/* COLUMN 1: AUTHENTICATION PANELS */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm lg:col-span-1 space-y-4">
        {!user.isAuthenticated ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 flex items-start gap-2.5">
              <LockKeyhole className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-blue-800 uppercase tracking-wide">Secure Vault Vault</h4>
                <p className="text-[11px] text-blue-900 mt-0.5 leading-relaxed font-medium">
                  Sign in to link log traces dynamically across test run cycles. Contact lists are completely isolated.
                </p>
              </div>
            </div>

            <form onSubmit={handleSignInSubmit} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Passcode / Email ID</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="you@domain.edu"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 p-2.5 pl-9 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-500 focus:bg-white pointer-events-auto shadow-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-2.5 text-xs font-bold transition-all cursor-pointer pointer-events-auto shadow-lg shadow-blue-100"
              >
                Access Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="border-t border-slate-150 pt-3 text-[10px] text-slate-450 space-y-1.5 leading-relaxed font-medium">
              <span className="font-bold block text-slate-600">Zero-Identity Guarantee:</span>
              <p>
                MVP contains local developer sandboxing. Your historic queries are saved locally and are completely private.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-blue-605 p-2 bg-blue-100 text-blue-700 ring-2 ring-blue-500/10">
                <User className="h-5 w-5" />
              </div>
              <div className="overflow-hidden">
                <h4 className="text-sm font-bold truncate text-slate-800">{user.name || "Auditor Pro"}</h4>
                <p className="text-[10px] text-slate-500 truncate font-mono font-medium">{user.email}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-150 bg-emerald-50/40 px-4 py-3 flex items-start gap-2 text-emerald-850">
              <ShieldCheck className="h-4 w-4 flex-shrink-0 mt-0.5 text-emerald-600" />
              <div>
                <span className="text-[11px] font-bold block">Status: Auditing Synchronized</span>
                <p className="text-[10px] text-emerald-700 font-medium pt-0.5 leading-normal">Your scan histories are securely registered to your device identifier.</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl py-2.5 text-xs font-bold transition-colors cursor-pointer pointer-events-auto"
            >
              Sign Out Securely
            </button>
          </div>
        )}

        {/* Dashboard Privacy Pledge */}
        <div className="mt-5 border-t border-slate-150 pt-4 space-y-2">
          <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 leading-none font-mono">
            <Zap className="h-4 w-4 text-emerald-555 text-emerald-600" />
            <span>Telemetry Shield</span>
          </h5>
          <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
            This module operates on structural permissions metadata only. We do not inspect personal contacts or track your location coordinates.
          </p>
        </div>
      </div>

      {/* COLUMN 2 & 3: HISTORIC STATS & TIMELINE */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm lg:col-span-2 space-y-5">
        
        {/* Column disclaimer bar */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
          <div className="text-xs text-amber-800 leading-relaxed font-semibold">
            <span className="font-bold uppercase tracking-wider block mb-0.5">Privacy Safeguard Notice</span>
            We do not collect personal device data, and we do not store personal phone data. All analysis is performed on permissions metadata inside an isolated sandbox simulation environments.
          </div>
        </div>

        {/* Metric boxes row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center sm:text-left">
            <BarChart3 className="h-4 w-4 text-slate-400 mb-1 mx-auto sm:mx-0" />
            <span className="block text-[9px] text-slate-450 uppercase tracking-widest font-mono font-bold">Total Scans</span>
            <span className="text-xl font-bold font-mono tracking-tight text-slate-800">{totalScans}</span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center sm:text-left">
            <ShieldCheck className="h-4 w-4 text-emerald-600 mb-1 mx-auto sm:mx-0" />
            <span className="block text-[9px] text-slate-450 uppercase tracking-widest font-mono font-bold">Avg Trust</span>
            <span className="text-xl font-bold font-mono tracking-tight text-slate-800">{averageScore}%</span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center sm:text-left">
            <ShieldAlert className="h-4 w-4 text-rose-600 mb-1 mx-auto sm:mx-0" />
            <span className="block text-[9px] text-slate-450 uppercase tracking-widest font-mono font-bold">Dangerous</span>
            <span className="text-xl font-bold font-mono tracking-tight text-slate-800">{dangerousCount}</span>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center sm:text-left">
            <Clock className="h-4 w-4 text-orange-600 mb-1 mx-auto sm:mx-0" />
            <span className="block text-[9px] text-slate-450 uppercase tracking-widest font-mono font-bold">Risky Apps</span>
            <span className="text-xl font-bold font-mono tracking-tight text-slate-800">{riskyCount}</span>
          </div>
        </div>

        {/* Scan Log Table */}
        <div className="space-y-2">
          <div className="flex items-center justify-between border-b border-slate-150 pb-2">
            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <FileText className="h-4 w-4 text-slate-400" />
              <span>Assessment History Logs</span>
            </h4>
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-rose-600 transition-colors pointer-events-auto cursor-pointer font-bold"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Flush History
              </button>
            )}
          </div>

          <div className="max-h-[220px] overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
            {history.length === 0 ? (
              <div className="text-center py-12 text-slate-400 space-y-1 bg-slate-50 rounded-2xl border border-slate-250 border-dashed">
                <AlertCircle className="h-7 w-7 mx-auto text-slate-300" />
                <p className="text-xs font-bold text-slate-500">Your secure audit vault history is empty.</p>
                <p className="text-[10px] text-slate-400">Execute standard presets or define target permissions to populate lists.</p>
              </div>
            ) : (
              [...history].reverse().map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col sm:flex-row sm:items-center sm:justify-between p-3.5 bg-slate-50/60 border border-slate-200 hover:border-slate-350 hover:bg-white rounded-2xl transition-all shadow-sm"
                >
                  <div>
                    <span className="font-bold text-slate-850 capitalize">{item.appName}</span>
                    <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-500 font-medium">
                      <span className="uppercase tracking-wider font-mono bg-slate-200/50 px-1.5 rounded text-slate-600 text-[9px] font-bold">{item.category}</span>
                      <span>•</span>
                      <span>{new Date(item.scannedAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 mt-2 sm:mt-0 pt-2 sm:pt-0 border-t sm:border-0 border-slate-150">
                    <div className="flex items-center gap-2">
                      <span className={`h-1.5 w-1.5 rounded-full ${
                        item.verdict === "Safe" ? "bg-emerald-500" :
                        item.verdict === "Risky" ? "bg-orange-500" : "bg-rose-500"
                      }`} />
                      <span className={`text-xs font-bold ${
                        item.verdict === "Safe" ? "text-emerald-700" :
                        item.verdict === "Risky" ? "text-orange-700" : "text-rose-700"
                      }`}>
                        {item.verdict} ({item.score} Score)
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectHistoryItem(item.appName, item.category, item.score)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer pointer-events-auto"
                    >
                      Inspect Report &rarr;
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
