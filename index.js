const express = require("express");
const { ApolloServer, gql } = require("apollo-server-express");
const { PrismaClient } = require("@prisma/client");
const cors = require("cors");

const prisma = new PrismaClient();
const app = express();
app.use(cors());

// GraphQL Schema
const typeDefs = gql`
  type User {
    id: Int!
    name: String!
    email: String!
    role: String!
  }

  type Course {
    id: Int!
    title: String!
    description: String!
    level: String!
  }

  type Enrollment {
    id: Int!
    userId: Int!
    courseId: Int!
    role: String!
  }

  type Query {
    allCourses: [Course!]!
    course(id: Int!): Course
  }

  type Mutation {
    enroll(userId: Int!, courseId: Int!, role: String!): Enrollment!
    updateCourse(id: Int!, title: String!, description: String!, level: String!): Course!
  }
`;

// Resolvers
const resolvers = {
  Query: {
    allCourses: () => prisma.course.findMany(),
    course: (_, args) => prisma.course.findUnique({ where: { id: args.id } }),
  },
  Mutation: {
    enroll: (_, args) =>
      prisma.enrollment.create({
        data: {
          userId: args.userId,
          courseId: args.courseId,
          role: args.role,
        },
      }),
    updateCourse: (_, args) =>
      prisma.course.update({
        where: { id: args.id },
        data: {
          title: args.title,
          description: args.description,
          level: args.level,
        },
      }),
  },
};

// Start Apollo Server
async function startServer() {
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app });

  const PORT = 4000;
  app.listen(PORT, () => {
    console.log(`🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`);
  });
}

startServer();
