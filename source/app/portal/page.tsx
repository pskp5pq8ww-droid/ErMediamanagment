"use client";

// ---------------------------------------------------------------------------
// CLIENT PORTAL — DEMO STRUCTURE ONLY.
// This page is intentionally public and uses local component state seeded from
// mock JSON. There is NO authentication, NO database persistence and NO access
// control. All of these MUST be implemented before production.
// ---------------------------------------------------------------------------

import { useMemo, useState, type FormEvent } from "react";
import {
  Badge,
  DemoBanner,
  Panel,
  PortalHeader,
  fieldClass,
  labelClass,
  priorityTone,
  statusTone,
} from "@/components/PortalUI";
import { demoClient } from "@/data/mockClients";
import {
  mockRequests,
  type ClientRequest,
  type Priority,
  type RequestType,
} from "@/data/mockRequests";
import { mockBugs, type BugReport, type BugSeverity } from "@/data/mockBugs";

const TODAY = "2026-06-11";

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-AU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

let seq = 9000;
const nextId = (prefix: string) => `${prefix}-${++seq}`;

export default function PortalPage() {
  const [requests, setRequests] = useState<ClientRequest[]>(() =>
    mockRequests.filter((r) => r.clientId === demoClient.id),
  );
  const [bugs, setBugs] = useState<BugReport[]>(() =>
    mockBugs.filter((b) => b.clientId === demoClient.id),
  );

  const updates = [
    { date: "2026-06-10", text: "Driver report weekly PDF export moved to testing." },
    { date: "2026-06-04", text: "New ERA portal access provisioned for your team." },
    { date: "2026-05-27", text: "Reporting dashboard v2 deployed to production." },
  ];

  const activeRequests = requests.filter((r) => r.status !== "Completed").length;
  const openBugs = bugs.filter((b) => b.status !== "Completed").length;

  const addRequest = (type: RequestType) => (data: {
    title: string;
    detail: string;
    priority: Priority;
  }) => {
    setRequests((prev) => [
      {
        id: nextId("r"),
        clientId: demoClient.id,
        company: demoClient.company,
        type,
        title: data.title,
        detail: data.detail,
        priority: data.priority,
        date: TODAY,
        status: "New",
      },
      ...prev,
    ]);
  };

  const addBug = (data: {
    title: string;
    detail: string;
    severity: BugSeverity;
  }) => {
    setBugs((prev) => [
      {
        id: nextId("b"),
        clientId: demoClient.id,
        company: demoClient.company,
        title: data.title,
        detail: data.detail,
        severity: data.severity,
        date: TODAY,
        status: "New",
      },
      ...prev,
    ]);
  };

  const stats = useMemo(
    () => [
      { label: "Current plan", value: demoClient.plan },
      { label: "Project status", value: demoClient.status },
      { label: "Active requests", value: String(activeRequests) },
      { label: "Open bug reports", value: String(openBugs) },
    ],
    [activeRequests, openBugs],
  );

  return (
    <main className="min-h-screen">
      <DemoBanner />
      <PortalHeader
        eyebrow="Client Portal"
        title={`Welcome, ${demoClient.contact.split(" ")[0]}.`}
        intro="Track your active systems, request updates, report issues and monitor the progress of your Business Growth System."
        actions={<Badge tone="cyan">{demoClient.company}</Badge>}
      />

      <div className="mx-auto max-w-6xl space-y-8 px-6 py-12">
        {/* Stat cards */}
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

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Active requests */}
          <Panel title="Your requests">
            {requests.length === 0 ? (
              <Empty>No requests yet.</Empty>
            ) : (
              <ul className="space-y-3">
                {requests.map((r) => (
                  <li
                    key={r.id}
                    className="rounded-xl border border-line bg-white/[0.02] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-ink-100">
                        {r.title}
                      </p>
                      <Badge tone={statusTone(r.status)}>{r.status}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-ink-500">{r.detail}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-ink-500">
                      <Badge tone="slate">{r.type}</Badge>
                      <Badge tone={priorityTone(r.priority)}>
                        {r.priority}
                      </Badge>
                      <span className="ml-auto">{fmtDate(r.date)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          {/* Bug reports */}
          <Panel title="Bug reports">
            {bugs.length === 0 ? (
              <Empty>No bugs reported.</Empty>
            ) : (
              <ul className="space-y-3">
                {bugs.map((b) => (
                  <li
                    key={b.id}
                    className="rounded-xl border border-line bg-white/[0.02] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-medium text-ink-100">
                        {b.title}
                      </p>
                      <Badge tone={statusTone(b.status)}>{b.status}</Badge>
                    </div>
                    <p className="mt-1 text-sm text-ink-500">{b.detail}</p>
                    <div className="mt-3 flex items-center gap-2 text-xs text-ink-500">
                      <Badge tone={priorityTone(b.severity)}>
                        {b.severity}
                      </Badge>
                      <span className="ml-auto">{fmtDate(b.date)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        {/* Recent updates */}
        <Panel title="Recent updates">
          <ol className="relative space-y-5 border-l border-line pl-6">
            {updates.map((u) => (
              <li key={u.text} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-gradient" />
                <p className="text-sm text-ink-100">{u.text}</p>
                <p className="mt-0.5 text-xs text-ink-500">{fmtDate(u.date)}</p>
              </li>
            ))}
          </ol>
        </Panel>

        {/* Forms */}
        <div className="grid gap-6 lg:grid-cols-3">
          <RequestForm
            title="Request an update"
            cta="Submit update request"
            withPriority
            onSubmit={addRequest("Update")}
          />
          <RequestForm
            title="Support request"
            cta="Send support request"
            withPriority
            onSubmit={addRequest("Support")}
          />
          <BugForm onSubmit={addBug} />
        </div>
      </div>
    </main>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return <p className="py-6 text-center text-sm text-ink-500">{children}</p>;
}

// ---- Forms ----------------------------------------------------------------

function RequestForm({
  title,
  cta,
  withPriority,
  onSubmit,
}: {
  title: string;
  cta: string;
  withPriority?: boolean;
  onSubmit: (d: { title: string; detail: string; priority: Priority }) => void;
}) {
  const [t, setT] = useState("");
  const [detail, setDetail] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!t.trim()) return;
    onSubmit({ title: t.trim(), detail: detail.trim(), priority });
    setT("");
    setDetail("");
    setPriority("Medium");
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  };

  return (
    <Panel title={title}>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className={labelClass}>Title</label>
          <input
            className={fieldClass}
            value={t}
            onChange={(e) => setT(e.target.value)}
            placeholder="Short summary"
            required
          />
        </div>
        <div>
          <label className={labelClass}>Details</label>
          <textarea
            className={`${fieldClass} min-h-[88px] resize-none`}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="What would you like us to do?"
          />
        </div>
        {withPriority ? (
          <div>
            <label className={labelClass}>Priority</label>
            <select
              className={fieldClass}
              value={priority}
              onChange={(e) => setPriority(e.target.value as Priority)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        ) : null}
        <button
          type="submit"
          className="w-full rounded-xl bg-blue-gradient px-4 py-2.5 text-sm font-semibold text-bg-950 transition-transform hover:scale-[1.02]"
        >
          {done ? "Submitted ✓" : cta}
        </button>
      </form>
    </Panel>
  );
}

function BugForm({
  onSubmit,
}: {
  onSubmit: (d: { title: string; detail: string; severity: BugSeverity }) => void;
}) {
  const [t, setT] = useState("");
  const [detail, setDetail] = useState("");
  const [severity, setSeverity] = useState<BugSeverity>("Medium");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!t.trim()) return;
    onSubmit({ title: t.trim(), detail: detail.trim(), severity });
    setT("");
    setDetail("");
    setSeverity("Medium");
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  };

  return (
    <Panel title="Report a bug">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className={labelClass}>What happened?</label>
          <input
            className={fieldClass}
            value={t}
            onChange={(e) => setT(e.target.value)}
            placeholder="Short summary"
            required
          />
        </div>
        <div>
          <label className={labelClass}>Steps / details</label>
          <textarea
            className={`${fieldClass} min-h-[88px] resize-none`}
            value={detail}
            onChange={(e) => setDetail(e.target.value)}
            placeholder="Where did it happen and what did you expect?"
          />
        </div>
        <div>
          <label className={labelClass}>Severity</label>
          <select
            className={fieldClass}
            value={severity}
            onChange={(e) => setSeverity(e.target.value as BugSeverity)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full rounded-xl border border-line px-4 py-2.5 text-sm font-semibold text-ink-100 transition-colors hover:border-blue-400/50"
        >
          {done ? "Reported ✓" : "Submit bug report"}
        </button>
      </form>
    </Panel>
  );
}
