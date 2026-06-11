// DEMO DATA ONLY — see note in data/mockClients.ts.

export type BugSeverity = "Low" | "Medium" | "High" | "Critical";
export type BugStatus = "New" | "In Progress" | "Completed";

export type BugReport = {
  id: string;
  clientId: string;
  company: string;
  title: string;
  detail: string;
  severity: BugSeverity;
  date: string; // ISO date received
  status: BugStatus;
};

export const mockBugs: BugReport[] = [
  {
    id: "b-318",
    clientId: "c-001",
    company: "Northline Depot",
    title: "Photo upload fails over 5MB",
    detail:
      "Drivers uploading a large end-of-day photo see a spinner that never finishes.",
    severity: "High",
    date: "2026-06-10",
    status: "New",
  },
  {
    id: "b-315",
    clientId: "c-003",
    company: "Meridian Logistics",
    title: "Date filter resets when switching tabs",
    detail: "The selected date range clears whenever I open the Reports tab.",
    severity: "Medium",
    date: "2026-06-06",
    status: "In Progress",
  },
  {
    id: "b-312",
    clientId: "c-002",
    company: "Coastline Plumbing",
    title: "Confirmation email missing job address",
    detail: "Auto-generated booking confirmations don't include the site address.",
    severity: "Low",
    date: "2026-06-03",
    status: "Completed",
  },
];
