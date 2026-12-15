import { ReportDetailView, type ReportTableData } from "@/components/ReportDetailView";

const TABLE: ReportTableData = {
  headers: ["Source", "Transactions", "Recorded cost"],
  rows: [
    ["Purchases", "24", "₱48,250.00"],
    ["Donations", "11", "₱0.00"],
    ["Total", "35", "₱48,250.00"],
  ],
};

export default function PrintAcquisitionReportPage() {
  return (
    <ReportDetailView
      title="Print · Acquisition report"
      subtitle="Print preview · A4 landscape · 1 page"
      table={TABLE}
      mode="print"
      backHref="/reports/acquisition"
      helperNote="Printable layout view for staff review and reporting records."
    />
  );
}
