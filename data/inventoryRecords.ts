export type CopyCondition = "On loan" | "Available" | "Missing" | "Damaged";

export interface InventoryCopy {
  id: string;
  title: string;
  accessionBarcode: string;
  location: string;
  lastVerified: string;
  condition: CopyCondition;
}

export const INVENTORY_METRICS = [
  { id: "available-copies", label: "Available copies", value: "3,612" },
  { id: "missing-copies", label: "Missing copies", value: "18" },
  { id: "damaged-copies", label: "Damaged copies", value: "26" },
];

export const INITIAL_INVENTORY_COPIES: InventoryCopy[] = [
  {
    id: "inv-1",
    title: "Introduction to Algorithms",
    accessionBarcode: "LOC-01942 · 10001942",
    location: "General · A-04",
    lastVerified: "17 Oct 2025",
    condition: "On loan",
  },
  {
    id: "inv-2",
    title: "Noli Me Tángere",
    accessionBarcode: "LOC-00482 · 10000482",
    location: "Filipiniana · F-02",
    lastVerified: "16 Oct 2025",
    condition: "Available",
  },
  {
    id: "inv-3",
    title: "Business Statistics",
    accessionBarcode: "LOC-02701 · 10002701",
    location: "General · C-04",
    lastVerified: "13 Oct 2025",
    condition: "Missing",
  },
  {
    id: "inv-4",
    title: "Understanding the Self",
    accessionBarcode: "LOC-02471 · 10002471",
    location: "General · B-01",
    lastVerified: "15 Oct 2025",
    condition: "Damaged",
  },
  {
    id: "inv-5",
    title: "Research Design",
    accessionBarcode: "LOC-02611 · 10002611",
    location: "General · C-02",
    lastVerified: "14 Oct 2025",
    condition: "Available",
  },
];
