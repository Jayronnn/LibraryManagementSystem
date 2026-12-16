export type AcquisitionSource = "Purchase" | "Donation";
export type AcquisitionStatus = "Received" | "Ordered" | "For cataloging";

export interface AcquisitionRecord {
  id: string;
  title: string;
  reference: string;
  source: AcquisitionSource;
  supplierOrDonor: string;
  copies: number;
  totalCost: number;
  status: AcquisitionStatus;
}

export const ACQUISITION_METRICS = [
  { id: "purchases", label: "Purchases this term", value: "24" },
  { id: "donations", label: "Donations this term", value: "11" },
  { id: "spend", label: "Recorded spend", value: "₱48,250" },
];

export const INITIAL_ACQUISITIONS: AcquisitionRecord[] = [
  {
    id: "acq-1",
    title: "Research Design",
    reference: "ACQ-0062",
    source: "Purchase",
    supplierOrDonor: "Academic Books PH",
    copies: 6,
    totalCost: 12600,
    status: "Received",
  },
  {
    id: "acq-2",
    title: "Philippine History Reader",
    reference: "ACQ-0061",
    source: "Donation",
    supplierOrDonor: "Capas Alumni Association",
    copies: 12,
    totalCost: 0,
    status: "Received",
  },
  {
    id: "acq-3",
    title: "Organic Chemistry",
    reference: "ACQ-0060",
    source: "Purchase",
    supplierOrDonor: "Central Books",
    copies: 4,
    totalCost: 9200,
    status: "Ordered",
  },
  {
    id: "acq-4",
    title: "Understanding the Self",
    reference: "ACQ-0059",
    source: "Purchase",
    supplierOrDonor: "Rex Education",
    copies: 10,
    totalCost: 6500,
    status: "Received",
  },
  {
    id: "acq-5",
    title: "Contemporary Literature",
    reference: "ACQ-0058",
    source: "Donation",
    supplierOrDonor: "Faculty Library Drive",
    copies: 8,
    totalCost: 0,
    status: "For cataloging",
  },
];
