import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function MedicinesPage() {
  const medicines = await prisma.medicine.findMany({
    where: {
      userId: "test-user-001",
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="container page">
      <div className="pageHeader">
        <h2 className="pageTitle">薬一覧</h2>
        <Link href="/medicines/new" className="primaryButton linkButton">
          + 薬を登録
        </Link>
      </div>

      <div className="cardGrid">
        {medicines.map((medicine) => (
          <article className="card" key={medicine.id}>
            <div className="cardRow">
              <h3>{medicine.name}</h3>
              <span className="badge">{medicine.timing}</span>
            </div>
            <p>用量: {medicine.dosage}</p>
            {medicine.note && <p>メモ: {medicine.note}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}