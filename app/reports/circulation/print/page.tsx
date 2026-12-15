import { ReportDetailView, type ReportTableData } from "@/components/ReportDetailView";

const TABLE: ReportTableData = {
  headers: ["Activity", "Count", "Period"],
  rows: [
    ["Checkouts", "119", "13–17 Oct 2025"],
    ["Returns", "93", "13–17 Oct 2025"],
    ["Active loans", "186", "As of 17 Oct 2025"],
    ["Overdue items", "12", "As of 17 Oct 2025"],
  ],
};

export default function PrintCirculationReportPage() {
  return (
    <ReportDetailView
      title="Print · Circulation report"
      subtitle="Print preview · A4 landscape · 1 page"
      table={TABLE}
      mode="print"
      backHref="/reports/circulation"
      helperNote="Printable layout view for staff review and reporting records."
    />
  );
}
