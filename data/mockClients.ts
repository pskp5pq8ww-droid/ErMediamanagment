// ---------------------------------------------------------------------------
// DEMO DATA ONLY.
// This is sample data used to drive the portal/admin demo pages. There is no
// database, no persistence and no access control. Replace with a real backend
// before production. See app/portal/page.tsx and app/admin/page.tsx.
// ---------------------------------------------------------------------------

export type PlanType = "Starter" | "Growth" | "Scale";
export type ProjectStatus =
  | "Discovery"
  | "In Progress"
  | "Live"
  | "Maintenance";

export type Client = {
  id: string;
  contact: string;
  company: string;
  email: string;
  plan: PlanType;
  status: ProjectStatus;
  since: string; // ISO date
};

export const mockClients: Client[] = [
  {
    id: "c-001",
    contact: "James Morgan",
    company: "Northline Depot",
    email: "james@northlinedepot.com.au",
    plan: "Growth",
    status: "In Progress",
    since: "2026-02-18",
  },
  {
    id: "c-002",
    contact: "Aisha Khan",
    company: "Coastline Plumbing",
    email: "aisha@coastlineplumbing.com.au",
    plan: "Starter",
    status: "Live",
    since: "2025-11-04",
  },
  {
    id: "c-003",
    contact: "Liam Tran",
    company: "Meridian Logistics",
    email: "liam@meridianlogistics.com.au",
    plan: "Scale",
    status: "Maintenance",
    since: "2025-08-22",
  },
  {
    id: "c-004",
    contact: "Sofia Rossi",
    company: "Harbour Dental Group",
    email: "sofia@harbourdental.com.au",
    plan: "Growth",
    status: "Discovery",
    since: "2026-05-29",
  },
];

/** The client whose dashboard the demo /portal page represents. */
export const demoClient = mockClients[0];
