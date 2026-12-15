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

export default function CirculationReportPage() {
  return (
    <ReportDetailView
      title="Circulation report"
      subtitle="Operational summary · 13–17 October 2025"
      table={TABLE}
      mode="view"
      backHref="/reports"
      printHref="/reports/circulation/print"
      exportHref="/reports/circulation/export"
    />
  );
}
