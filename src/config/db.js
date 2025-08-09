const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGO_URI);

async function connection() {
  try {
    await client.connect();
    console.log("✅ MongoDB Connected");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err);
    process.exit(1);
  }
}

module.exports = { connection, client };
