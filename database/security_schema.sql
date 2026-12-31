-- ROYAL VISUALS & ADS — Production PostgreSQL Security Schema
-- Use SSL/TLS (sslmode=require) and parameterized queries exclusively.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Security Events Audit Log
CREATE TABLE IF NOT EXISTS security_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id VARCHAR(64) UNIQUE NOT NULL,
  severity VARCHAR(16) NOT NULL CHECK (severity IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
  status VARCHAR(32) NOT NULL CHECK (status IN ('DETECTED', 'UNDER INVESTIGATION', 'BLOCKED', 'CONFIRMED')),
  detected_activity TEXT NOT NULL,
  source_ip INET,
  affected_endpoint VARCHAR(255) NOT NULL,
  detection_reason TEXT NOT NULL,
  recommended_action TEXT NOT NULL,
  user_agent VARCHAR(512),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_security_events_created_at ON security_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_security_events_severity ON security_events (severity);
CREATE INDEX IF NOT EXISTS idx_security_events_source_ip ON security_events (source_ip);

-- 2. WhatsApp Security Alert Delivery Log
CREATE TABLE IF NOT EXISTS whatsapp_alert_deliveries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  alert_id VARCHAR(64) NOT NULL REFERENCES security_events(alert_id) ON DELETE CASCADE,
  recipient_phone VARCHAR(32) NOT NULL,
  delivery_status VARCHAR(32) NOT NULL CHECK (delivery_status IN ('SENT', 'FAILED', 'DEDUPLICATED', 'SKIPPED_LOW_SEVERITY', 'SKIPPED_NOT_CONFIGURED')),
  provider_message_id VARCHAR(128),
  attempt_count INT NOT NULL DEFAULT 1,
  error_summary TEXT,
  sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_whatsapp_deliveries_sent_at ON whatsapp_alert_deliveries (sent_at DESC);

-- 3. Administrator Accounts (RBAC + Salted Password Hash)
CREATE TABLE IF NOT EXISTS admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(64) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL, -- scrypt or Argon2id hash; never plaintext
  role VARCHAR(32) NOT NULL DEFAULT 'security_admin' CHECK (role IN ('security_admin', 'super_admin')),
  mfa_enabled BOOLEAN NOT NULL DEFAULT FALSE,
  failed_login_attempts INT NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  last_login_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Least-Privilege Application Role Example (adjust password via secret manager)
-- CREATE ROLE royal_security_app LOGIN PASSWORD '<STRONG_SECRET>';
-- GRANT SELECT, INSERT, UPDATE ON security_events, whatsapp_alert_deliveries, admin_users TO royal_security_app;
-- REVOKE DELETE ON security_events FROM royal_security_app;
