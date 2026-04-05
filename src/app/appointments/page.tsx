import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AppointmentsPage() {
  const appointments = await prisma.appointment.findMany({
    where: {
      userId: "test-user-001",
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });

  return (
    <main className="container page">
      <div className="pageHeader">
        <h2 className="pageTitle">通院予定一覧</h2>
        <Link href="/appointments/new" className="primaryButton linkButton">
          + 通院予定を登録
        </Link>
      </div>

      <div className="cardGrid">
        {appointments.map((appointment) => (
          <article className="card" key={appointment.id}>
            <div className="cardRow">
              <h3>{appointment.hospitalName}</h3>
              {appointment.department && (
                <span className="badge">{appointment.department}</span>
              )}
            </div>

            <p>
              日時:{" "}
              {new Date(appointment.appointmentDate).toLocaleString("ja-JP")}
            </p>

            {appointment.note && <p>メモ: {appointment.note}</p>}
          </article>
        ))}

        {appointments.length === 0 && (
          <p>通院予定はまだ登録されていません。</p>
        )}
      </div>
    </main>
  );
}