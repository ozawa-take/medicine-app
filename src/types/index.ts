export type MedicineTiming = "朝" | "昼" | "夜" | "就寝前";

export type Medicine = {
  id: string;
  name: string;
  timing: MedicineTiming;
  dosage: string;
  note?: string;
};

export type Appointment = {
  id: string;
  hospitalName: string;
  department?: string;
  appointmentDate: string;
  note?: string;
};