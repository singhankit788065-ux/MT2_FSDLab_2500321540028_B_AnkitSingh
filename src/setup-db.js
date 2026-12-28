const { connectToDatabase } = require("./db");

async function setupDatabase() {
  const { client } = await connectToDatabase();

  try {
    console.log('Database "studentDB" and collection "students" are ready.');
  } finally {
    await client.close();
  }
}

setupDatabase().catch((error) => {
  console.error("Could not set up the student database:", error.message);
  process.exitCode = 1;
});
