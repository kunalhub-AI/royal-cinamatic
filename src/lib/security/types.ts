export type SecuritySeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type IncidentStatus =
  | "DETECTED"
  | "UNDER INVESTIGATION"
  | "BLOCKED"
  | "CONFIRMED";

export type WhatsAppDeliveryStatus =
  | "SENT"
  | "FAILED"
  | "DEDUPLICATED"
  | "SKIPPED_LOW_SEVERITY"
  | "SKIPPED_NOT_CONFIGURED";

export type SecurityEvent = {
  alertId: string;
  severity: SecuritySeverity;
  status: IncidentStatus;
  detectedActivity: string;
  sourceIp: string;
  date: string;
  time: string;
  timestampIso: string;
  affectedEndpoint: string;
  detectionReason: string;
  recommendedAction: string;
  whatsappStatus: WhatsAppDeliveryStatus;
  whatsappMessageId?: string;
  whatsappError?: string;
};

export type SecurityDashboardSummary = {
  totalEvents: number;
  suspiciousCount: number;
  highRiskAlerts: number;
  criticalAlerts: number;
  blockedRequests: number;
  failedLoginAttempts: number;
  whatsappConfigured: boolean;
  adminWhatsappDisplay: string;
  databaseConfigured: boolean;
  lastScanAt: string;
  recentEvents: SecurityEvent[];
};
