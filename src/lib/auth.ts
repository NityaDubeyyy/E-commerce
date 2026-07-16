// ─────────────────────────────────────────────────────────────────────────────
// RisePiks Auth Library
// Provides localStorage-based auth utilities (no external backend required).
// Replace hashPassword / verifyPassword and the storage calls with real API
// calls when a backend is ready.
// ─────────────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  dob?: string;
  gender?: string;
  createdAt: string;
  avatarUrl?: string;
}

interface StoredUser extends User {
  passwordHash: string;
}

const USERS_KEY = 'risepiks_users';
const SESSION_KEY = 'risepiks_session';

// ── Tiny deterministic hash (NOT for production – swap for bcrypt on a real server) ──
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return hash.toString(36);
}

function getUsers(): StoredUser[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// ── Public Auth API ────────────────────────────────────────────────────────────

export interface AuthResult {
  success: boolean;
  user?: User;
  error?: string;
}

export function registerUser(params: {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  dob?: string;
  gender?: string;
}): AuthResult {
  const users = getUsers();

  if (users.find((u) => u.email.toLowerCase() === params.email.toLowerCase())) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  const newUser: StoredUser = {
    id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
    email: params.email.toLowerCase().trim(),
    fullName: params.fullName.trim(),
    phone: params.phone,
    dob: params.dob,
    gender: params.gender,
    createdAt: new Date().toISOString(),
    passwordHash: simpleHash(params.password),
    avatarUrl: `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(params.fullName)}`,
  };

  saveUsers([...users, newUser]);

  const { passwordHash, ...user } = newUser;
  saveSession(user);
  return { success: true, user };
}

export function loginUser(params: { email: string; password: string }): AuthResult {
  const users = getUsers();
  const found = users.find(
    (u) => u.email.toLowerCase() === params.email.toLowerCase().trim()
  );

  if (!found) {
    return { success: false, error: 'No account found with this email address.' };
  }

  if (found.passwordHash !== simpleHash(params.password)) {
    return { success: false, error: 'Incorrect password. Please try again.' };
  }

  const { passwordHash, ...user } = found;
  saveSession(user);
  return { success: true, user };
}

export function logoutUser(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(SESSION_KEY);
}

export function getSession(): User | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function saveSession(user: User): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}
