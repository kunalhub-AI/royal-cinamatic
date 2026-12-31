"use client";

import { useEffect, useState, useCallback } from "react";
import Header from "@/components/layout/header";
import { ShieldAlert, ShieldCheck, Lock, LogOut, RefreshCw, Send } from "lucide-react";
import type { SecurityDashboardSummary } from "@/lib/security/types";

export default function AdminSecurityDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState<string>("");
  const [summary, setSummary] = useState<SecurityDashboardSummary | null>(null);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [testMessage, setTestMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadSummary = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/security/summary", {
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        setAuthenticated(true);
        setAdminUser(data.admin?.username || "admin");
        setSummary(data.summary);
      } else {
        setAuthenticated(false);
        setSummary(null);
      }
    } catch {
      setAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadSummary();
  }, [loadSummary]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Authentication failed.");
      } else {
        setPassword("");
        await loadSummary();
      }
    } catch {
      setAuthError(
        "Backend API unavailable. Access /admin/security on the Vercel deployment (https://royal-visual-ads.vercel.app/admin/security)."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/logout", {
      method: "POST",
      credentials: "include",
    });
    setAuthenticated(false);
    setSummary(null);
  };

  const handleTestAlert = async () => {
    setBusy(true);
    setTestMessage(null);
    try {
      const res = await fetch("/api/admin/security/test-alert", {
        method: "POST",
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok && data.event) {
        setTestMessage(
          `Test Alert ${data.event.alertId} logged — WhatsApp Status: ${data.event.whatsappStatus}${data.event.whatsappError ? ` (${data.event.whatsappError})` : ""}`
        );
        await loadSummary();
      } else {
        setTestMessage(data.error || "Could not trigger test alert.");
      }
    } catch {
      setTestMessage("Failed to reach security backend.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] py-16 text-white">
        <div className="container mx-auto max-w-6xl px-4">
          {loading ? (
            <div className="py-24 text-center text-xs uppercase tracking-[0.26em] text-neutral-400">
              Verifying Security Session...
            </div>
          ) : !authenticated ? (
            <div className="mx-auto max-w-md border border-white/15 bg-[#0a0a0a] p-8">
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center bg-[#E11D2E]/15 text-[#E11D2E]">
                  <Lock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#E11D2E]">
                    Restricted Access
                  </p>
                  <h1 className="font-display text-3xl uppercase tracking-[0.03em]">
                    Security Admin Login
                  </h1>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                    Username
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#E11D2E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.2em] text-neutral-400">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-1.5 w-full border border-white/15 bg-[#050505] px-3.5 py-2.5 text-sm text-white focus:border-[#E11D2E] focus:outline-none"
                  />
                </div>

                {authError && (
                  <p className="border border-[#E11D2E]/50 bg-[#E11D2E]/10 p-3 text-xs text-red-200">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full bg-[#E11D2E] py-3 text-xs font-bold uppercase tracking-[0.22em] text-white transition-colors hover:bg-[#c81625] disabled:opacity-50"
                >
                  {busy ? "Signing In..." : "Sign In"}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dashed border-white/10 pb-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E11D2E]">
                    ROYAL VISUALS &amp; ADS — SOC
                  </p>
                  <h1 className="font-display mt-1 text-4xl uppercase tracking-[0.02em]">
                    Admin Security Dashboard
                  </h1>
                  <p className="mt-1 text-xs text-neutral-400">
                    Signed in as <span className="text-white">{adminUser}</span>{" "}
                    · Alert WhatsApp:{" "}
                    <span className="text-[#E11D2E]">
                      {summary?.adminWhatsappDisplay}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleTestAlert}
                    disabled={busy}
                    className="inline-flex items-center gap-2 bg-[#E11D2E] px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white hover:bg-[#c81625] disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Test WhatsApp Alert
                  </button>
                  <button
                    type="button"
                    onClick={() => void loadSummary()}
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-200 hover:border-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400 hover:border-[#E11D2E] hover:text-white"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </div>
              </div>

              {testMessage && (
                <div className="border border-white/15 bg-white/[0.03] p-4 text-xs text-neutral-200">
                  {testMessage}
                </div>
              )}

              {/* KPI Grid */}
              {summary && (
                <>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[
                      { label: "Total Security Events", value: summary.totalEvents },
                      { label: "Suspicious Activity", value: summary.suspiciousCount },
                      { label: "High-Risk Alerts", value: summary.highRiskAlerts },
                      { label: "Critical Alerts", value: summary.criticalAlerts },
                      { label: "Blocked Requests", value: summary.blockedRequests },
                      { label: "Failed Login Attempts", value: summary.failedLoginAttempts },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="border border-white/10 bg-[#0a0a0a] p-5"
                      >
                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-neutral-400">
                          {stat.label}
                        </p>
                        <p className="font-display mt-2 text-4xl text-white">
                          {stat.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Integration Status */}
                  <div className="grid gap-4 md:grid-cols-3">
                    <div className="flex items-center gap-3 border border-white/10 bg-[#0a0a0a] p-4">
                      {summary.whatsappConfigured ? (
                        <ShieldCheck className="h-5 w-5 text-emerald-400" />
                      ) : (
                        <ShieldAlert className="h-5 w-5 text-amber-400" />
                      )}
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                          WhatsApp Cloud API
                        </p>
                        <p className="text-xs font-semibold text-white">
                          {summary.whatsappConfigured
                            ? "Configured (+91 9921139862)"
                            : "Awaiting Meta API Env Vars"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 border border-white/10 bg-[#0a0a0a] p-4">
                      {summary.databaseConfigured ? (
                        <ShieldCheck className="h-5 w-5 text-emerald-400" />
                      ) : (
                        <ShieldAlert className="h-5 w-5 text-amber-400" />
                      )}
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                          PostgreSQL Audit Store
                        </p>
                        <p className="text-xs font-semibold text-white">
                          {summary.databaseConfigured
                            ? "Connected"
                            : "In-Memory Buffer (Schema Ready)"}
                        </p>
                      </div>
                    </div>

                    <div className="border border-white/10 bg-[#0a0a0a] p-4">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                        Last Security Scan
                      </p>
                      <p className="mt-1 text-xs font-semibold text-white">
                        {new Date(summary.lastScanAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Recent Security Events */}
                  <div className="border border-white/10 bg-[#0a0a0a]">
                    <div className="border-b border-dashed border-white/10 px-6 py-4">
                      <h2 className="font-display text-2xl uppercase tracking-[0.03em]">
                        Recent Security Events
                      </h2>
                    </div>

                    {summary.recentEvents.length === 0 ? (
                      <p className="p-6 text-sm text-neutral-400">
                        No suspicious security events recorded yet.
                      </p>
                    ) : (
                      <div className="divide-y divide-white/10">
                        {summary.recentEvents.map((ev) => (
                          <div
                            key={ev.alertId}
                            className="flex flex-col gap-2 p-5 md:flex-row md:items-center md:justify-between"
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="bg-[#E11D2E]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E11D2E]">
                                  {ev.severity}
                                </span>
                                <span className="border border-white/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.18em] text-neutral-300">
                                  {ev.status}
                                </span>
                                <span className="text-xs font-mono text-neutral-500">
                                  {ev.alertId}
                                </span>
                              </div>
                              <p className="mt-2 text-sm font-semibold text-white">
                                {ev.detectedActivity}
                              </p>
                              <p className="mt-1 text-xs text-neutral-400">
                                {ev.detectionReason}
                              </p>
                            </div>

                            <div className="text-xs text-neutral-400 md:text-right">
                              <p>
                                IP: <span className="text-white">{ev.sourceIp}</span>
                              </p>
                              <p>Endpoint: {ev.affectedEndpoint}</p>
                              <p>
                                {ev.date} · {ev.time}
                              </p>
                              <p className="mt-1 text-[11px] text-neutral-300">
                                WhatsApp: {ev.whatsappStatus}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
