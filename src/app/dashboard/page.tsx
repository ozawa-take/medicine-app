import { prisma } from "@/lib/prisma";

export default async function DashboardPage() {
  const todayMedicines = await prisma.medicine.findMany({
    where: {
      userId: "test-user-001",
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const nextAppointment = await prisma.appointment.findFirst({
    where: {
      userId: "test-user-001",
      appointmentDate: {
        gte: new Date(),
      },
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });

  return (
    <main className="container page">
      <h2 className="pageTitle">ダッシュボード</h2>

      <div className="dashboardGrid">
        <section className="card">
          <h3>今日の服用予定</h3>
          {todayMedicines.length > 0 ? (
            <ul className="simpleList">
              {todayMedicines.map((medicine) => (
                <li key={medicine.id}>
                  {medicine.timing} / {medicine.name} / {medicine.dosage}
                </li>
              ))}
            </ul>
          ) : (
            <p>薬はまだ登録されていません。</p>
          )}
        </section>

        <section className="card">
          <h3>次の通院予定</h3>
          {nextAppointment ? (
            <>
              <p>{nextAppointment.hospitalName}</p>
              <p>{nextAppointment.department ?? "未設定"}</p>
              <p>
                {new Date(nextAppointment.appointmentDate).toLocaleString("ja-JP")}
              </p>
              <p>{nextAppointment.note ?? "メモなし"}</p>
            </>
          ) : (
            <p>次の通院予定はありません。</p>
          )}
        </section>

        <section className="card">
          <h3>未服用件数</h3>
          <p className="bigNumber">2件</p>
        </section>

        <section className="card">
          <h3>登録中の薬</h3>
          <p className="bigNumber">{todayMedicines.length}件</p>
        </section>
      </div>
    </main>
  );
}