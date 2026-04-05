import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { hospitalName, department, appointmentDate, note } = body;

    if (!hospitalName?.trim()) {
      return NextResponse.json(
        { message: "病院名を入力してください。" },
        { status: 400 }
      );
    }

    if (!appointmentDate) {
      return NextResponse.json(
        { message: "通院日時を入力してください。" },
        { status: 400 }
      );
    }

    const appointment = await prisma.appointment.create({
      data: {
        userId: "test-user-001",
        hospitalName,
        department: department?.trim() ? department : null,
        appointmentDate: new Date(appointmentDate),
        note: note?.trim() ? note : null,
      },
    });

    return NextResponse.json(
      {
        message: "通院予定を登録しました。",
        appointment,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("通院予定登録エラー:", error);

    return NextResponse.json(
      { message: "通院予定の登録に失敗しました。" },
      { status: 500 }
    );
  }
}