import { SettingsDetailView, type SettingsTableData } from "@/components/SettingsDetailView";

const TABLE: SettingsTableData = {
  headers: ["Collection", "Shelf", "Description"],
  rows: [
    ["General", "A-04", "Computer science and engineering"],
    ["General", "C-02", "Research and methodology"],
    ["Filipiniana", "F-02", "Philippine literature"],
    ["Reference", "R-01", "In-library use only"],
  ],
};

export default function CollectionsAndShelvesPage() {
  return (
    <SettingsDetailView
      title="Collections and shelves"
      table={TABLE}
    />
  );
}
