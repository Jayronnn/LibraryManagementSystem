export type CheckInMethod = "RFID" | "Student ID";
export type VisitStatus = "Checked in" | "Checked out";

export interface AttendanceVisit {
  id: string;
  studentName: string;
  studentId: string;
  program: string;
  checkInTime: string;
  method: CheckInMethod;
  status: VisitStatus;
}

export const ATTENDANCE_METRICS = [
  { id: "visits-today", label: "Visits today", value: "94" },
  { id: "unique-students", label: "Unique students", value: "78" },
  { id: "repeat-visits", label: "Repeat visits", value: "16" },
];

export const INITIAL_ATTENDANCE_VISITS: AttendanceVisit[] = [
  {
    id: "att-1",
    studentName: "Andrea Santos",
    studentId: "2023-0281",
    program: "BS Information Technology",
    checkInTime: "10:42 AM",
    method: "RFID",
    status: "Checked in",
  },
  {
    id: "att-2",
    studentName: "Miguel Reyes",
    studentId: "2023-0184",
    program: "BS Business Administration",
    checkInTime: "10:36 AM",
    method: "Student ID",
    status: "Checked in",
  },
  {
    id: "att-3",
    studentName: "Kyla Mendoza",
    studentId: "2022-0417",
    program: "BS Education",
    checkInTime: "10:25 AM",
    method: "RFID",
    status: "Checked in",
  },
  {
    id: "att-4",
    studentName: "Paolo Lim",
    studentId: "2024-0346",
    program: "BS Information Technology",
    checkInTime: "10:18 AM",
    method: "RFID",
    status: "Checked in",
  },
  {
    id: "att-5",
    studentName: "Jasmine Cruz",
    studentId: "2024-0206",
    program: "BS Education",
    checkInTime: "10:10 AM",
    method: "Student ID",
    status: "Checked in",
  },
];
