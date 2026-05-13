"use client";

import { useEffect } from "react";
import { legacyBodyHtml } from "./legacyBody";
import { supabase } from "@/lib/supabase";
import { apiFetch } from "@/lib/api";
// Dynamically fetch email templates and step labels
let stepLabels: string[] = [];
let emailTpls: {s: string, b: string}[] = [];
import { env } from "@/lib/env";

function iconSvg(name: string) {
  const common = 'width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  switch (name) {
    case "check":
      return `<svg ${common}><path d="M20 6 9 17l-5-5"/></svg>`;
    case "checkcircle":
      return `<svg ${common}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/></svg>`;
    case "x":
      return `<svg ${common}><path d="M18 6 6 18"/><path d="M6 6l12 12"/></svg>`;
    case "alert":
      return `<svg ${common}><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`;
    case "mappin":
      return `<svg ${common}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`;
    case "shield":
      return `<svg ${common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    case "sparkles":
      return `<svg ${common}><path d="m12 3-1.9 5.6L4 10.5l5.6 1.9L12 18l1.9-5.6L20 10.5l-6.1-1.9L12 3z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg>`;
    case "pen":
      return `<svg ${common}><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3Z"/></svg>`;
    case "file":
      return `<svg ${common}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>`;
    case "mail":
      return `<svg ${common}><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 7L2 7"/></svg>`;
    case "settings":
      return `<svg ${common}><path d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z"/><path d="M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/></svg>`;
    case "clock":
      return `<svg ${common}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`;
    case "book":
      return `<svg ${common}><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg>`;
    case "mic":
      return `<svg ${common}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><path d="M12 19v4"/></svg>`;
    case "home":
      return `<svg ${common}><path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-6v-7H10v7H4a1 1 0 0 1-1-1Z"/></svg>`;
    case "building":
      return `<svg ${common}><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4"/><path d="M15 22v-4"/><path d="M8 6h.01"/><path d="M12 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/></svg>`;
    case "message":
      return `<svg ${common}><path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/></svg>`;
    case "download":
      return `<svg ${common}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>`;
    case "link":
      return `<svg ${common}><path d="M10 13a5 5 0 0 1 0-7l1-1a5 5 0 0 1 7 7l-1 1"/><path d="M14 11a5 5 0 0 1 0 7l-1 1a5 5 0 1 1-7-7l1-1"/></svg>`;
    case "search":
      return `<svg ${common}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`;
    case "card":
      return `<svg ${common}><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg>`;
    case "chart":
      return `<svg ${common}><path d="M3 3v18h18"/><path d="M7 14v4"/><path d="M11 10v8"/><path d="M15 6v12"/></svg>`;
    case "folder":
      return `<svg ${common}><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7l-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2Z"/></svg>`;
    case "clipboard":
      return `<svg ${common}><rect width="14" height="18" x="5" y="4" rx="2"/><path d="M9 2h6v4H9z"/></svg>`;
    case "rocket":
      return `<svg ${common}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91-.78-.79-2.07-.8-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 3-7 12.9 12.9 0 0 1 10-4 12.9 12.9 0 0 1-4 10 22 22 0 0 1-7 3Z"/><path d="M9 12 7 10"/><path d="M15 18l2 2"/><path d="M14 7h.01"/></svg>`;
    case "party":
      return `<svg ${common}><path d="M2 22l9-9"/><path d="M7 17l-5 5"/><path d="M2 17l5 5"/><path d="M14 9l9-9"/><path d="M19 4l-5 5"/><path d="M14 4l5 5"/></svg>`;
    default:
      return "";
  }
}

function installIcons() {
  document.querySelectorAll<HTMLElement>("[data-icon]").forEach((el) => {
    const name = el.getAttribute("data-icon") ?? "";
    const svg = iconSvg(name);
    if (!svg) return;
    el.innerHTML = svg;
    el.style.display = "inline-flex";
    el.style.alignItems = "center";
    el.style.justifyContent = "center";
  });
}

