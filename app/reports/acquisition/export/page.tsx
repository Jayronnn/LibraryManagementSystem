import { ReportDetailView, type ReportTableData } from "@/components/ReportDetailView";

const TABLE: ReportTableData = {
  headers: ["Source", "Transactions", "Recorded cost"],
  rows: [
    ["Purchases", "24", "₱48,250.00"],
    ["Donations", "11", "₱0.00"],
    ["Total", "35", "₱48,250.00"],
  ],
};

export default function ExportAcquisitionReportPage() {
  return (
    <ReportDetailView
      title="Export · Acquisition report"
      subtitle="Excel export prepared · acquisition_report.xlsx"
      table={TABLE}
      mode="export"
      backHref="/reports/acquisition"
      helperNote="Spreadsheet export view for distribution and archive."
    />
  );
}
