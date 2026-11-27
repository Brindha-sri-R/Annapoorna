const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readCollection(name) {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, `${name}.json`);
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return [];
  }
}

function appendToCollection(name, record) {
  const items = readCollection(name);
  items.push(record);
  fs.writeFileSync(path.join(DATA_DIR, `${name}.json`), JSON.stringify(items, null, 2), 'utf8');
  return record;
}

module.exports = {
  readCollection,
  appendToCollection,
};
