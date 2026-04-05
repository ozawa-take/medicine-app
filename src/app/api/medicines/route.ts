import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, timing, dosage, note } = body;

    if (!name?.trim()) {
      return NextResponse.json(
        { message: "薬名を入力してください。" },
        { status: 400 }
      );
    }

    if (!dosage?.trim()) {
      return NextResponse.json(
        { message: "用量を入力してください。" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findFirst();

    if (!user) {
      return NextResponse.json(
        { message: "ユーザーが存在しません。先にユーザーを作成してください。" },
        { status: 400 }
      );
    }

    const medicine = await prisma.medicine.create({
      data: {
        userId: user.id,
        name,
        timing,
        dosage,
        note: note?.trim() ? note : null,
      },
    });

    return NextResponse.json(
      { message: "薬を登録しました。", medicine },
      { status: 201 }
    );
  } catch (error) {
    console.error("薬登録エラー:", error);

    return NextResponse.json(
      { message: "薬の登録に失敗しました。" },
      { status: 500 }
    );
  }
}