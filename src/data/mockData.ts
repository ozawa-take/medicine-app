import { Appointment, Medicine } from "@/types";

export const mockMedicines: Medicine[] = [
  {
    id: "1",
    name: "血圧の薬",
    timing: "朝",
    dosage: "1錠",
    note: "朝食後に服用",
  },
  {
    id: "2",
    name: "胃薬",
    timing: "夜",
    dosage: "1包",
    note: "夕食後に服用",
  },
];

export const mockAppointments: Appointment[] = [
  {
    id: "1",
    hospitalName: "〇〇クリニック",
    department: "内科",
    appointmentDate: "2026-04-05 10:00",
    note: "保険証を持参",
  },
  {
    id: "2",
    hospitalName: "△△病院",
    department: "整形外科",
    appointmentDate: "2026-04-12 14:30",
    note: "レントゲン予定",
  },
];