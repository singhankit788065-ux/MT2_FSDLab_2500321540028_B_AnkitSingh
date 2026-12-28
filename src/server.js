const express = require("express");
const { buildSchema } = require("graphql");
const { createHandler } = require("graphql-http/lib/use/express");
const { ObjectId } = require("mongodb");
const { connectToDatabase } = require("./db");

const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, age: Int!, course: String!): Student!
  }
`);

function formatStudent(student) {
  if (!student) {
    return null;
  }

  return {
    ...student,
    id: student._id.toHexString(),
  };
}

async function startServer() {
  const { client, students } = await connectToDatabase();
  const app = express();

  app.all(
    "/graphql",
    createHandler({
      schema,
      rootValue: {
        students: async () =>
          (await students.find().toArray()).map(formatStudent),
        student: async ({ id }) =>
          ObjectId.isValid(id)
            ? formatStudent(await students.findOne({ _id: new ObjectId(id) }))
            : null,
        addStudent: async ({ name, age, course }) => {
          if (age < 0) {
            throw new Error("Student age must be zero or greater.");
          }

          const student = { name, age, course };
          const result = await students.insertOne(student);
          return formatStudent({ ...student, _id: result.insertedId });
        },
      },
    }),
  );

  const server = app.listen(process.env.PORT || 4000, "127.0.0.1", () => {
    console.log("GraphQL API ready at http://localhost:4000/graphql");
  });

  process.on("SIGINT", async () => {
    server.close();
    await client.close();
  });
}

startServer().catch((error) => {
  console.error("Could not start the GraphQL API:", error.message);
  process.exitCode = 1;
});
