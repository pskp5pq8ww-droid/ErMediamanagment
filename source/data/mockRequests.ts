// DEMO DATA ONLY — see note in data/mockClients.ts.

export type RequestType = "Update" | "Support";
export type Priority = "Low" | "Medium" | "High";
export type RequestStatus = "New" | "In Progress" | "Completed";

export type ClientRequest = {
  id: string;
  clientId: string;
  company: string;
  type: RequestType;
  title: string;
  detail: string;
  priority: Priority;
  date: string; // ISO date received
  status: RequestStatus;
};

export const mockRequests: ClientRequest[] = [
  {
    id: "r-1042",
    clientId: "c-001",
    company: "Northline Depot",
    type: "Update",
    title: "Add weekly summary export to driver report",
    detail:
      "Could we get a button to export the weekly hours summary as a PDF for payroll?",
    priority: "Medium",
    date: "2026-06-09",
    status: "In Progress",
  },
  {
    id: "r-1041",
    clientId: "c-001",
    company: "Northline Depot",
    type: "Support",
    title: "Driver can't log in on tablet",
    detail: "One of the night-shift drivers gets a blank screen on the depot tablet.",
    priority: "High",
    date: "2026-06-10",
    status: "New",
  },
  {
    id: "r-1039",
    clientId: "c-002",
    company: "Coastline Plumbing",
    type: "Update",
    title: "New job-type category for emergency callouts",
    detail: "Please add an 'Emergency callout' option to the booking form.",
    priority: "Low",
    date: "2026-06-07",
    status: "Completed",
  },
  {
    id: "r-1037",
    clientId: "c-003",
    company: "Meridian Logistics",
    type: "Support",
    title: "Dashboard totals look off for May",
    detail: "The monthly distance total seems higher than expected for May.",
    priority: "Medium",
    date: "2026-06-05",
    status: "In Progress",
  },
];
