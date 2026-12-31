import crypto from "crypto";
import type {
  IncidentStatus,
  SecurityDashboardSummary,
  SecurityEvent,
  SecuritySeverity,
} from "./types";
import {
  isWhatsAppCloudConfigured,
  sendWhatsAppSecurityAlert,
} from "./whatsapp-alert";

const MAX_IN_MEMORY_EVENTS = 500;
const eventsStore: SecurityEvent[] = [];
let failedLoginCounter = 0;
let lastScanTimestamp = new Date().toISOString();

function formatISTDateTime(date: Date): { dateStr: string; timeStr: string } {
  const dateStr = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);

  const timeStr =
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(date) + " IST";

  return { dateStr, timeStr };
}

export async function recordSecurityEvent(params: {
  severity: SecuritySeverity;
  status: IncidentStatus;
  detectedActivity: string;
  sourceIp: string;
  affectedEndpoint: string;
  detectionReason: string;
  recommendedAction: string;
  isFailedLogin?: boolean;
  forceWhatsApp?: boolean;
}): Promise<SecurityEvent> {
  const now = new Date();
  const { dateStr, timeStr } = formatISTDateTime(now);
  const alertId = `RVA-SEC-${now.getTime().toString(36).toUpperCase()}-${crypto
    .randomBytes(2)
    .toString("hex")
    .toUpperCase()}`;

  if (params.isFailedLogin) {
    failedLoginCounter += 1;
  }

  const event: SecurityEvent = {
    alertId,
    severity: params.severity,
    status: params.status,
    detectedActivity: params.detectedActivity.slice(0, 300),
    sourceIp: params.sourceIp.slice(0, 64) || "unknown",
    date: dateStr,
    time: timeStr,
    timestampIso: now.toISOString(),
    affectedEndpoint: params.affectedEndpoint.slice(0, 200),
    detectionReason: params.detectionReason.slice(0, 400),
    recommendedAction: params.recommendedAction.slice(0, 400),
    whatsappStatus: "SKIPPED_LOW_SEVERITY",
  };

  const delivery = await sendWhatsAppSecurityAlert(event, {
    forceSend: params.forceWhatsApp,
  });

  event.whatsappStatus = delivery.status;
  if (delivery.messageId) {
    event.whatsappMessageId = delivery.messageId;
  }
  if (delivery.error) {
    event.whatsappError = delivery.error;
  }

  eventsStore.unshift(event);
  if (eventsStore.length > MAX_IN_MEMORY_EVENTS) {
    eventsStore.length = MAX_IN_MEMORY_EVENTS;
  }

  lastScanTimestamp = now.toISOString();
  return event;
}

export function getSecuritySummary(): SecurityDashboardSummary {
  let highRiskAlerts = 0;
  let criticalAlerts = 0;
  let blockedRequests = 0;
  let suspiciousCount = 0;

  for (const ev of eventsStore) {
    if (ev.severity === "HIGH") highRiskAlerts += 1;
    if (ev.severity === "CRITICAL") criticalAlerts += 1;
    if (ev.status === "BLOCKED") blockedRequests += 1;
    if (ev.severity !== "LOW") suspiciousCount += 1;
  }

  return {
    totalEvents: eventsStore.length,
    suspiciousCount,
    highRiskAlerts,
    criticalAlerts,
    blockedRequests,
    failedLoginAttempts: failedLoginCounter,
    whatsappConfigured: isWhatsAppCloudConfigured(),
    adminWhatsappDisplay: "+91 9921139862",
    databaseConfigured: Boolean(process.env.DATABASE_URL),
    lastScanAt: lastScanTimestamp,
    recentEvents: eventsStore.slice(0, 50),
  };
}
