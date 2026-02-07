const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'users.json');

function ensureDataDir() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function readUsers() {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeUsers(users) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2), 'utf8');
}

function findByEmail(email) {
  const users = readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

function findById(id) {
  const users = readUsers();
  return users.find((u) => u.id === id);
}

function create(user) {
  const users = readUsers();
  if (findByEmail(user.email)) {
    return null;
  }
  const newUser = {
    id: crypto.randomUUID(),
    email: user.email.toLowerCase(),
    passwordHash: user.passwordHash,
    name: user.name || '',
    phone: user.phone || '',
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  writeUsers(users);
  return { id: newUser.id, email: newUser.email, name: newUser.name, phone: newUser.phone, createdAt: newUser.createdAt };
}

module.exports = {
  readUsers,
  findByEmail,
  findById,
  create,
};
