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

export default function InventoryReportPage() {
  return (
    <ReportDetailView
      title="Inventory report"
      subtitle="Operational summary · 13–17 October 2025"
      table={TABLE}
      mode="view"
      backHref="/reports"
      printHref="/reports/inventory/print"
      exportHref="/reports/inventory/export"
    />
  );
}
