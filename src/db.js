const { MongoClient } = require("mongodb");

const databaseName = "studentDB";
const collectionName = "students";
const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";

async function connectToDatabase() {
  const client = new MongoClient(mongoUri);
  await client.connect();

  const database = client.db(databaseName);
  const collectionExists = await database
    .listCollections({ name: collectionName }, { nameOnly: true })
    .hasNext();

  if (!collectionExists) {
    await database.createCollection(collectionName);
  }

  return {
    client,
    students: database.collection(collectionName),
  };
}

module.exports = { connectToDatabase };
