import MedicineForm from "@/components/medicines/MedicineForm";

export default function NewMedicinePage() {
  return (
    <main className="container page">
      <h2 className="pageTitle">薬登録</h2>
      <MedicineForm />
    </main>
  );
}