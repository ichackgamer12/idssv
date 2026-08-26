const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'tickets.json');

function ensureFile() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({}, null, 2));
  }
}

function readDB() {
  ensureFile();
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  try {
    return JSON.parse(raw || '{}');
  } catch {
    return {};
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

/**
 * Devuelve el ID del canal de ticket abierto de un usuario para una categoria, o null si no tiene.
 */
function getOpenTicket(userId, categoryKey) {
  const db = readDB();
  return db[userId]?.[categoryKey] || null;
}

/**
 * Guarda un ticket como abierto.
 */
function setOpenTicket(userId, categoryKey, channelId) {
  const db = readDB();
  if (!db[userId]) db[userId] = {};
  db[userId][categoryKey] = channelId;
  writeDB(db);
}

/**
 * Elimina el registro de un ticket (al cerrarse).
 */
function removeOpenTicket(userId, categoryKey) {
  const db = readDB();
  if (db[userId]) {
    delete db[userId][categoryKey];
    if (Object.keys(db[userId]).length === 0) delete db[userId];
  }
  writeDB(db);
}

/**
 * Busca a que usuario/categoria pertenece un canal (util al cerrar el ticket desde el propio canal).
 */
function findTicketByChannel(channelId) {
  const db = readDB();
  for (const userId of Object.keys(db)) {
    for (const categoryKey of Object.keys(db[userId])) {
      if (db[userId][categoryKey] === channelId) {
        return { userId, categoryKey };
      }
    }
  }
  return null;
}

module.exports = {
  getOpenTicket,
  setOpenTicket,
  removeOpenTicket,
  findTicketByChannel,
};
