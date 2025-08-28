const { MongoClient } = require('mongodb');

const MONGO_URI = "mongodb+srv://admin:admin123@cluster0.kmnhn8m.mongodb.net/?retryWrites=true&w=majority";

const client = new MongoClient(MONGO_URI, { tls: true });

async function run() {
  try {
    await client.connect();
    console.log("¡Conexión a MongoDB exitosa!");
  } catch (err) {
    console.error("Error conectando a MongoDB:", err);
  } finally {
    await client.close();
  }
}

run();