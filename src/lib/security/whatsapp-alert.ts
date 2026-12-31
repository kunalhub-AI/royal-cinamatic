import type { SecurityEvent, WhatsAppDeliveryStatus } from "./types";

const ADMIN_WHATSAPP_NUMBER =
  process.env.ADMIN_SECURITY_WHATSAPP || "919921139862";
const WEBSITE_URL = "https://kunalhub-ai.github.io/royal-cinamatic/";
const COOLDOWN_MS = 5 * 60 * 1000; // 5 minutes deduplication cooldown
const MAX_RETRIES = 3;

const recentAlertKeys = new Map<string, number>();

export function isWhatsAppCloudConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_CLOUD_API_TOKEN &&
      process.env.WHATSAPP_PHONE_NUMBER_ID
  );
}

export function formatSecurityAlertMessage(event: SecurityEvent): string {
  const securityStatus =
    event.severity === "CRITICAL"
      ? "CRITICAL SECURITY INCIDENT CONFIRMED"
      : "SUSPICIOUS ACTIVITY DETECTED";

  return [
    "ROYAL VISUALS & ADS",
    "🚨 WEBSITE SECURITY ALERT",
    "",
    `Security Status: ${securityStatus}`,
    "",
    `Severity: ${event.severity}`,
    "",
    "Website:",
    WEBSITE_URL,
    "",
    "Detected Activity:",
    event.detectedActivity,
    "",
    "Source IP:",
    event.sourceIp,
    "",
    "Date:",
    event.date,
    "",
    "Time:",
    event.time,
    "",
    "Affected Endpoint:",
    event.affectedEndpoint,
    "",
    "Detection Reason:",
    event.detectionReason,
    "",
    "Recommended Action:",
    event.recommendedAction,
    "",
    "Alert ID:",
    event.alertId,
    "",
    "STATUS:",
    event.status,
    "",
    "ROYAL VISUALS & ADS SECURITY MONITORING",
  ].join("\n");
}

export async function sendWhatsAppSecurityAlert(
  event: SecurityEvent,
  options?: { forceSend?: boolean }
): Promise<{
  status: WhatsAppDeliveryStatus;
  messageId?: string;
  error?: string;
}> {
  // Group / suppress repetitive LOW severity events unless explicitly forced (e.g. test)
  if (event.severity === "LOW" && !options?.forceSend) {
    return { status: "SKIPPED_LOW_SEVERITY" };
  }

  // Deduplication cooldown (CRITICAL and forced tests always deliver immediately)
  const dedupKey = `${event.sourceIp}:${event.affectedEndpoint}:${event.detectedActivity}`;
  const now = Date.now();
  const lastSent = recentAlertKeys.get(dedupKey);
  if (
    !options?.forceSend &&
    event.severity !== "CRITICAL" &&
    lastSent &&
    now - lastSent < COOLDOWN_MS
  ) {
    return { status: "DEDUPLICATED" };
  }

  const token = process.env.WHATSAPP_CLOUD_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    return {
      status: "SKIPPED_NOT_CONFIGURED",
      error:
        "Set WHATSAPP_CLOUD_API_TOKEN and WHATSAPP_PHONE_NUMBER_ID in server environment variables.",
    };
  }

  const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(phoneNumberId)}/messages`;
  const body = formatSecurityAlertMessage(event);

  let lastError = "Unknown WhatsApp Cloud API error";

  for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          recipient_type: "individual",
          to: ADMIN_WHATSAPP_NUMBER,
          type: "text",
          text: {
            preview_url: false,
            body,
          },
        }),
      });

      if (response.ok) {
        const json = (await response.json()) as {
          messages?: Array<{ id?: string }>;
        };
        recentAlertKeys.set(dedupKey, now);
        return {
          status: "SENT",
          messageId: json.messages?.[0]?.id,
        };
      }

      const errText = await response.text();
      lastError = `HTTP ${response.status}: ${errText.slice(0, 200)}`;
    } catch (err) {
      lastError =
        err instanceof Error ? err.message : "Network error contacting Meta API";
    }

    if (attempt < MAX_RETRIES) {
      await new Promise((resolve) => setTimeout(resolve, attempt * 400));
    }
  }

  return {
    status: "FAILED",
    error: lastError,
  };
}
