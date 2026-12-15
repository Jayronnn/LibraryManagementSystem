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

export default function PrintInventoryReportPage() {
  return (
    <ReportDetailView
      title="Print · Inventory report"
      subtitle="Print preview · A4 landscape · 1 page"
      table={TABLE}
      mode="print"
      backHref="/reports/inventory"
      helperNote="Printable layout view for staff review and reporting records."
    />
  );
}
