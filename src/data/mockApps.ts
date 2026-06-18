/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppScanResult } from "../types";

export interface PermissionBlueprint {
  name: string;
  key: string;
  dangerLevel: "High" | "Medium" | "Low";
  description: string;
}

export const AVAILABLE_PERMISSIONS: PermissionBlueprint[] = [
  {
    name: "Access Fine Location (GPS)",
    key: "ACCESS_FINE_LOCATION",
    dangerLevel: "High",
    description: "Allows the app to determine your precise coordinates. Often leaked to advertisers for hyper-local tracking."
  },
  {
    name: "Read Contacts List",
    key: "READ_CONTACTS",
    dangerLevel: "High",
    description: "Allows reading your contacts' names, numbers, and emails. Can be used to chart and upload your social circle."
  },
  {
    name: "Read & Send SMS Messages",
    key: "READ_SMS",
    dangerLevel: "High",
    description: "Allows reading your SMS inbox and drafts or triggering premium messages. Extremely risky due to 2FA security code snooping."
  },
  {
    name: "Record Audio (Microphone)",
    key: "RECORD_AUDIO",
    dangerLevel: "High",
    description: "Allows ambient recording. Can listen for environmental triggers, acoustic profiling, or conversations."
  },
  {
    name: "Access Device Camera",
    key: "CAMERA",
    dangerLevel: "Medium",
    description: "Allows snapping pictures or video. Needed for photo/video-sharing apps, but suspicious for basic utilities."
  },
  {
    name: "Read & Write External Storage",
    key: "WRITE_EXTERNAL_STORAGE",
    dangerLevel: "Medium",
    description: "Allows reading and saving raw files. Can access your downloaded PDFs, pictures, or configuration parameters."
  },
  {
    name: "Read Phone State & Identity",
    key: "READ_PHONE_STATE",
    dangerLevel: "High",
    description: "Allows the app to read your phone number, network state, and unique device hardware serial IDs."
  },
  {
    name: "Post System Notifications",
    key: "POST_NOTIFICATIONS",
    dangerLevel: "Low",
    description: "Allows the app to display banners, alerts, or badge indicators in your status bar."
  },
  {
    name: "Full Internet Access",
    key: "INTERNET",
    dangerLevel: "Low",
    description: "Allows the app to transmit telemetry, connect to external APIs, or fetch advertising assets."
  },
  {
    name: "Control Hardware Vibrator",
    key: "VIBRATE",
    dangerLevel: "Low",
    description: "Allows triggering device feedback vibrations. Highly standard, with zero privacy leakage."
  }
];

export const APP_CATEGORIES = [
  "Communication",
  "Social Media",
  "Entertainment",
  "Browser",
  "Navigation",
  "Utilities",
  "Productivity",
  "Photography",
  "Games",
  "Health & Fitness"
];

export const PRESET_APPS_FOR_SCANNING = [
  {
    name: "WhatsApp",
    category: "Communication",
    permissions: ["READ_CONTACTS", "CAMERA", "RECORD_AUDIO", "WRITE_EXTERNAL_STORAGE", "POST_NOTIFICATIONS"],
    description: "Worldwide voice & chat tool requiring contacts to enable messaging capabilities."
  },
  {
    name: "Instagram",
    category: "Social Media",
    permissions: ["CAMERA", "RECORD_AUDIO", "WRITE_EXTERNAL_STORAGE", "ACCESS_FINE_LOCATION"],
    description: "Photo and video feed with built-in camera capture capabilities."
  },
  {
    name: "YouTube",
    category: "Entertainment",
    permissions: ["WRITE_EXTERNAL_STORAGE", "RECORD_AUDIO", "POST_NOTIFICATIONS", "INTERNET"],
    description: "Video sharing platform supporting offline sync and voice-activated search filters."
  },
  {
    name: "Google Chrome",
    category: "Browser",
    permissions: ["INTERNET", "WRITE_EXTERNAL_STORAGE", "CAMERA", "RECORD_AUDIO", "ACCESS_FINE_LOCATION"],
    description: "Fast web browser supporting safe downloads, media capture, and location lookup."
  },
  {
    name: "Google Maps",
    category: "Navigation",
    permissions: ["ACCESS_FINE_LOCATION", "WRITE_EXTERNAL_STORAGE", "INTERNET", "RECORD_AUDIO"],
    description: "Standard real-time navigation and offline maps utility."
  },
  {
    name: "Truecaller",
    category: "Communication",
    permissions: ["READ_CONTACTS", "READ_PHONE_STATE", "READ_SMS", "POST_NOTIFICATIONS", "INTERNET"],
    description: "Dialer and spam block engine requiring contact indexing list access."
  }
];

export const SAMPLE_HISTORIC_SCANS = [
  {
    id: "hist_1",
    appName: "WhatsApp",
    category: "Communication",
    verdict: "Risky" as const,
    score: 74,
    scannedAt: "2026-06-16T18:24:00Z"
  },
  {
    id: "hist_2",
    appName: "Google Maps",
    category: "Navigation",
    verdict: "Safe" as const,
    score: 87,
    scannedAt: "2026-06-17T11:05:00Z"
  }
];
