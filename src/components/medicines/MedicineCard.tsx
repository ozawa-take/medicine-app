import { Medicine } from "@/types";

type Props = {
  medicine: Medicine;
};

export default function MedicineCard({ medicine }: Props) {
  return (
    <article className="card">
      <div className="cardRow">
        <h3>{medicine.name}</h3>
        <span className="badge">{medicine.timing}</span>
      </div>
      <p>用量: {medicine.dosage}</p>
      {medicine.note && <p>メモ: {medicine.note}</p>}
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