/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Shield, ShieldAlert, ShieldCheck, X, ChevronRight, HelpCircle } from "lucide-react";

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [step, setStep] = React.useState(1);

  if (!isOpen) return null;

  const totalSteps = 3;

  const nextStep = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  return (
    <div id="onboarding-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4">
      <div id="onboarding-modal-container" className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl text-slate-800">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-bold tracking-tight text-slate-800">How to Read Your Privacy Report</h3>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors pointer-events-auto cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Stages */}
        <div className="p-6">
          {step === 1 && (
            <div id="step-1" className="space-y-4">
              <div className="flex justify-center py-4">
                <div className="rounded-full bg-emerald-50 p-4">
                  <ShieldCheck className="h-16 w-16 text-emerald-600" />
                </div>
              </div>
              <h4 className="text-center text-xl font-bold text-slate-800">🟢 Safe App Behavior (90+ Score)</h4>
              <p className="text-slate-500 text-sm leading-relaxed text-center">
                These applications operate autonomously, require only strictly necessary permissions aligned with their primary utility, and transfer zero silent background metadata to third-party tracking portals.
              </p>
            </div>
          )}

          {step === 2 && (
            <div id="step-2" className="space-y-4">
              <div className="flex justify-center py-4">
                <div className="rounded-full bg-amber-50 p-4">
                  <HelpCircle className="h-16 w-16 text-amber-600" />
                </div>
              </div>
              <h4 className="text-center text-xl font-bold text-slate-800">🟡 Risky Warnings (60-89 Score)</h4>
              <p className="text-slate-500 text-sm leading-relaxed text-center">
                These applications request capabilities somewhat unaligned with their category (like storage access on a simple game) or connect frequently to marketing trackers. Review settings to stay secure.
              </p>
            </div>
          )}

          {step === 3 && (
            <div id="step-3" className="space-y-4">
              <div className="flex justify-center py-4">
                <div className="rounded-full bg-rose-50 p-4">
                  <ShieldAlert className="h-16 w-16 text-rose-600" />
                </div>
              </div>
              <h4 className="text-center text-xl font-bold text-slate-800">🔴 Dangerous Leaks (Below 60)</h4>
              <p className="text-slate-500 text-sm leading-relaxed text-center">
                Extreme risk. These applications exhibit massive category mismatch (e.g. flashlight seeking location, contacts, and SMS storage) and continuously transmit data in the background. Take action immediately!
              </p>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-4">
          <div className="flex gap-1.5">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                  step === i + 1 ? "w-4 bg-blue-600" : "bg-slate-300"
                }`}
              />
            ))}
          </div>
          <button
            onClick={nextStep}
            className="flex items-center gap-1.5 rounded-full bg-blue-600 px-5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition-colors pointer-events-auto cursor-pointer shadow-sm shadow-blue-100"
          >
            {step === totalSteps ? "Get Started" : "Next Module"}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
