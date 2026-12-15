import { SettingsDetailView, type SettingsTableData } from "@/components/SettingsDetailView";

const TABLE: SettingsTableData = {
  headers: ["Staff member", "Role", "Access"],
  rows: [
    ["Library administrator", "Administrator", "All modules"],
    ["Library assistant", "Circulation staff", "Circulation and attendance"],
    ["Cataloging coordinator", "Cataloger", "Cataloging and acquisitions"],
  ],
};

export default function StaffAccountsAndRolesPage() {
  return (
    <SettingsDetailView
      title="Staff accounts and roles"
      table={TABLE}
    />
  );
}
