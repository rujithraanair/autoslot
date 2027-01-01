import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, setDoc, Timestamp } from "firebase/firestore";
import fs from "fs";

const testEnv = await initializeTestEnvironment({
  projectId: "autoslot-test",
  firestore: {
    rules: fs.readFileSync("firestore.rules", "utf8"),
    host: "127.0.0.1",
    port: 8080
  }
});

const db = testEnv.unauthenticatedContext().firestore();
const ownerDb = testEnv.authenticatedContext("owner-auth", {
  email: "owner@staff.autoslot.app"
}).firestore();
const staffDb = testEnv.authenticatedContext("staff-auth", {
  email: "worker@staff.autoslot.app"
}).firestore();

const blockedDate = new Date();
blockedDate.setDate(blockedDate.getDate() + 2);
const blockedDateKey = [
  blockedDate.getFullYear(),
  String(blockedDate.getMonth() + 1).padStart(2, "0"),
  String(blockedDate.getDate()).padStart(2, "0")
].join("-");

await testEnv.withSecurityRulesDisabled(async (context) => {
  const adminDb = context.firestore();
  await setDoc(doc(adminDb, "employees", "owner"), { active: true, role: "owner" });
  await setDoc(doc(adminDb, "employees", "worker"), { active: true });
  await setDoc(doc(adminDb, "settings", "workshop"), { blockedDates: [blockedDateKey] });
});

const futureTime = Timestamp.fromDate(new Date(Date.now() + 24 * 60 * 60 * 1000));
const pastTime = Timestamp.fromDate(new Date(Date.now() - 60 * 60 * 1000));

const validPayload = {
  bookingRef: "#AS-4021",
  idempotencyKey: "uuid-1",
  status: "Booked",
  dateKey: "2026-11-20",
  slotId24: "10-30",
  time: "10:30 AM",
  end: "11:30 AM",
  slotTimestamp: futureTime,
  name: "Ali Bin Ahmad",
  phone: "012-3456789",
  plate: "JQV 8899",
  model: "Perodua Myvi",
  service: "Exhaust Repair",
  notes: ""
};

// Test 1: Valid future booking succeeds
await assertSucceeds(setDoc(doc(db, "bookings", "2026-11-20_10-30"), validPayload));
console.log("PASS: Valid booking saved.");

// Test 2: Simultaneous / out-of-date page trying to book the same slot fails
await assertFails(setDoc(doc(db, "bookings", "2026-11-20_10-30"), {
  ...validPayload,
  bookingRef: "#AS-9999",
  idempotencyKey: "uuid-2",
  name: "Second User"
}));
console.log("PASS: Duplicate / out-of-date slot request rejected.");

// Test 3: Slot in the past fails
await assertFails(setDoc(doc(db, "bookings", "2026-11-15_10-30"), {
  ...validPayload,
  dateKey: "2026-11-15",
  slotTimestamp: pastTime
}));
console.log("PASS: Past slot rejected.");


// Test 4: booking with a valid optional email succeeds
await assertSucceeds(setDoc(doc(db, "bookings", "2026-11-21_10-30"), {
  ...validPayload, dateKey: "2026-11-21", idempotencyKey: "uuid-3", bookingRef: "#AS-5001", email: "ali@example.com", lang: "en"
}));
console.log("PASS: Booking with valid email saved.");

// Test 5: malformed or oversized email is rejected
await assertFails(setDoc(doc(db, "bookings", "2026-11-22_10-30"), {
  ...validPayload, dateKey: "2026-11-22", idempotencyKey: "uuid-4", bookingRef: "#AS-5002", email: "not-an-email"
}));
await assertFails(setDoc(doc(db, "bookings", "2026-11-23_10-30"), {
  ...validPayload, dateKey: "2026-11-23", idempotencyKey: "uuid-5", bookingRef: "#AS-5003", email: "a@" + "b".repeat(260) + ".com"
}));
console.log("PASS: Invalid email rejected.");

// Test 6: New bookings cannot be created on an owner-blocked date
await assertFails(setDoc(doc(db, "bookings", `${blockedDateKey}_10-30`), {
  ...validPayload,
  dateKey: blockedDateKey,
  slotTimestamp: Timestamp.fromDate(new Date(Date.now() + 48 * 60 * 60 * 1000))
}));
console.log("PASS: Booking on a blocked date rejected.");

// Test 7: Only an owner can change blocked dates
await assertSucceeds(setDoc(doc(ownerDb, "settings", "workshop"), {
  blockedDates: [blockedDateKey, "2099-12-31"]
}, { merge: true }));
await assertFails(setDoc(doc(staffDb, "settings", "workshop"), {
  blockedDates: []
}, { merge: true }));
console.log("PASS: Owner-only blocked-date setting enforced.");

await testEnv.cleanup();