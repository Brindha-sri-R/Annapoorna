const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
let mongoClient = null;
let mongoDb = null;

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readLocalCollection(name) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, `${name}.json`);
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return [];
  }
}

function appendLocalCollection(name, record) {
  const items = readLocalCollection(name);
  items.push(record);
  fs.writeFileSync(path.join(DATA_DIR, `${name}.json`), JSON.stringify(items, null, 2), 'utf8');
  return record;
}

async function connectDb() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!uri || uri.includes('<username>')) {
    console.log('Database: using local JSON store (no MONGODB_URI configured).');
    return false;
  }

  try {
    const { MongoClient } = require('mongodb');
    mongoClient = new MongoClient(uri, { serverSelectionTimeoutMS: 6000 });
    await mongoClient.connect();
    mongoDb = mongoClient.db();
    await mongoDb.command({ ping: 1 });
    console.log(`Database: connected to MongoDB Atlas (${mongoDb.databaseName})`);
    return true;
  } catch (err) {
    console.warn(`Database: MongoDB connection failed (${err.message}). Falling back to local JSON store.`);
    mongoDb = null;
    if (mongoClient) {
      try { await mongoClient.close(); } catch {}
      mongoClient = null;
    }
    return false;
  }
}

function isMongoConnected() {
  return Boolean(mongoDb);
}

async function findOne(name, filter) {
  if (mongoDb) {
    return mongoDb.collection(name).findOne(filter);
  }
  const items = readLocalCollection(name);
  return items.find(item =>
    Object.entries(filter).every(([k, v]) => item[k] === v)
  ) || null;
}

async function insertOne(name, record) {
  if (mongoDb) {
    const copy = { ...record };
    await mongoDb.collection(name).insertOne(copy);
    return record;
  }
  return appendLocalCollection(name, record);
}

module.exports = {
  connectDb,
  isMongoConnected,
  findOne,
  insertOne,
};
