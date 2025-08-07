const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.course.createMany({
    data: [
      {
        title: "Intro to Web Development",
        description: "Learn HTML, CSS, and JavaScript from scratch!",
        level: "beginner",
      },
      {
        title: "React Fundamentals",
        description: "Master React, JSX, and component-based architecture.",
        level: "intermediate",
      },
      {
        title: "Backend with Node.js",
        description: "Build scalable backend APIs using Express and Node.js.",
        level: "intermediate",
      },
      {
        title: "GraphQL API Design",
        description: "Design and implement modern APIs with GraphQL.",
        level: "advanced",
      },
      {
        title: "Database Essentials",
        description: "Understand relational databases and work with PostgreSQL.",
        level: "beginner",
      },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Multiple courses added!");
}

main()
  .then(() => prisma.$disconnect())
  .catch((err) => {
    console.error(err);
    prisma.$disconnect();
  });

