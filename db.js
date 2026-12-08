const { MongoClient } = require('mongodb');
require('dotenv').config();

let client = null;
let database = null;

/**
 * Establishes and caches a singleton connection to MongoDB Atlas using the native driver.
 * @returns {Promise<import('mongodb').Db>} Connected MongoDB database instance.
 * @throws {Error} When MONGO_URI is missing or the connection fails.
 */
async function connectToDatabase() {
  if (database) {
    return database;
  }

  const uri = process.env.MONGO_URI;
  const dbName = process.env.DB_NAME || 'coursepaydb';

  if (!uri) {
    throw new Error('MONGO_URI environment variable is not defined.');
  }

  client = new MongoClient(uri);
  await client.connect();
  database = client.db(dbName);
  console.log(`Connected to MongoDB Atlas database: ${dbName}`);
  return database;
}

/**
 * Returns the active MongoDB database handle after initialization.
 * @returns {import('mongodb').Db} Active database instance.
 * @throws {Error} When called before connectToDatabase() resolves.
 */
function getDb() {
  if (!database) {
    throw new Error('Database has not been initialized. Call connectToDatabase() first.');
  }
  return database;
}

module.exports = {
  connectToDatabase,
  getDb
};
