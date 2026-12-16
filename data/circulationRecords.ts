export type LoanStatus = "On loan" | "Due today" | "Overdue" | "Returned";

export interface CirculationLoan {
  id: string;
  borrowerName: string;
  borrowerId: string;
  title: string;
  barcode: string;
  dueDate: string;
  status: LoanStatus;
}

export const CIRCULATION_METRICS = [
  { id: "active-loans", label: "Active loans", value: "186" },
  { id: "due-today", label: "Due today", value: "24" },
  { id: "overdue", label: "Overdue", value: "12" },
];

export const INITIAL_CIRCULATION_LOANS: CirculationLoan[] = [
  {
    id: "ln-1",
    borrowerName: "Miguel Reyes",
    borrowerId: "2023-01482",
    title: "Introduction to Algorithms",
    barcode: "10001942",
    dueDate: "24 Oct 2025",
    status: "On loan",
  },
  {
    id: "ln-2",
    borrowerName: "Andrea Santos",
    borrowerId: "2022-00931",
    title: "Noli Me Tángere",
    barcode: "10000482",
    dueDate: "17 Oct 2025",
    status: "Due today",
  },
  {
    id: "ln-3",
    borrowerName: "Paolo Lim",
    borrowerId: "2021-01105",
    title: "Applied Statistics",
    barcode: "10002109",
    dueDate: "14 Oct 2025",
    status: "Overdue",
  },
  {
    id: "ln-4",
    borrowerName: "Kyla Mendoza",
    borrowerId: "2024-00418",
    title: "Research Design",
    barcode: "10002611",
    dueDate: "22 Oct 2025",
    status: "Returned",
  },
  {
    id: "ln-5",
    borrowerName: "Jasmine Cruz",
    borrowerId: "2022-01764",
    title: "Philippine History",
    barcode: "10000814",
    dueDate: "17 Oct 2025",
    status: "Returned",
  },
];