export default function LegacyApp() {
  useEffect(() => {
    const w = window as any;

    let toastT: any;
    w.toast = (msg: string) => {
      const t = document.getElementById("toast");
      if (!t) return;
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(toastT);
      toastT = setTimeout(() => t.classList.remove("show"), 2600);
    };

    w.showPage = (id: string) => {
      document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
      document.getElementById("app")?.classList.remove("active");
      document.getElementById(id)?.classList.add("active");
      window.scrollTo(0, 0);
    };

    w.showApp = (view: string) => {
      document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
      document.getElementById("app")?.classList.add("active");
      document.querySelectorAll(".app-view").forEach((v) => v.classList.remove("active"));
      document.getElementById(`view-${view}`)?.classList.add("active");
      window.scrollTo(0, 0);

      // On navigation, lazily hydrate data-driven views.
      if (view === "audit") w.loadAuditHistory?.();
      if (view === "subscription") w.loadSubscription?.();
      if (view === "dashboard") w.loadDashboard?.();
      if (view === "settings") w.loadProfileForm?.();
      if (view === "followup") w.loadFollowups?.();
    };

    w.filterAudits = () => {
      const q = (document.getElementById("audit-search") as HTMLInputElement | null)?.value?.toLowerCase() ?? "";
      document.querySelectorAll<HTMLElement>(".audit-row").forEach((row) => {
        const addr = (row.getAttribute("data-addr") ?? "").toLowerCase();
        row.style.display = addr.includes(q) ? "flex" : "none";
      });
    };

    w.loadAuditHistory = async () => {
      try {
        const list = document.getElementById("audit-list");
        if (!list) return;
        list.innerHTML = `<div style="color:var(--muted);font-style:italic;">Loading audits...</div>`;
        const res = await apiFetch("/audits");
        const audits = (res?.audits ?? []) as any[];
        if (!audits.length) {
          list.innerHTML = `<div style="color:var(--muted);font-style:italic;">No audits yet. Run your first scan.</div>`;
          return;
        }
        const rows = audits
          .map((a) => {
            const created = new Date(a.created_at);
            const when = created.toLocaleString();
            const overall = a.result?.overallRisk ?? "low";
            const badge =
              overall === "critical"
                ? `<div class="badge critical"><span class="icon" data-icon="alert"></span> Critical</div>`
                : overall === "high"
                  ? `<div class="badge warn"><span class="icon" data-icon="alert"></span> High</div>`
                  : overall === "medium"
                    ? `<div class="badge warn"><span class="icon" data-icon="alert"></span> Medium</div>`
                    : `<div class="badge pass"><span class="icon" data-icon="check"></span> Low</div>`;
            const addr = a.listing_address ?? "Listing";
            return `<div class="audit-row" data-addr="${escapeHtml(addr)}" onclick="showAuditById('${a.id}')">
              <div style="width:36px;height:36px;border-radius:8px;background:var(--indigo-pale);display:flex;align-items:center;justify-content:center;"><span class="icon" data-icon="mappin"></span></div>
              <div style="flex:1;">
                <div class="audit-addr">${escapeHtml(addr)}</div>
                <div class="audit-meta">Audit · ${escapeHtml(when)}</div>
              </div>
              ${badge}
            </div>`;
          })
          .join("");
        list.innerHTML = rows;
        installIcons();
      } catch (e: any) {
        w.toast(e.message ?? "Failed to load audits");
      }
    };

    w.showAuditById = async (id: string) => {
      try {
        const res = await apiFetch(`/audits/${id}`);
        const a = res?.audit;
        if (!a) throw new Error("Audit not found");
        w.showApp("auditdetail");
        const root = document.getElementById("audit-detail-content");
        if (!root) return;
        const overall = a.result?.overallRisk ?? "low";
        const badge =
          overall === "critical"
            ? '<div class="badge critical"><span class="icon" data-icon="alert"></span> Critical</div>'
            : overall === "high"
              ? '<div class="badge warn"><span class="icon" data-icon="alert"></span> High</div>'
              : overall === "medium"
                ? '<div class="badge warn"><span class="icon" data-icon="alert"></span> Medium</div>'
                : '<div class="badge pass"><span class="icon" data-icon="check"></span> Low</div>';

        const findings = (a.result?.findings ?? []) as any[];
        const findingsHtml = findings.length
          ? findings
              .map(
                (f) => `<div style="padding:12px 14px;border:1px solid var(--border);border-radius:12px;margin-bottom:10px;background:#fff;">
                  <div style="font-weight:700;color:var(--indigo);margin-bottom:6px;">${escapeHtml(f.phrase ?? "")}</div>
                  <div style="font-size:13px;color:var(--muted);line-height:1.6;">${escapeHtml(f.explanation ?? "")}</div>
                </div>`
              )
              .join("")
          : `<div style="color:var(--muted);font-style:italic;">No findings.</div>`;

        root.innerHTML = `
          <div class="audit-detail">
            <div class="audit-detail-head">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="width:40px;height:40px;border-radius:10px;background:var(--indigo-pale);display:flex;align-items:center;justify-content:center;"><span class="icon" data-icon="mappin"></span></div>
                <div>
                  <div style="font-weight:700;color:var(--indigo);">${escapeHtml(a.listing_address ?? "Listing")}</div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px;">Audit · ${escapeHtml(new Date(a.created_at).toLocaleString())}</div>
                </div>
              </div>
              ${badge}
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px;">
              <div class="gen-panel">
                <h3><span class="icon" data-icon="file"></span> Original Copy</h3>
                <div class="live-draft"><p>${escapeHtml(String(a.input_text ?? "")).replaceAll("\n", "<br/>")}</p></div>
              </div>
              <div class="gen-panel">
                <h3><span class="icon" data-icon="sparkles"></span> Findings</h3>
                ${findingsHtml}
                <div class="draft-actions">
                  <button class="btn btn-outline btn-sm" onclick="rewriteAudit('${a.id}')">Rewrite Safer</button>
                  <button class="btn btn-primary btn-sm" onclick="toast('You can choose to publish even if risky — your call.')">Proceed Anyway</button>
                </div>
              </div>
            </div>
          </div>
        `;
        installIcons();

        // Wire Export PDF (second button in header actions) to real download.
        const exportBtn = document.querySelector("#view-auditdetail .header-actions button.btn.btn-outline.btn-sm:nth-child(2)") as HTMLButtonElement | null;
        if (exportBtn) {
          exportBtn.onclick = async () => {
            try {
              const { data } = await supabase.auth.getSession();
              const token = data.session?.access_token;
              if (!token) throw new Error("Unauthorized");
              const res = await fetch(`${env.apiBaseUrl}/audits/${a.id}/pdf`, { headers: { authorization: `Bearer ${token}` } });
              if (!res.ok) throw new Error(`Export failed (${res.status})`);
              const blob = await res.blob();
              const aTag = document.createElement("a");
              aTag.href = URL.createObjectURL(blob);
              aTag.download = `deed-audit-${a.id}.pdf`;
              aTag.click();
              w.toast("PDF exported!");
            } catch (e: any) {
              w.toast(e.message ?? "Export failed");
            }
          };
        }
      } catch (e: any) {
        w.toast(e.message ?? "Failed to load audit");
      }
    };

    w.rewriteAudit = async (id: string) => {
      try {
        const res = await apiFetch(`/audits/${id}`);
        const a = res?.audit;
        const rewritten = await apiFetch("/ai/audit/rewrite", { method: "POST", body: JSON.stringify({ text: a.input_text }) });
        navigator.clipboard.writeText(String(rewritten?.rewritten ?? "")).catch(() => {});
        w.toast("Rewrite copied to clipboard.");
      } catch (e: any) {
        w.toast(e.message ?? "Rewrite failed");
      }
    };

    w.loadSubscription = async () => {
      try {
        const res = await apiFetch("/me");
        w._me = res;
        const plan = res?.plan ?? "free";
        const el = document.querySelector("#view-subscription .sub-name") as HTMLElement | null;
        if (el) el.textContent = plan === "pro" ? "Pro Plan" : "Free Tier";

        const used = Number(res?.freeAuditScansThisMonth ?? 0);
        const limit = Number(res?.freeAuditLimit ?? 10);
        const pct = limit ? Math.min(100, Math.round((used / limit) * 100)) : 0;
        const usageLabel = document.querySelector("#view-subscription .usage-bar-label span") as HTMLElement | null;
        const usageRight = document.querySelector("#view-subscription .usage-bar-label span:last-child") as HTMLElement | null;
        const fill = document.querySelector("#view-subscription .u-bar-fill") as HTMLElement | null;
        if (usageLabel) usageLabel.textContent = plan === "pro" ? "Usage: unlimited" : `Usage: ${used}/${limit} scans used`;
        if (usageRight) usageRight.textContent = plan === "pro" ? "∞" : `${pct}% capacity`;
        if (fill) fill.style.width = plan === "pro" ? "100%" : `${pct}%`;

        const resetEl = document.querySelector("#view-subscription .sub-card div[style*='font-style:italic']") as HTMLElement | null;
        if (resetEl && plan !== "pro") {
          const now = new Date();
          const next = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));
          const days = Math.max(0, Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
          resetEl.textContent = `Your limit resets in ${days} day${days === 1 ? "" : "s"}.`;
        } else if (resetEl && plan === "pro") {
          resetEl.textContent = "Unlimited plan active.";
        }

        // Remove demo invoices.
        const billing = document.querySelector("#view-subscription .billing-sec") as HTMLElement | null;
        if (billing) billing.innerHTML = `<div style="color:var(--muted);font-style:italic;padding:10px 0;">Invoices appear here after your first successful payment.</div>`;
      } catch {
        // ignore
      }
    };

    w.loadDashboard = async () => {
      try {
        const res = await apiFetch("/dashboard");

        const userNameEl = document.querySelector(".user-pill .user-name") as HTMLElement | null;
        const userRoleEl = document.querySelector(".user-pill .user-role") as HTMLElement | null;
        const avEl = document.querySelector(".user-pill .user-av") as HTMLElement | null;
        const fullName = res?.profile?.full_name ?? "";
        const title = res?.profile?.title ?? "";
        const displayName = fullName || w._me?.user?.email || "Account";
        if (userNameEl) userNameEl.textContent = displayName;
        if (userRoleEl) userRoleEl.textContent = title || "Member";
        if (avEl) avEl.textContent = initials(displayName);

        const statVals = Array.from(document.querySelectorAll("#view-dashboard .stat-card .stat-value")) as HTMLElement[];
        if (statVals[0]) statVals[0].textContent = `${res.stats.portfolioHealthPct}%`;
        if (statVals[1]) statVals[1].textContent = String(res.stats.activeAlerts);
        if (statVals[2]) statVals[2].textContent = String(res.stats.scansThisMonth);
        if (statVals[3]) statVals[3].textContent = `${Math.round(res.stats.minutesSavedThisMonth / 60)}h`;

        const list = document.getElementById("dash-audit-list");
        if (list) {
          const audits = (res.recentAudits ?? []) as any[];
          list.innerHTML = audits.length
            ? audits
                .map((a) => {
                  const overall = a.result?.overallRisk ?? "low";
                  const badge =
                    overall === "critical"
                      ? `<div class="badge critical"><span class="icon" data-icon="alert"></span> Critical</div>`
                      : overall === "high"
                        ? `<div class="badge warn"><span class="icon" data-icon="alert"></span> High</div>`
                        : overall === "medium"
                          ? `<div class="badge warn"><span class="icon" data-icon="alert"></span> Medium</div>`
                          : `<div class="badge pass"><span class="icon" data-icon="check"></span> Low</div>`;
                  return `<div class="audit-row" data-addr="${escapeHtml(a.listing_address ?? "Listing")}" onclick="showAuditById('${a.id}')">
                    <div style="width:36px;height:36px;border-radius:8px;background:var(--indigo-pale);display:flex;align-items:center;justify-content:center;"><span class="icon" data-icon="mappin"></span></div>
                    <div style="flex:1;">
                      <div class="audit-addr">${escapeHtml(a.listing_address ?? "Listing")}</div>
                      <div class="audit-meta">Audit · ${escapeHtml(new Date(a.created_at).toLocaleString())}</div>
                    </div>
                    ${badge}
                  </div>`;
                })
                .join("")
            : `<div style="color:var(--muted);font-style:italic;">No audits yet.</div>`;
          installIcons();
        }

        const runBtn = document.querySelector("#view-dashboard .header-actions .btn.btn-primary") as HTMLButtonElement | null;
        if (runBtn) runBtn.onclick = () => w.showApp("audit");
      } catch (e: any) {
        w.toast(e.message ?? "Failed to load dashboard");
      }
    };

    w.loadProfileForm = async () => {
      try {
        const res = await apiFetch("/profile");
        const p = res?.profile ?? {};
        const root = document.getElementById("st-profile");
        if (!root) return;
        const inputs = root.querySelectorAll("input");
        if (inputs[0]) (inputs[0] as HTMLInputElement).value = p.full_name ?? "";
        if (inputs[1]) (inputs[1] as HTMLInputElement).value = p.title ?? "";
        if (inputs[2]) (inputs[2] as HTMLInputElement).value = w._me?.user?.email ?? "";
        if (inputs[3]) (inputs[3] as HTMLInputElement).value = p.phone ?? "";
        if (inputs[4]) (inputs[4] as HTMLInputElement).value = p.brokerage_name ?? "";

        const saveBtn = root.querySelector("button.btn.btn-primary") as HTMLButtonElement | null;
        if (saveBtn) {
          saveBtn.onclick = async () => {
            try {
              await apiFetch("/profile", {
                method: "PATCH",
                body: JSON.stringify({
                  full_name: (inputs[0] as HTMLInputElement).value,
                  title: (inputs[1] as HTMLInputElement).value,
                  phone: (inputs[3] as HTMLInputElement).value,
                  brokerage_name: (inputs[4] as HTMLInputElement).value
                })
              });
              w.toast("Profile updated!");
              w.loadDashboard?.();
            } catch (e: any) {
              w.toast(e.message ?? "Save failed");
            }
          };
        }
      } catch (e: any) {
        w.toast(e.message ?? "Failed to load profile");
      }
    };

    w.loadFollowups = async () => {
      try {
        const res = await apiFetch("/followups");
        const seqs = (res?.sequences ?? []) as any[];
        const host = document.getElementById("fu-analytics") as HTMLElement | null;
        if (!host) return;
        // Replace the demo list in analytics view (it's the only list-like container in legacy markup).
        const container = host.querySelector(".audit-list") as HTMLElement | null;
        if (container) {
          container.innerHTML = seqs.length
            ? seqs
                .map((s) => {
                  return `<div class="audit-row" onclick="openSequence('${s.id}')">
                    <div style="flex:1;">
                      <div class="audit-addr">${escapeHtml(s.name)}</div>
                      <div class="audit-meta">${escapeHtml(s.stage ?? "")}</div>
                    </div>
                    <div class="badge active-b">${escapeHtml(s.status ?? "active")}</div>
                  </div>`;
                })
                .join("")
            : `<div style="color:var(--muted);font-style:italic;">No sequences yet.</div>`;
        }

        // Add a "New sequence" button next to Analytics.
        const hdr = document.querySelector("#view-followup .header-actions") as HTMLElement | null;
        if (hdr && !hdr.querySelector("[data-new-seq]")) {
          const b = document.createElement("button");
          b.className = "btn btn-primary btn-sm";
          b.setAttribute("data-new-seq", "1");
          b.textContent = "New Sequence";
          b.onclick = async () => {
            const name = window.prompt("Sequence name (e.g., 'Brokerage Owner Outreach')") ?? "";
            if (!name.trim()) return;
            const stage = window.prompt("Stage (e.g., 'Warm Consideration')") ?? "";
            if (!stage.trim()) return;
            await apiFetch("/followups", { method: "POST", body: JSON.stringify({ name, stage, leadName: "John" }) });
            w.toast("Sequence created.");
            w.loadFollowups?.();
          };
          hdr.prepend(b);
        }

        (window as any).openSequence = async (id: string) => {
          const r = await apiFetch(`/followups/${id}`);
          const steps = (r?.steps ?? []) as any[];
          if (!steps.length) return w.toast("No steps found");
          w._activeSequenceId = id;
          w._sequenceSteps = steps;
          const first = steps[0];
          const subj = document.getElementById("e-subject");
          const body = document.getElementById("e-body");
          if (subj) subj.textContent = `Subject: ${first.subject}`;
          if (body) body.innerHTML = first.body_html;
          w.toast("Sequence loaded");
        };
      } catch (e: any) {
        w.toast(e.message ?? "Failed to load follow-ups");
      }
    };

    // Legacy demo handler: keep present so hardcoded demo markup doesn't break before hydration.
    w.showAuditDetail = () => {
      w.toast("Loading real audits…");
      w.showApp("audit");
    };

    w.applyFix = () => {
      w.toast("Use Rewrite Safer in the real audit detail.");
    };

    w.runAudit = async () => {
      try {
        w.toast("Scanning listing...");
        const input = (document.getElementById("audit-input") as HTMLTextAreaElement | null)?.value ?? "";
        if (!input.trim()) {
          w.toast("Paste listing copy to audit.");
          return;
        }
        const res = await apiFetch("/ai/audit/scan", { method: "POST", body: JSON.stringify({ text: input }) });
        const scoreEl = document.getElementById("audit-score");
        if (scoreEl) scoreEl.textContent = `${res.score}`;
        w.toast("Audit complete.");
        // Refresh history if user is on the audit view.
        w.loadAuditHistory?.();
      } catch (e: any) {
        w.toast(e.message ?? "Audit failed");
      }
    };

    w.generateListing = async () => {
      const addr = (document.getElementById("g-addr") as HTMLInputElement | null)?.value || "123 Maple Avenue";
      const price = (document.getElementById("g-price") as HTMLInputElement | null)?.value || "$1,250,000";
      const sqft = (document.getElementById("g-sqft") as HTMLInputElement | null)?.value || "";
      const beds = (document.getElementById("g-beds") as HTMLSelectElement | null)?.value || "";
      const baths = (document.getElementById("g-baths") as HTMLSelectElement | null)?.value || "";
      const feats = (document.getElementById("g-feats") as HTMLTextAreaElement | null)?.value || "";
      const usp = (document.getElementById("g-usp") as HTMLInputElement | null)?.value || "";
      const out = document.getElementById("g-output");
      if (!out) return;
      out.innerHTML = '<p style="color:var(--muted);font-style:italic;">Generating compliant listing copy...</p>';
      try {
        const res = await apiFetch("/ai/listing/generate", {
          method: "POST",
          body: JSON.stringify({ address: addr, price, sqft, beds, baths, features: feats, usp })
        });
        const paragraphs = String(res.text ?? "")
          .split(/\n\s*\n/)
          .map((p: string) => p.trim())
          .filter(Boolean)
          .map((p: string) => `<p>${p.replaceAll("\n", "<br/>")}</p>`)
          .join("");
        out.innerHTML = paragraphs || "<p>(No output)</p>";
      } catch (e: any) {
        out.innerHTML = "<p style=\"color:var(--red);\">Generation failed.</p>";
        w.toast(e.message ?? "Generation failed");
      }
    };

    w.copyDraft = () => {
      navigator.clipboard.writeText(document.getElementById("g-output")?.innerText ?? "").catch(() => {});
      w.toast("Listing copy copied to clipboard!");
    };

    w.enhanceDraft = async () => {
      const out = document.getElementById("g-output");
      if (!out) return;
      const current = out.innerText ?? "";
      if (!current.trim()) return w.toast("Generate a draft first.");
      w.toast("Enhancing prose...");
      try {
        const res = await apiFetch("/ai/audit/rewrite", { method: "POST", body: JSON.stringify({ text: current }) });
        out.innerHTML = String(res.rewritten ?? "")
          .split(/\n\s*\n/)
          .map((p: string) => p.trim())
          .filter(Boolean)
          .map((p: string) => `<p>${p.replaceAll("\n", "<br/>")}</p>`)
          .join("");
        w.toast("Prose enhanced!");
      } catch (e: any) {
        w.toast(e.message ?? "Enhance failed");
      }
    };

    w.discardDraft = () => {
      const out = document.getElementById("g-output");
      if (!out) return;
      out.innerHTML = '<p style="color:var(--muted);font-style:italic;">Fill in the property details and click Generate Description to create your listing.</p>';
      w.toast("Draft discarded.");
    };

    w.finalizeDraft = () => w.toast("Listing finalized and ready to publish!");

    let curStep = 2;
    let analyticsOpen = false;

    w.setStep = (n: number) => {
      curStep = n;
      document.querySelectorAll("#steps-bar .step-pill").forEach((p, i) => {
        p.classList.remove("active", "done");
        if (i + 1 < n) p.classList.add("done");
        else if (i + 1 === n) p.classList.add("active");
      });
      const label = document.getElementById("step-label");
      const subj = document.getElementById("e-subject");
      const body = document.getElementById("e-body");
      if (label) label.textContent = (stepLabels as any)[n - 1];
      if (w._activeSequenceId && Array.isArray(w._sequenceSteps)) {
        const step = w._sequenceSteps.find((s: any) => Number(s.step_no) === n);
        if (subj) subj.textContent = `Subject: ${step?.subject ?? ""}`;
        if (body) body.innerHTML = step?.body_html ?? "";
      } else {
        if (subj) subj.textContent = (emailTpls as any)[n - 1].s;
        if (body) body.innerHTML = (emailTpls as any)[n - 1].b;
      }
    };

    w.editEmail = () => {
      const b = document.getElementById("e-body");
      if (!b) return;
      b.innerHTML = `<textarea style="width:100%;min-height:200px;font-family:inherit;font-size:14px;border:1px solid var(--border);border-radius:8px;padding:12px;">${(b as any).innerText}</textarea>`;
      w.toast("Email is now editable");
    };

    w.regenEmail = async () => {
      try {
        w.toast("Regenerating with updated tone...");
        if (!w._activeSequenceId) {
          const stage = (stepLabels as any)[curStep - 1];
          const res = await apiFetch("/ai/followup/generate", { method: "POST", body: JSON.stringify({ stage, leadName: "John" }) });
          document.getElementById("e-subject")!.textContent = `Subject: ${res.subject}`;
          document.getElementById("e-body")!.innerHTML = res.bodyHtml;
          w.toast("Email regenerated!");
          return;
        }
        const res = await apiFetch(`/followups/${w._activeSequenceId}/steps/${curStep}/regen`, { method: "POST", body: JSON.stringify({}) });
        document.getElementById("e-subject")!.textContent = `Subject: ${res.subject}`;
        document.getElementById("e-body")!.innerHTML = res.bodyHtml;
        w.toast("Email regenerated!");
      } catch (e: any) {
        w.toast(e.message ?? "Regeneration failed");
      }
    };

    w.copyEmail = () => {
      navigator.clipboard.writeText(document.getElementById("e-body")?.innerText ?? "").catch(() => {});
      w.toast("Email copied to clipboard!");
    };

    w.toggleAnalytics = () => {
      analyticsOpen = !analyticsOpen;
      const main = document.getElementById("fu-main");
      const an = document.getElementById("fu-analytics");
      if (main) main.style.display = analyticsOpen ? "none" : "block";
      if (an) an.style.display = analyticsOpen ? "block" : "none";
    };

    w.simulateUpload = () => {
      // replaced by real upload in `handleVoiceFilePick`
      w.toast("Click the upload zone to add files.");
    };

    w.removeFile = async (el: HTMLElement) => {
      // UI removal only; server delete can be added once you want hard-delete semantics.
      el.closest(".file-chip")?.remove();
      w.toast("File removed.");
    };

    w.setTab = (el: HTMLElement, id: string) => {
      document.querySelectorAll(".s-tab").forEach((t) => t.classList.remove("active"));
      el.classList.add("active");
      ["st-profile", "st-notif", "st-integ", "st-sec"].forEach((t) => {
        const e = document.getElementById(t);
        if (e) e.style.display = t === id ? "block" : "none";
      });
    };

    w.openModal = (id: string) => document.getElementById(id)?.classList.add("open");
    w.closeModal = (id: string) => document.getElementById(id)?.classList.remove("open");

    w.completeUpgrade = () => {
      (async () => {
        try {
          await w.loadSubscription?.();
          const userId = w._me?.user?.id;
          if (!userId) throw new Error("Please sign in first");
          if (!env.paddle.clientToken || !env.paddle.priceIdPro) {
            throw new Error("Paddle is not configured (missing client token or price id)");
          }

          await ensurePaddleLoaded(env.paddle.env, env.paddle.clientToken);
          w.toast("Opening secure checkout...");
          w.closeModal?.("upgrade-modal");

          w.Paddle.Checkout.open({
            items: [{ priceId: env.paddle.priceIdPro, quantity: 1 }],
            customData: { user_id: userId }
          });

          // After checkout completes, Paddle webhook flips plan; we poll `/me` briefly to reflect it.
          const start = Date.now();
          const poll = async () => {
            if (Date.now() - start > 30_000) return;
            try {
              const me = await apiFetch("/me");
              w._me = me;
              if (me?.plan === "pro") {
                w.toast("Pro activated!");
                w.loadSubscription?.();
                return;
              }
            } catch {}
            setTimeout(poll, 1500);
          };
          setTimeout(poll, 1500);
        } catch (e: any) {
          w.toast(e.message ?? "Checkout failed");
        }
      })();
    };

    w.doSignup = async () => {
      const n = (document.getElementById("su-name") as HTMLInputElement | null)?.value ?? "";
      const e = (document.getElementById("su-email") as HTMLInputElement | null)?.value ?? "";
      const p = (document.getElementById("su-pass") as HTMLInputElement | null)?.value ?? "";
      if (!n || !e || !p) return w.toast("Please fill in all fields");
      if (p.length < 12) return w.toast("Password must be at least 12 characters");
      const { error } = await supabase.auth.signUp({ email: e, password: p, options: { data: { name: n } } });
      if (error) return w.toast(error.message);
      w.toast("Check your email to confirm your account.");
      w.showApp("dashboard");
    };

    w.doLogin = async () => {
      const e = (document.querySelector("#login input[type=email]") as HTMLInputElement | null)?.value ?? "";
      const p = (document.querySelector("#login input[type=password]") as HTMLInputElement | null)?.value ?? "";
      const { error } = await supabase.auth.signInWithPassword({ email: e, password: p });
      if (error) return w.toast(error.message);
      w.showApp("dashboard");
    };

    document.querySelectorAll(".modal-overlay").forEach((m) =>
      m.addEventListener("click", (e) => {
        if (e.target === m) (m as HTMLElement).classList.remove("open");
      })
    );

    const loginPrimary = document.querySelector("#login button.btn.btn-primary") as HTMLButtonElement | null;
    if (loginPrimary) loginPrimary.onclick = () => w.doLogin();

    // Default init: ensure demo email step UI is coherent.
    w.setStep(2);
    w.loadAuditHistory?.();
    w.loadSubscription?.();
    w.loadDashboard?.();
    installIcons();

    // Wire voice upload zone to hidden file input and real Supabase Storage.
    const zone = document.querySelector("#view-voice .upload-zone") as HTMLElement | null;
    if (zone) {
      const input = document.createElement("input");
      input.type = "file";
      input.multiple = true;
      input.accept = ".pdf,.doc,.docx,.txt,.md";
      input.style.display = "none";
      input.onchange = async () => {
        const files = Array.from(input.files ?? []);
        for (const f of files) await handleVoiceFilePick(f, w);
        input.value = "";
        await refreshVoiceFiles(w);
      };
      document.body.appendChild(input);
      zone.onclick = () => input.click();
    }
    refreshVoiceFiles(w).catch(() => {});
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: legacyBodyHtml }} />;
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const a = parts[0]?.[0] ?? "D";
  const b = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return (a + b).toUpperCase();
}

async function refreshVoiceFiles(w: any) {
  const list = document.getElementById("file-list");
  if (!list) return;
  try {
    const res = await apiFetch("/storage/voice/list");
    const files = (res?.files ?? []) as any[];
    list.innerHTML = files.length
      ? files
          .map((f) => {
            const name = f.filename ?? "file";
            return `<div class="file-chip">
              <span class="icon" data-icon="file"></span> ${escapeHtml(name)}
              <span class="rm" onclick="downloadVoiceFile('${escapeHtml(String(f.storage_path ?? ""))}')"><span class="icon" data-icon="download"></span></span>
            </div>`;
          })
          .join("")
      : `<div style="color:var(--muted);font-style:italic;">No files uploaded yet.</div>`;
    installIcons();

    (window as any).downloadVoiceFile = async (path: string) => {
      try {
        const r = await apiFetch("/storage/voice/download-url", { method: "POST", body: JSON.stringify({ path }) });
        if (!r?.url) throw new Error("Missing download URL");
        window.open(r.url, "_blank");
      } catch (e: any) {
        w.toast(e.message ?? "Download failed");
      }
    };
  } catch (e: any) {
    list.innerHTML = `<div style="color:var(--red);">Failed to load files.</div>`;
  }
}

async function handleVoiceFilePick(file: File, w: any) {
  try {
    w.toast(`Uploading ${file.name}...`);
    const up = await apiFetch("/storage/voice/upload-url", {
      method: "POST",
      body: JSON.stringify({ filename: file.name, contentType: file.type || "application/octet-stream" })
    });
    const signedUrl = up?.signedUrl;
    const token = up?.token;
    if (!signedUrl || !token) throw new Error("Missing upload URL");

    const res = await fetch(signedUrl, {
      method: "PUT",
      headers: { "content-type": file.type || "application/octet-stream" },
      body: file
    });
    if (!res.ok) throw new Error(`Upload failed (${res.status})`);
    w.toast("File uploaded!");
  } catch (e: any) {
    w.toast(e.message ?? "Upload failed");
  }
}

async function ensurePaddleLoaded(paddleEnv: "sandbox" | "live", clientToken: string) {
  const w = window as any;
  if (w.Paddle?.Checkout?.open) return;

  await new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Failed to load Paddle.js"));
    document.head.appendChild(s);
  });

  if (!w.Paddle?.Initialize) throw new Error("Paddle.js failed to initialize");
  w.Paddle.Initialize({
    token: clientToken,
    environment: paddleEnv
  });
}
