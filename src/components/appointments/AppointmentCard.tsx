import { Appointment } from "@/types";

type Props = {
  appointment: Appointment;
};

export default function AppointmentCard({ appointment }: Props) {
  return (
    <article className="card">
      <div className="cardRow">
        <h3>{appointment.hospitalName}</h3>
        {appointment.department && (
          <span className="badge">{appointment.department}</span>
        )}
      </div>
      <p>日時: {appointment.appointmentDate}</p>
      {appointment.note && <p>メモ: {appointment.note}</p>}
      <div className="buttonRow">
        <button className="secondaryButton" type="button">
          編集
        </button>
        <button className="dangerButton" type="button">
          削除
        </button>
      </div>
    </article>
  );
}