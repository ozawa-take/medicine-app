"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type AppointmentFormData = {
  hospitalName: string;
  department: string;
  appointmentDate: string;
  note: string;
};

const initialFormData: AppointmentFormData = {
  hospitalName: "",
  department: "",
  appointmentDate: "",
  note: "",
};

export default function AppointmentForm() {
  const router = useRouter();
  const [formData, setFormData] = useState<AppointmentFormData>(initialFormData);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setMessage("");

    if (!formData.hospitalName.trim()) {
      setMessage("病院名を入力してください。");
      return;
    }

    if (!formData.appointmentDate) {
      setMessage("通院日時を入力してください。");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          hospitalName: formData.hospitalName,
          department: formData.department,
          appointmentDate: formData.appointmentDate,
          note: formData.note,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "登録に失敗しました。");
        return;
      }

      setMessage("通院予定を登録しました。");
      setFormData(initialFormData);
      router.refresh();
    } catch (error) {
      console.error("送信エラー:", error);
      setMessage("通信エラーが発生しました。");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="formCard" onSubmit={handleSubmit}>
      <div className="formGroup">
        <label htmlFor="hospitalName">病院名</label>
        <input
          id="hospitalName"
          name="hospitalName"
          type="text"
          placeholder="例: ○○クリニック"
          value={formData.hospitalName}
          onChange={handleChange}
        />
      </div>

      <div className="formGroup">
        <label htmlFor="department">診療科</label>
        <input
          id="department"
          name="department"
          type="text"
          placeholder="例: 内科"
          value={formData.department}
          onChange={handleChange}
        />
      </div>

      <div className="formGroup">
        <label htmlFor="appointmentDate">通院日時</label>
        <input
          id="appointmentDate"
          name="appointmentDate"
          type="datetime-local"
          value={formData.appointmentDate}
          onChange={handleChange}
        />
      </div>

      <div className="formGroup">
        <label htmlFor="note">メモ</label>
        <textarea
          id="note"
          name="note"
          rows={4}
          placeholder="例: 血液検査あり"
          value={formData.note}
          onChange={handleChange}
        />
      </div>

      <button className="primaryButton" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "登録中..." : "登録する"}
      </button>

      {message && <p style={{ marginTop: "12px" }}>{message}</p>}
    </form>
  );
}