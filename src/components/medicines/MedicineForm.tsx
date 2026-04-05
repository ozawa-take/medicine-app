"use client";

import { useState } from "react";

type MedicineFormData = {
  name: string;
  timing: "朝" | "昼" | "夜" | "就寝前";
  dosage: string;
  note: string;
};

const initialFormData: MedicineFormData = {
  name: "",
  timing: "朝",
  dosage: "",
  note: "",
};

export default function MedicineForm() {
  const [formData, setFormData] = useState<MedicineFormData>(initialFormData);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  if (!formData.name.trim()) {
    setMessage("薬名を入力してください。");
    return;
  }

  if (!formData.dosage.trim()) {
    setMessage("用量を入力してください。");
    return;
  }

  try {
    const response = await fetch("/api/medicines", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (!response.ok) {
      setMessage(result.message || "登録に失敗しました。");
      return;
    }

    setMessage("送信しました（DB保存OK）");
    setFormData(initialFormData);
  } catch (error) {
    console.error(error);
    setMessage("通信エラーが発生しました。");
  }
};

  return (
    <form className="formCard" onSubmit={handleSubmit}>
      <div className="formGroup">
        <label htmlFor="name">薬名</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="例: 血圧の薬"
          value={formData.name}
          onChange={handleChange}
        />
      </div>

      <div className="formGroup">
        <label htmlFor="timing">服用タイミング</label>
        <select
          id="timing"
          name="timing"
          value={formData.timing}
          onChange={handleChange}
        >
          <option value="朝">朝</option>
          <option value="昼">昼</option>
          <option value="夜">夜</option>
          <option value="就寝前">就寝前</option>
        </select>
      </div>

      <div className="formGroup">
        <label htmlFor="dosage">用量</label>
        <input
          id="dosage"
          name="dosage"
          type="text"
          placeholder="例: 1錠"
          value={formData.dosage}
          onChange={handleChange}
        />
      </div>

      <div className="formGroup">
        <label htmlFor="note">メモ</label>
        <textarea
          id="note"
          name="note"
          rows={4}
          placeholder="例: 朝食後に服用"
          value={formData.note}
          onChange={handleChange}
        />
      </div>

      <button className="primaryButton" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "登録中..." : "登録する"}
      </button>

      {message && (
        <p style={{ marginTop: "12px" }}>{message}</p>
      )}
    </form>
  );
}