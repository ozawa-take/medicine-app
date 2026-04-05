import AppointmentForm from "@/components/appointments/AppointmentForm";
import Link from "next/link";

export default function NewAppointmentPage() {
  return (
    <main className="container page">
      <div className="pageHeader">
        <h2 className="pageTitle">通院予定登録</h2>
        <Link href="/appointments" className="secondaryButton linkButton">
          一覧へ戻る
        </Link>
      </div>

      <AppointmentForm />
    </main>
  );
}