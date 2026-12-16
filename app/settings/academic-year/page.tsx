import { SettingsDetailView, type SettingsTableData } from "@/components/SettingsDetailView";

const TABLE: SettingsTableData = {
  headers: ["Year", "Term", "Status"],
  rows: [
    ["2025–2026", "Semester 1", "Active"],
    ["2025–2026", "Semester 2", "Upcoming"],
    ["2024–2025", "Semester 2", "Archived"],
  ],
};

export default function AcademicYearSettingsPage() {
  return (
    <SettingsDetailView
      title="Academic year"
      table={TABLE}
    />
  );
}
