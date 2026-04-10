import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

export async function main() {
  const userRole = await prisma.role.upsert({
    where: { name: "USER" },
    create: { name: "USER" },
    update: {},
  });

  const adminRole = await prisma.role.upsert({
    where: { name: "ADMIN" },
    create: { name: "ADMIN" },
    update: {},
  });

  await prisma.user.createMany({
    data: [
      {
        email: "dairo@admin.com",
        roleId: adminRole.id,
      },
      {
        email: "dairo@user.com",
        roleId: userRole.id,
      },
    ],
  });
}

main();
