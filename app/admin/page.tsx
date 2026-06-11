"use client";

// ---------------------------------------------------------------------------
// ERA ADMIN — DEMO STRUCTURE ONLY.
// Intentionally public, backed by local component state seeded from mock JSON.
// There is NO authentication, NO database persistence and NO access control.
// All of these MUST be implemented before production.
// ---------------------------------------------------------------------------

import { useState } from "react";
import {
  Badge,
  DemoBanner,
  Panel,
  PortalHeader,
  priorityTone,
  statusTone,
} from "@/components/PortalUI";
import { mockClients } from "@/data/mockClients";
import { mockRequests, type ClientRequest, type RequestStatus } from "@/data/mockRequests";
import { mockBugs, type BugReport, type BugStatus } from "@/data/mockBugs";

const STATUSES: RequestStatus[] = ["New", "In Progress", "Completed"];

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-AU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default function AdminPage() {
  const [requests, setRequests] = useState<ClientRequest[]>(mockRequests);
  const [bugs, setBugs] = useState<BugReport[]>(mockBugs);

  const setRequestStatus = (id: string, status: RequestStatus) =>
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status } : r)),
    );

  const setBugStatus = (id: string, status: BugStatus) =>
    setBugs((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));

  const newCount =
    requests.filter((r) => r.status === "New").length +
    bugs.filter((b) => b.status === "New").length;
  const inProgress =
    requests.filter((r) => r.status === "In Progress").length +
    bugs.filter((b) => b.status === "In Progress").length;

  const stats = [
    { label: "Clients", value: String(mockClients.length) },
    { label: "New items", value: String(newCount) },
    { label: "In progress", value: String(inProgress) },
    { label: "Open bugs", value: String(bugs.filter((b) => b.status !== "Completed").length) },
  ];

  return (
    <main className="min-h-screen">
      <DemoBanner />
      <PortalHeader
        eyebrow="ERA Admin"
        title="Operations overview"
        intro="Incoming requests, bug reports and client status across every active Business Growth System."
      />

      <div className="mx-auto max-w-6xl space-y-8 px-6 py-12">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="glass rounded-2xl p-5">
              <p className="text-xs text-ink-500">{s.label}</p>
              <p className="mt-2 text-2xl font-semibold text-ink-100">
                {s.value}
              </p>
            </div>
          ))}
        </div>

        {/* Incoming update / support requests */}
        <Panel title="Incoming requests">
          <div className="space-y-3">
            {requests.map((r) => (
              <div
                key={r.id}
                className="flex flex-col gap-3 rounded-xl border border-line bg-white/[0.02] p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-ink-100">
                      {r.company}
                    </span>
                    <Badge tone="slate">{r.type}</Badge>
                    <Badge tone={priorityTone(r.priority)}>{r.priority}</Badge>
                  </div>
                  <p className="mt-1 truncate text-sm text-ink-300">
                    {r.title}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-ink-500">{fmtDate(r.date)}</span>
                  <StatusSelect
                    value={r.status}
                    onChange={(s) => setRequestStatus(r.id, s)}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Incoming bug reports */}
        <Panel title="Incoming bug reports">
          <div className="space-y-3">
            {bugs.map((b) => (
              <div
                key={b.id}
                className="flex flex-col gap-3 rounded-xl border border-line bg-white/[0.02] p-4 md:flex-row md:items-center md:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-ink-100">
                      {b.company}
                    </span>
                    <Badge tone={priorityTone(b.severity)}>{b.severity}</Badge>
                  </div>
                  <p className="mt-1 truncate text-sm text-ink-300">
                    {b.title}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-ink-500">{fmtDate(b.date)}</span>
                  <StatusSelect
                    value={b.status}
                    onChange={(s) => setBugStatus(b.id, s)}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Client list */}
        <Panel title="Clients">
          {/* header row (desktop) */}
          <div className="hidden grid-cols-[1.5fr_1fr_0.8fr_1fr_0.9fr] gap-4 border-b border-line pb-3 text-xs uppercase tracking-wide text-ink-500 md:grid">
            <span>Client</span>
            <span>Contact</span>
            <span>Plan</span>
            <span>Status</span>
            <span>Since</span>
          </div>
          <div className="divide-y divide-line">
            {mockClients.map((c) => (
              <div
                key={c.id}
                className="grid grid-cols-1 gap-1 py-4 text-sm md:grid-cols-[1.5fr_1fr_0.8fr_1fr_0.9fr] md:items-center md:gap-4"
              >
                <div>
                  <p className="font-medium text-ink-100">{c.company}</p>
                  <p className="text-xs text-ink-500">{c.email}</p>
                </div>
                <span className="text-ink-300">{c.contact}</span>
                <span>
                  <Badge tone="blue">{c.plan}</Badge>
                </span>
                <span>
                  <Badge tone={statusTone(c.status === "Live" ? "Completed" : c.status)}>
                    {c.status}
                  </Badge>
                </span>
                <span className="text-xs text-ink-500">{fmtDate(c.since)}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </main>
  );
}

function StatusSelect({
  value,
  onChange,
}: {
  value: RequestStatus;
  onChange: (s: RequestStatus) => void;
}) {
  return (
    <label className="relative inline-flex items-center">
      <span className="sr-only">Change status</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as RequestStatus)}
        className={`cursor-pointer appearance-none rounded-full border px-3 py-1 text-xs font-medium outline-none ${
          statusTone(value) === "emerald"
            ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
            : statusTone(value) === "amber"
              ? "border-amber-400/20 bg-amber-400/10 text-amber-300"
              : "border-blue-500/20 bg-blue-500/10 text-blue-400"
        }`}
      >
        {STATUSES.map((s) => (
          <option key={s} value={s} className="bg-bg-900 text-ink-100">
            {s}
          </option>
        ))}
      </select>
    </label>
  );
}
