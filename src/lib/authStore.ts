import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from "crypto";
import { promises as fs } from "fs";
import path from "path";

export const SESSION_COOKIE = "rental_drive_session";

export type CustomerUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
};

type SessionRecord = {
  token: string;
  userId: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const usersFile = path.join(dataDir, "customers.json");
const sessionsFile = path.join(dataDir, "sessions.json");

async function ensureFile(filePath: string, fallback: unknown) {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(filePath);
  } catch {
    await fs.writeFile(filePath, JSON.stringify(fallback, null, 2), "utf8");
  }
}

async function readJsonFile<T>(filePath: string, fallback: T): Promise<T> {
  await ensureFile(filePath, fallback);
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as T;
}

async function writeJsonFile<T>(filePath: string, value: T) {
  await fs.mkdir(dataDir, { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(value, null, 2), "utf8");
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function hashPassword(password: string, salt = randomBytes(16).toString("hex")) {
  const hash = scryptSync(password, salt, 64).toString("hex");
  return { hash, salt };
}

function verifyPassword(password: string, salt: string, expectedHash: string) {
  const actualHash = scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHash, "hex");

  if (actualHash.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(actualHash, expected);
}

export function publicUser(user: CustomerUser) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    createdAt: user.createdAt,
  };
}

export async function createCustomer(input: {
  name: string;
  email: string;
  phone: string;
  password: string;
}) {
  const users = await readJsonFile<CustomerUser[]>(usersFile, []);
  const email = normalizeEmail(input.email);

  if (users.some((user) => user.email === email)) {
    throw new Error("An account with this email already exists.");
  }

  const password = input.password.trim();
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters.");
  }

  const { hash, salt } = hashPassword(password);
  const user: CustomerUser = {
    id: randomUUID(),
    name: input.name.trim(),
    email,
    phone: input.phone.trim(),
    passwordHash: hash,
    passwordSalt: salt,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await writeJsonFile(usersFile, users);
  return user;
}

export async function authenticateCustomer(emailInput: string, password: string) {
  const users = await readJsonFile<CustomerUser[]>(usersFile, []);
  const email = normalizeEmail(emailInput);
  const user = users.find((item) => item.email === email);

  if (!user || !verifyPassword(password, user.passwordSalt, user.passwordHash)) {
    return null;
  }

  return user;
}

export async function createSession(userId: string) {
  const sessions = await readJsonFile<SessionRecord[]>(sessionsFile, []);
  const token = randomBytes(32).toString("hex");
  sessions.push({ token, userId, createdAt: new Date().toISOString() });
  await writeJsonFile(sessionsFile, sessions);
  return token;
}

export async function deleteSession(token: string) {
  const sessions = await readJsonFile<SessionRecord[]>(sessionsFile, []);
  await writeJsonFile(
    sessionsFile,
    sessions.filter((session) => session.token !== token),
  );
}

export async function getCustomerBySession(token?: string) {
  if (!token) return null;

  const [users, sessions] = await Promise.all([
    readJsonFile<CustomerUser[]>(usersFile, []),
    readJsonFile<SessionRecord[]>(sessionsFile, []),
  ]);
  const session = sessions.find((item) => item.token === token);
  if (!session) return null;

  return users.find((user) => user.id === session.userId) || null;
}

export function sessionCookie(token: string) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}${secure}`;
}

export function expiredSessionCookie() {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
