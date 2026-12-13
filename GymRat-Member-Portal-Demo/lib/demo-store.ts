export type MembershipStatus = "ACTIVE" | "PENDING" | "SUSPENDED";
export type AttendanceAction = "IN" | "OUT";

export type WeightEntry = {
  id: string;
  weightKg: number;
  recordedAt: string;
};

export type DemoMember = {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  phone: string;
  age: number;
  password: string;
  qrToken: string;
  membershipStatus: MembershipStatus;
  membershipExpiresAt: string | null;
  createdAt: string;
  lastScannedAt: string | null;
  weights: WeightEntry[];
};

export type DemoAttendance = {
  id: string;
  memberId: string;
  action: AttendanceAction;
  scannedAt: string;
};

export type DemoStore = {
  members: DemoMember[];
  attendance: DemoAttendance[];
};

export type DemoSession = { role: "admin" } | { role: "member"; memberId: string };

const STORE_KEY = "gymrat-demo-store-v1";
const SESSION_KEY = "gymrat-demo-session-v1";
export const DEMO_ADMIN_USERNAME = "admin";
export const DEMO_ADMIN_PASSWORD = "GymratDemo2026!";
export const DEMO_MEMBER_PHONE = "09171234567";
export const DEMO_MEMBER_PASSWORD = "santos";

function addDays(date: Date, days: number) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function makeSeedStore(): DemoStore {
  const now = new Date();
  const expiry = addDays(now, 30).toISOString();
  const members: DemoMember[] = [
    {
      id: "demo-member-santos",
      firstName: "Maria",
      middleName: "Clara",
      lastName: "Santos",
      phone: DEMO_MEMBER_PHONE,
      age: 25,
      password: DEMO_MEMBER_PASSWORD,
      qrToken: "GYMRAT-DEMO-QR-SANTOS-09171234567",
      membershipStatus: "ACTIVE",
      membershipExpiresAt: expiry,
      createdAt: addDays(now, -95).toISOString(),
      lastScannedAt: null,
      weights: [
        { id: "w-s1", weightKg: 70.8, recordedAt: addDays(now, -28).toISOString() },
        { id: "w-s2", weightKg: 70.1, recordedAt: addDays(now, -21).toISOString() },
        { id: "w-s3", weightKg: 69.7, recordedAt: addDays(now, -14).toISOString() },
        { id: "w-s4", weightKg: 69.2, recordedAt: addDays(now, -7).toISOString() },
      ],
    },
    {
      id: "demo-member-reyes",
      firstName: "Joshua",
      middleName: "Dela Cruz",
      lastName: "Reyes",
      phone: "09981234567",
      age: 28,
      password: "reyes",
      qrToken: "GYMRAT-DEMO-QR-REYES-09981234567",
      membershipStatus: "ACTIVE",
      membershipExpiresAt: addDays(now, 14).toISOString(),
      createdAt: addDays(now, -60).toISOString(),
      lastScannedAt: null,
      weights: [
        { id: "w-r1", weightKg: 82.4, recordedAt: addDays(now, -20).toISOString() },
        { id: "w-r2", weightKg: 81.9, recordedAt: addDays(now, -10).toISOString() },
      ],
    },
    {
      id: "demo-member-cruz",
      firstName: "Angela",
      middleName: "",
      lastName: "Cruz",
      phone: "09201234567",
      age: 22,
      password: "cruz",
      qrToken: "GYMRAT-DEMO-QR-CRUZ-09201234567",
      membershipStatus: "PENDING",
      membershipExpiresAt: null,
      createdAt: addDays(now, -2).toISOString(),
      lastScannedAt: null,
      weights: [],
    },
  ];

  // Synthetic historical visits make the analytics screens useful during a proposal demo.
  const attendance: DemoAttendance[] = [];
  let counter = 1;
  for (let daysAgo = 1; daysAgo <= 24; daysAgo += 1) {
    const day = addDays(now, -daysAgo);
    const visitCount = 2 + (daysAgo % 3);
    for (let visit = 0; visit < visitCount; visit += 1) {
      const member = members[(daysAgo + visit) % 2];
      const hour = [6, 7, 8, 17, 18, 19, 20][(daysAgo * 2 + visit) % 7];
      const minute = (daysAgo * 7 + visit * 13) % 60;
      const checkIn = new Date(day);
      checkIn.setHours(hour, minute, 0, 0);
      const checkOut = new Date(checkIn.getTime() + (65 + visit * 15) * 60_000);
      attendance.push({ id: `seed-${counter++}`, memberId: member.id, action: "IN", scannedAt: checkIn.toISOString() });
      attendance.push({ id: `seed-${counter++}`, memberId: member.id, action: "OUT", scannedAt: checkOut.toISOString() });
    }
  }
  return { members, attendance };
}

