import { ReportDetailView, type ReportTableData } from "@/components/ReportDetailView";

const TABLE: ReportTableData = {
  headers: ["Source", "Transactions", "Recorded cost"],
  rows: [
    ["Purchases", "24", "₱48,250.00"],
    ["Donations", "11", "₱0.00"],
    ["Total", "35", "₱48,250.00"],
  ],
};

export default function AcquisitionReportPage() {
  return (
    <ReportDetailView
      title="Acquisition report"
      subtitle="Term summary · AY 2025–2026"
      table={TABLE}
      mode="view"
      backHref="/reports"
      printHref="/reports/acquisition/print"
      exportHref="/reports/acquisition/export"
    />
  );
}
