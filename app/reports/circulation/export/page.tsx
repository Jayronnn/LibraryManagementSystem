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

export default function ExportCirculationReportPage() {
  return (
    <ReportDetailView
      title="Export · Circulation report"
      subtitle="Excel export prepared · circulation_report.xlsx"
      table={TABLE}
      mode="export"
      backHref="/reports/circulation"
      helperNote="Spreadsheet export view for distribution and archive."
    />
  );
}
