const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      {
        name: "Sindhu Student",
        email: "student@example.com",
        role: "student",
      },
      {
        name: "Sindhu Professor",
        email: "professor@example.com",
        role: "professor",
      },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Users added");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
  });

