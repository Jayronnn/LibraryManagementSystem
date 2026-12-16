import { SettingsDetailView, type SettingsTableData } from "@/components/SettingsDetailView";

const TABLE: SettingsTableData = {
  headers: ["Date / Time", "Event", "Actor"],
  rows: [
    ["17 Oct · 10:42 AM", "Loan recorded", "Library assistant"],
    ["17 Oct · 10:24 AM", "Acquisition received", "Cataloging coordinator"],
    ["17 Oct · 10:12 AM", "Clearance approved", "Library administrator"],
  ],
};

export default function AuditLogsPage() {
  return (
    <SettingsDetailView
      title="Audit logs"
      table={TABLE}
    />
  );
}
