import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const demoUser = await prisma.user.upsert({
    where: {
      email: "demo@example.com",
    },
    update: {},
    create: {
      id: "demo-user-id",
      name: "デモユーザー",
      email: "demo@example.com",
      password: "dummy-password",
    },
  });

  await prisma.medicine.createMany({
    data: [
      {
        userId: demoUser.id,
        name: "血圧の薬",
        timing: "朝",
        dosage: "1錠",
        note: "朝食後に服用",
      },
      {
        userId: demoUser.id,
        name: "胃薬",
        timing: "夜",
        dosage: "1包",
        note: "夕食後に服用",
      },
    ],
    skipDuplicates: true,
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });