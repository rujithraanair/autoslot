// Run: npx firebase emulators:exec --only firestore --project autoslot-test "node tests/blocked-dates.test.js"
import { initializeTestEnvironment, assertSucceeds, assertFails } from "@firebase/rules-unit-testing";
import { doc, setDoc, deleteDoc, serverTimestamp, Timestamp } from "firebase/firestore";
import fs from "fs";

const testEnv = await initializeTestEnvironment({
  projectId: "autoslot-test",
  firestore: { rules: fs.readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8080 }
});
await testEnv.clearFirestore();
await testEnv.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, "employees", "ab01"), { active: true });
  await setDoc(doc(db, "employees", "st01"), { active: true });
});

const as = (email) => testEnv.authenticatedContext(email, { email }).firestore();
const owner = as("ab01@staff.autoslot.app");
const staff = as("st01@staff.autoslot.app");
const impostor = as("ab01@example.com");
const customer = testEnv.unauthenticatedContext().firestore();

const key = "2030-01-15";
const block = (db) => setDoc(doc(db, "blockedDates", key), { dateKey: key, blockedAt: serverTimestamp() });
const book = () => setDoc(doc(customer, "bookings", `${key}_10-30`), {
  bookingRef: "#AS-4021", idempotencyKey: "uuid-1", status: "Booked", dateKey: key, slotId24: "10-30",
  time: "10:30 AM", end: "11:30 AM", slotTimestamp: Timestamp.fromDate(new Date("2030-01-15T10:30:00+08:00")),
  name: "Ali", phone: "0123456789", plate: "JQV 8899", model: "Myvi", service: "Inspection"
});

await assertFails(block(customer));
await assertFails(block(staff));
await assertFails(block(impostor));
console.log("PASS: Only the owner can block.");

await assertSucceeds(block(owner));
await assertFails(book());
console.log("PASS: Blocked date cannot be booked.");

await assertFails(deleteDoc(doc(staff, "blockedDates", key)));
await assertSucceeds(deleteDoc(doc(owner, "blockedDates", key)));
await assertSucceeds(book());
console.log("PASS: Owner can unblock, booking works again.");

await testEnv.cleanup();
