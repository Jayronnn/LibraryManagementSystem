import { ReportDetailView, type ReportTableData } from "@/components/ReportDetailView";

const TABLE: ReportTableData = {
  headers: ["Copy condition", "Count", "As of"],
  rows: [
    ["Available", "3,612", "17 Oct 2025"],
    ["On loan", "186", "17 Oct 2025"],
    ["Missing", "18", "17 Oct 2025"],
    ["Damaged", "26", "17 Oct 2025"],
  ],
};

export default function ExportInventoryReportPage() {
  return (
    <ReportDetailView
      title="Export · Inventory report"
      subtitle="Excel export prepared · inventory_report.xlsx"
      table={TABLE}
      mode="export"
      backHref="/reports/inventory"
      helperNote="Spreadsheet export view for distribution and archive."
    />
  );
}
