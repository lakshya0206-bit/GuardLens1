/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Play, Search, Sliders, Sparkles, Check, 
  HelpCircle, ShieldCheck, Cpu, Terminal, Radio, Wifi 
} from "lucide-react";
import { AVAILABLE_PERMISSIONS, APP_CATEGORIES, PRESET_APPS_FOR_SCANNING } from "../data/mockApps";

interface PermissionPlaygroundProps {
  onStartAnalysis: (appName: string, category: string, permissions: string[]) => void;
  isScanning: boolean;
}

export default function PermissionPlayground({ onStartAnalysis, isScanning }: PermissionPlaygroundProps) {
  const [appName, setAppName] = React.useState("");
  const [category, setCategory] = React.useState("Utilities");
  const [selectedPermissions, setSelectedPermissions] = React.useState<string[]>([]);
  
  // Simulation progress states
  const [scanProgress, setScanProgress] = React.useState(0);
  const [scanStatus, setScanStatus] = React.useState("");

  React.useEffect(() => {
    if (isScanning) {
      setScanProgress(0);
      const statuses = [
        "Initializing sandbox container isolated VM environment...",
        "Parsing static application package android manifest hooks...",
        "Tracing binary API request descriptor files...",
        "Simulating active network hardware ping and telemetry ports...",
        "Benchmarking permission lists against standard category expectations...",
        "Resolving heuristics anomalies and calculating finalized trust score..."
      ];
      
      let step = 0;
      setScanStatus(statuses[0]);

      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          const next = prev + Math.floor(Math.random() * 12) + 5;
          
          if (next >= (step + 1) * (100 / statuses.length) && step < statuses.length - 1) {
            step++;
            setScanStatus(statuses[step]);
          }
          return Math.min(next, 100);
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [isScanning]);

  const selectPreset = (preset: typeof PRESET_APPS_FOR_SCANNING[0]) => {
    setAppName(preset.name);
    setCategory(preset.category);
    setSelectedPermissions(preset.permissions);
  };

  const togglePermission = (key: string) => {
    if (selectedPermissions.includes(key)) {
      setSelectedPermissions(selectedPermissions.filter((p) => p !== key));
    } else {
      setSelectedPermissions([...selectedPermissions, key]);
    }
  };

  const handleTriggerAnalysis = () => {
    if (!appName.trim()) return;
    onStartAnalysis(appName.trim(), category, selectedPermissions);
  };

  return (
    <div id="permission-playground-widget" className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm text-slate-800">
      
      {isScanning ? (
        /* SCREEN A: DEPLOYED ACTIVE SCANNING SIMULATOR ACTIVE */
        <div id="active-scanner-console" className="space-y-6 py-4 text-center">
          <div className="flex justify-center">
            <div className="relative flex items-center justify-center">
              <div className="h-16 w-16 animate-ping rounded-full bg-blue-500/20 absolute" />
              <div className="rounded-full bg-slate-50 p-5 ring-2 ring-blue-500/25 relative">
                <Cpu className="h-10 w-10 text-blue-600 animate-pulse" />
              </div>
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Active Threat Assessment</h4>
            <p className="text-slate-500 text-xs text-center">Evaluating <span className="text-blue-600 font-bold">"{appName}"</span> inside an isolated VM sandbox environment.</p>
          </div>

          {/* Progress gauge bar */}
          <div className="max-w-md mx-auto space-y-1">
            <div className="flex justify-between items-center text-[11px] font-mono text-slate-400 font-medium">
              <span className="flex items-center gap-1 font-semibold text-slate-500">
                <Wifi className="h-3 w-3 animate-pulse text-blue-600" />
                Packet trace active
              </span>
              <span>{Math.min(scanProgress, 100)}% Complete</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2 border border-slate-200 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full transition-all duration-300 rounded-full" 
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>

          {/* Simulated shell console logs */}
          <div className="max-w-lg mx-auto bg-slate-900 rounded-2xl p-4 border border-slate-850 text-left font-mono text-[10px] text-slate-300 shadow-inner">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 mb-2">
              <span className="text-slate-500 text-[9px] uppercase tracking-wider flex items-center gap-1 font-semibold">
                <Terminal className="h-3 w-3" /> Live Sandbox Log Stream
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <p className="text-slate-500">&gt; adb-simulation shell pm dump {appName.toLowerCase().replace(/\s+/g, ".")}</p>
            <p className="text-emerald-400 mt-1 leading-normal font-bold">&gt; STATUS: {scanStatus}</p>
          </div>
        </div>
      ) : (
        /* SCREEN B: PLAYGROUND CONTROLS PANEL */
        <div id="sandbox-selector-screen" className="space-y-5">
          <div className="border-b border-slate-150 pb-3">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="h-4.5 w-4.5 text-blue-600" />
              <span>Sandbox Simulation Suite</span>
            </h4>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose an illustrative preset blueprint, or compile a customized mobile payload to execute a security threat assessment.
            </p>
          </div>

          {/* Preset Apps Grid */}
          <div className="space-y-2">
            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">App Blueprints</span>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
              {PRESET_APPS_FOR_SCANNING.map((preset) => (
                <button
                  type="button"
                  key={preset.name}
                  onClick={() => selectPreset(preset)}
                  className={`group text-left p-3.5 rounded-2xl border text-sm transition-all focus:outline-none cursor-pointer pointer-events-auto ${
                    appName === preset.name
                      ? "bg-blue-50 border-blue-400 text-slate-800 shadow-sm"
                      : "bg-slate-50/60 border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-700"
                  }`}
                >
                  <p className="font-bold text-slate-800 capitalize">{preset.name}</p>
                  <span className="inline-block rounded bg-slate-200/60 text-[9px] px-2 py-0.5 text-slate-600 mt-1 uppercase font-mono font-bold leading-none tracking-tight">
                    {preset.category}
                  </span>
                  <p className="text-[10px] text-slate-450 mt-1.5 leading-snug line-clamp-1">{preset.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-150 pt-4 grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Col: Custom inputs */}
            <div className="md:col-span-1 space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Custom App Name</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={appName}
                    onChange={(e) => setAppName(e.target.value)}
                    placeholder="e.g. Battery Booster Pro"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-500 focus:bg-white pointer-events-auto shadow-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 font-mono">Target App Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2.5 text-xs text-slate-800 font-medium focus:outline-none focus:border-blue-500 focus:bg-white pointer-events-auto shadow-sm"
                >
                  {APP_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                disabled={!appName.trim()}
                onClick={handleTriggerAnalysis}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:hover:bg-blue-600 text-white font-bold py-3 text-xs transition-all cursor-pointer pointer-events-auto shadow-lg shadow-blue-100"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Execute Threat Scan</span>
              </button>
            </div>

            {/* Right Col: Custom permissions list checkboxes */}
            <div className="md:col-span-2 space-y-2">
              <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Manifest Permissions ({selectedPermissions.length})</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1 scrollbar-thin">
                {AVAILABLE_PERMISSIONS.map((perm) => {
                  const isChecked = selectedPermissions.includes(perm.key);
                  return (
                    <button
                      type="button"
                      key={perm.key}
                      onClick={() => togglePermission(perm.key)}
                      className={`flex items-start text-left p-2.5 rounded-xl border transition-all text-sm cursor-pointer pointer-events-auto ${
                        isChecked
                          ? "bg-blue-50 border-blue-400 text-slate-800 shadow-sm"
                          : "bg-slate-50/60 border-slate-200 text-slate-500 hover:border-slate-350 hover:bg-slate-50"
                      }`}
                    >
                      <div className="mt-0.5 mr-2">
                        <div className={`h-4 w-4 rounded flex items-center justify-center border ${
                          isChecked ? "bg-blue-600 border-blue-500 text-white" : "border-slate-300 bg-white"
                        }`}>
                          {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                        </div>
                      </div>
                      <div className="overflow-hidden">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs text-slate-800 truncate">{perm.name}</span>
                          <span className={`text-[8px] font-bold px-1 py-0.5 rounded uppercase tracking-wider scale-90 ${
                            perm.dangerLevel === "High" ? "bg-rose-50 text-rose-600 border border-rose-100" :
                            perm.dangerLevel === "Medium" ? "bg-amber-50 text-amber-600 border border-amber-100" : "bg-emerald-50 text-emerald-600 border border-emerald-100"
                          }`}>
                            {perm.dangerLevel}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-normal line-clamp-2">
                          {perm.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