export function getDemoStore(): DemoStore {
  if (typeof window === "undefined") return makeSeedStore();
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) {
      const initial = makeSeedStore();
      window.localStorage.setItem(STORE_KEY, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as DemoStore;
    if (!Array.isArray(parsed.members) || !Array.isArray(parsed.attendance)) throw new Error("Invalid demo data");
    return parsed;
  } catch {
    const initial = makeSeedStore();
    window.localStorage.setItem(STORE_KEY, JSON.stringify(initial));
    return initial;
  }
}

export function saveDemoStore(store: DemoStore) {
  if (typeof window !== "undefined") window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

export function resetDemoStore() {
  const fresh = makeSeedStore();
  saveDemoStore(fresh);
  return fresh;
}

export function getDemoSession(): DemoSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as DemoSession) : null;
  } catch {
    return null;
  }
}

export function saveDemoSession(session: DemoSession | null) {
  if (typeof window === "undefined") return;
  if (session) window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  else window.localStorage.removeItem(SESSION_KEY);
}

export function getManilaDateKey(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function registerDemoMember(input: {
  firstName: string;
  middleName: string;
  lastName: string;
  phone: string;
  age: number;
}): { ok: true; member: DemoMember } | { ok: false; error: string } {
  const store = getDemoStore();
  if (!/^09\d{9}$/.test(input.phone)) return { ok: false, error: "Enter an 11-digit Philippine mobile number beginning with 09." };
  if (store.members.some((member) => member.phone === input.phone)) return { ok: false, error: "This phone number is already registered." };
  const id = `member-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const member: DemoMember = {
    id,
    firstName: input.firstName.trim(),
    middleName: input.middleName.trim(),
    lastName: input.lastName.trim(),
    phone: input.phone,
    age: input.age,
    password: input.lastName.trim().toLowerCase(),
    qrToken: `GYMRAT-${id}-${Math.random().toString(36).slice(2, 10)}`,
    membershipStatus: "PENDING",
    membershipExpiresAt: null,
    createdAt: new Date().toISOString(),
    lastScannedAt: null,
    weights: [],
  };
  store.members.unshift(member);
  saveDemoStore(store);
  return { ok: true, member };
}

export function authenticateDemoMember(phone: string, password: string): DemoMember | null {
  const member = getDemoStore().members.find((item) => item.phone === phone.trim());
  if (!member || member.password.toLowerCase() !== password.trim().toLowerCase()) return null;
  return member;
}

export function recordDemoScan(token: string):
  | { ok: true; action: AttendanceAction; member: DemoMember; scannedAt: string }
  | { ok: false; reason: "unknown" | "inactive" | "duplicate"; retryAfterSeconds?: number; member?: DemoMember } {
  const store = getDemoStore();
  const member = store.members.find((item) => item.qrToken === token.trim());
  if (!member) return { ok: false, reason: "unknown" };
  if (member.membershipStatus !== "ACTIVE") return { ok: false, reason: "inactive", member };
  if (member.membershipExpiresAt && new Date(member.membershipExpiresAt).getTime() < Date.now()) {
    return { ok: false, reason: "inactive", member };
  }
  const now = new Date();
  if (member.lastScannedAt) {
    const elapsed = now.getTime() - new Date(member.lastScannedAt).getTime();
    if (elapsed < 30_000) return { ok: false, reason: "duplicate", retryAfterSeconds: Math.ceil((30_000 - elapsed) / 1000), member };
  }
  const today = getManilaDateKey(now);
  const latestToday = store.attendance
    .filter((entry) => entry.memberId === member.id && getManilaDateKey(new Date(entry.scannedAt)) === today)
    .sort((a, b) => b.scannedAt.localeCompare(a.scannedAt))[0];
  const action: AttendanceAction = latestToday?.action === "IN" ? "OUT" : "IN";
  const scannedAt = now.toISOString();
  member.lastScannedAt = scannedAt;
  store.attendance.unshift({ id: `scan-${Date.now()}`, memberId: member.id, action, scannedAt });
  saveDemoStore(store);
  return { ok: true, action, member, scannedAt };
}
