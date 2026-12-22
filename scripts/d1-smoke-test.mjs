import assert from "node:assert/strict";
import { businessDate, shiftBusinessDate } from "../worker/management-data.js";
import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import worker from "../dist/server/index.js";

class D1Statement {
  constructor(database, sql) { this.database = database; this.sql = sql; this.values = []; }
  bind(...values) { this.values = values; return this; }
  run() { const result = this.database.prepare(this.sql).run(...this.values); return Promise.resolve({ success: true, meta: { changes: result.changes } }); }
  first() { return Promise.resolve(this.database.prepare(this.sql).get(...this.values) || null); }
  all() { return Promise.resolve({ success: true, results: this.database.prepare(this.sql).all(...this.values) }); }
}

class TestD1 {
  constructor(database) { this.database = database; }
  prepare(sql) { return new D1Statement(this.database, sql); }
  async batch(statements) {
    this.database.exec("BEGIN");
    try {
      const results = [];
      for (const statement of statements) results.push(await statement.run());
      this.database.exec("COMMIT");
      return results;
    } catch (error) {
      this.database.exec("ROLLBACK");
      throw error;
    }
  }
}

class TestBucket {
  constructor() { this.objects = new Map(); }
  async put(key, value) { this.objects.set(key, value instanceof ArrayBuffer ? new Uint8Array(value) : value); }
  async get(key) { const value = this.objects.get(key); return value ? { body: value } : null; }
}

const database = new DatabaseSync(":memory:");
database.exec(await readFile(new URL("../drizzle/0000_hotelx_core.sql", import.meta.url), "utf8"));
database.exec(await readFile(new URL("../drizzle/0001_nightly_room_inventory.sql", import.meta.url), "utf8"));
database.exec(await readFile(new URL("../drizzle/0002_management.sql", import.meta.url), "utf8"));
const env = { HOTELX_LOCAL_PREVIEW: "1", DB: new TestD1(database), BUCKET: new TestBucket(), HOTELX_PLATFORM_OWNER_EMAIL: "owner@hotelx.demo" };

async function call(path, { method = "GET", context = "personal", body, userId = "owner-user", email = "owner@hotelx.demo", contentType } = {}) {
  const headers = new Headers({ "x-hotelx-preview-user": userId, "oai-authenticated-user-email": email, "x-hotelx-context": context });
  if (body) headers.set("content-type", contentType || "application/json");
  const response = await worker.fetch(new Request(`http://localhost${path}`, { method, headers, body }), env);
  const responseType = response.headers.get("content-type") || "";
  return { status: response.status, payload: responseType.includes("application/json") ? await response.json() : await response.arrayBuffer() };
}

const owner = await call("/api/me");
if (owner.status !== 200 || owner.payload.contexts.length !== 3) throw new Error("Owner contexts were not provisioned");

const ordinaryOptions = { userId: "guest-user", email: "guest@example.com" };
const ordinary = await call("/api/me", ordinaryOptions);
if (ordinary.status !== 200 || ordinary.payload.contexts.length !== 1) throw new Error("Ordinary user received privileged context");

const application = await call("/api/applications", { ...ordinaryOptions, method: "POST", body: JSON.stringify({ hotelName: "Demo River Hotel", phone: "+7 700 111 22 33", rooms: 24 }) });
if (application.status !== 201) throw new Error("Application was not persisted");

const documentUpload = await call(`/api/verifications/${application.payload.application.id}/documents/identity`, { ...ordinaryOptions, method: "POST", body: new TextEncoder().encode("demo-pdf"), contentType: "application/pdf" });
if (documentUpload.status !== 201) throw new Error("Protected document upload failed");
for (const kind of ["business", "ownership"]) {
  const upload = await call(`/api/verifications/${application.payload.application.id}/documents/${kind}`, { ...ordinaryOptions, method: "POST", body: new TextEncoder().encode("demo-pdf"), contentType: "application/pdf" });
  if (upload.status !== 201) throw new Error(`Protected ${kind} document upload failed`);
}

const queue = await call("/api/admin/verifications", { context: "platform" });
if (!queue.payload.verifications.some((item) => item.id === application.payload.application.id)) throw new Error("Persisted application is missing from admin queue");
const protectedDownload = await call(`/api/admin/verifications/${application.payload.application.id}/documents/identity`, { context: "platform" });
if (protectedDownload.status !== 200 || protectedDownload.payload.byteLength === 0) throw new Error("Admin document download failed");

const approval = await call(`/api/admin/verifications/${application.payload.application.id}/approve`, { context: "platform", method: "POST", body: "{}" });
if (approval.status !== 200 || approval.payload.status !== "APPROVED") throw new Error("Approval transaction failed");
const terminalReject = await call(`/api/admin/verifications/${application.payload.application.id}/reject`, { context: "platform", method: "POST", body: JSON.stringify({ reviewNote: "Поздний отказ" }) });
if (terminalReject.status !== 409) throw new Error("Approved verification was not treated as terminal");
const terminalResubmit = await call("/api/verifications/me/resubmit", { ...ordinaryOptions, method: "POST", body: "{}" });
if (terminalResubmit.status !== 409) throw new Error("Approved applicant could resubmit a terminal request");

const promoted = await call("/api/me", ordinaryOptions);
if (!promoted.payload.contexts.some((context) => context.role === "HOTEL_OWNER")) throw new Error("Approved applicant did not receive hotel membership");

const booking = await call("/api/bookings", { ...ordinaryOptions, method: "POST", body: JSON.stringify({ hotelId: "aspan-city", roomId: "aspan-standard", guests: 2, nights: 3 }) });
if (booking.status !== 201 || booking.payload.booking.nights !== 3) throw new Error("Booking persistence or server-side date calculation failed");
const trips = await call("/api/trips", ordinaryOptions);
if (!trips.payload.trips.some((trip) => trip.id === booking.payload.booking.id)) throw new Error("Persisted booking is missing from trips");
for (let index = 0; index < 4; index += 1) {
  const extraBooking = await call("/api/bookings", { ...ordinaryOptions, method: "POST", body: JSON.stringify({ hotelId: "aspan-city", roomId: "aspan-standard", guests: 2, checkIn: "2026-11-07", checkOut: "2026-11-10" }) });
  if (extraBooking.status !== 201) throw new Error("Inventory rejected an available room");
}
const soldOut = await call("/api/bookings", { ...ordinaryOptions, method: "POST", body: JSON.stringify({ hotelId: "aspan-city", roomId: "aspan-standard", guests: 2, checkIn: "2026-11-07", checkOut: "2026-11-10" }) });
if (soldOut.status !== 409) throw new Error("Overbooking protection did not reject the sixth booking");
const overlappingSoldOut = await call("/api/bookings", { ...ordinaryOptions, method: "POST", body: JSON.stringify({ hotelId: "aspan-city", roomId: "aspan-standard", guests: 2, checkIn: "2026-11-08", checkOut: "2026-11-09" }) });
if (overlappingSoldOut.status !== 409) throw new Error("Overlapping-date overbooking was not rejected");
const invalidDate = await call("/api/bookings", { ...ordinaryOptions, method: "POST", body: JSON.stringify({ hotelId: "aspan-city", roomId: "aspan-deluxe", guests: 2, checkIn: "2026-02-30", checkOut: "2026-03-02" }) });
if (invalidDate.status !== 400) throw new Error("Invalid calendar date was normalized instead of rejected");

const price = await call("/api/hotels/aspan-city/recommendations/price-weekend/apply", { context: "business", method: "POST", body: "{}" });
if (price.status !== 200) throw new Error("Price override failed");
const dashboard = await call("/api/hotels/aspan-city/dashboard", { context: "business" });
if (!dashboard.payload.dashboard.recommendation.applied) throw new Error("Applied price was not persisted");

const assistantPrice = await call("/api/hotels/aspan-city/assistant", { context: "business", method: "POST", body: JSON.stringify({ prompt: "Повысить Standard на 10%" }) });
if (assistantPrice.status !== 200 || !assistantPrice.payload.reply.includes("48 400")) throw new Error("Demo assistant ignored the persisted 44,000 price override");
database.prepare("INSERT INTO users (id, email, name) VALUES ('limited-user', 'limited@example.com', 'Limited')").run();
database.prepare("INSERT INTO hotel_memberships (user_id, hotel_id, role, status) VALUES ('limited-user', 'aspan-city', 'HOTEL_STAFF', 'ACTIVE')").run();
database.prepare("INSERT INTO membership_permissions (user_id, hotel_id, permission, allowed) VALUES ('limited-user', 'aspan-city', 'VIEW_DASHBOARD', 1)").run();
const limited = { context: "business", method: "POST", userId: "limited-user", email: "limited@example.com" };
for (const prompt of ["Нужно ли поднять цены?", "Прогноз загрузки на 30 дней"]) {
  const response = await call("/api/hotels/aspan-city/assistant", { ...limited, body: JSON.stringify({ prompt }) });
  if (response.status !== 403) throw new Error("Assistant bypassed topic permissions for " + prompt);
}
const help = await call("/api/hotels/aspan-city/assistant", { ...limited, body: JSON.stringify({ prompt: "Что ты умеешь?" }) });
if (help.status !== 200) throw new Error("Dashboard-permitted staff could not access assistant help");

const auditCount = database.prepare("SELECT count(*) AS count FROM audit_events").get().count;
if (auditCount < 4) throw new Error("Audit trail is incomplete");

console.log("PASS D1 persistence, RBAC, approval transaction, booking, pricing and audit");
const today = businessDate();
const previous = shiftBusinessDate(today, -1);
const twoDaysAgo = shiftBusinessDate(today, -2);
const managementBase = "/api/v1/hotels/aspan-city/";
const manager = { userId: "management-manager", email: "new-manager@example.test", context: "business" };
const ownerManagement = { context: "business" };
const manage = (path, method = "GET", payload, user = ownerManagement) => call(managementBase + path, {
  ...user, method, body: payload === undefined ? undefined : JSON.stringify(payload)
});
const invitation = await manage("members/invitations", "POST", { email: manager.email, role: "GENERAL_MANAGER" });
assert.equal(invitation.status, 201);
const managerContext = (await call("/api/me", manager)).payload.hotels[0];
assert.equal(managerContext.role, "GENERAL_MANAGER");
assert.equal(managerContext.hotelId, "aspan-city");
assert.equal((await manage("members/" + manager.userId, "PATCH", { role: "OWNER" })).status, 400);
assert.equal((await manage("members/owner-user", "PATCH", { status: "REVOKED" })).status, 400);
assert.equal((await manage("settings", "GET", undefined, manager)).status, 403);
assert.equal((await call("/api/v1/hotels/foreign-hotel/dashboard/summary", manager)).status, 404);
assert.equal((await manage("dashboard/summary", "GET", undefined, ordinaryOptions)).status, 403);

const emptySummary = (await manage("dashboard/summary")).payload;
assert.equal(emptySummary.demo, false);
assert.equal(emptySummary.current.roomRevenue, null);
assert.equal(emptySummary.current.occupancy, null);
const initialAlert = await manage("alerts/evaluate", "POST", {});
assert.equal(initialAlert.payload.created, 1);
assert.equal((await manage("alerts/evaluate", "POST", {})).payload.created, 0);
const alerts = (await manage("alerts")).payload.alerts;
assert.equal(alerts[0].type, "DATA_STALE");
assert.equal((await manage("alerts/" + alerts[0].id, "PATCH", { status: "READ" })).status, 200);
assert.equal((await manage("alerts/unread-count")).payload.unread, 0);

const stock = await manage("settings/inventory", "POST", {
  room: "standard", name: "Standard King", effectiveDate: twoDaysAgo, capacity: 5, unavailable: 1, base: 42000, minimum: 28000, maximum: 60000
});
assert.equal(stock.status, 200);
const csv = [
  "ref,room_type,guest_name,check_in,check_out,status,source,amount,tax,refund,payment_status,created_at",
  ["HX-DATA-01", "standard", '"Guest, Test"', twoDaysAgo, today, "CHECKED_OUT", "Direct", 102003, 10000, 2000, "PAID", twoDaysAgo].join(","),
  ["HX-DATA-02", "standard", "", twoDaysAgo, today, "CANCELED", "Booking.com", 50000, 0, 0, "REFUNDED", twoDaysAgo].join(",")
].join("\n");
const mapping = await manage("imports/reservations", "POST", { csv });
assert.deepEqual(mapping.payload.missing, ["id"]);
const preview = await manage("imports/reservations", "POST", { csv, mapping: { id: "ref" } });
assert.equal(preview.status, 201);
assert.equal(preview.payload.count, 2);
const confirmation = { confirm: true, id: preview.payload.id, coverage: { from: twoDaysAgo, to: previous } };
assert.equal((await manage("imports/reservations", "POST", confirmation)).payload.imported, 2);
assert.equal((await manage("imports/reservations", "POST", confirmation)).payload.imported, 2);
assert.equal((await manage("imports/reservations", "POST", { csv, mapping: { id: "ref" } })).payload.duplicates.length, 2);
const reporting = "?from=" + twoDaysAgo + "&to=" + previous;
assert.equal((await manage("settings/revenue", "POST", { date: twoDaysAgo, amount: 65000 })).status, 200);
assert.equal((await manage("settings/revenue", "POST", { date: previous, amount: 66000 })).status, 200);
const accurate = (await manage("dashboard/summary" + reporting)).payload.current;
assert.equal(accurate.roomRevenue, 90003);
assert.equal(accurate.totalRevenue, 131000);
assert.equal(accurate.occupancy, 25);
assert.equal(accurate.adr, 45001.5);
assert.equal(accurate.revpar, 11250.375);
assert.equal(accurate.cancellation, 50);
assert.equal((await manage("revenue/forecasts?horizon=7")).payload.entries[0].occupancy, null);
const table = (await manage("reservations" + reporting + "&status=CHECKED_OUT&q=Guest&size=1")).payload;
assert.equal(table.total, 1);
assert.equal(table.reservations[0].guest_name, "Guest, Test");
assert.equal((await manage("reservations/HX-DATA-01")).payload.reservation.id, "HX-DATA-01");
assert.equal((await manage("reservations/HX-DATA-01", "PATCH", { status: "CONFIRMED" })).status, 409);
const roomRates = (await manage("revenue/calendar?room=standard&from=" + today + "&to=" + today)).payload.calendar;
assert.equal(roomRates[0].current, 42000);
const reviewPath = "revenue/recommendations/" + roomRates[0].id + "/review";
assert.equal((await manage(reviewPath, "POST", { decision: "OVERRIDE", price: 100, reason: "Below floor" })).status, 400);
assert.equal((await manage(reviewPath, "POST", { decision: "OVERRIDE", price: 44000, reason: "Internal rate test" })).payload.rate, 44000);
assert.equal((await manage(reviewPath, "POST", { decision: "OVERRIDE", price: 44000, reason: "Internal rate test" })).payload.rate, 44000);

const answer = await manage("ai/chat" + reporting, "POST", { question: "Show revenue", language: "en" }, manager);
assert.equal(answer.status, 200);
assert.equal(answer.payload.metrics.find(row => row.key === "roomRevenue").value, 90003);
assert.equal(answer.payload.tokenUsage, 0);
assert.equal((await manage("members/" + manager.userId, "PATCH", {
  role: "GENERAL_MANAGER", permissions: ["dashboard.read","reservations.read","ai.use","alerts.read"]
})).status, 200);
assert.equal((await manage("ai/chat" + reporting, "POST", { question: "Show revenue" }, manager)).status, 403);
assert.deepEqual((await manage("ai/conversations/" + answer.payload.conversation, "GET", undefined, manager)).payload.messages, []);
assert.equal((await manage("dashboard/summary" + reporting, "GET", undefined, manager)).payload.current.roomRevenue, null);
const redacted = (await manage("reservations" + reporting, "GET", undefined, manager)).payload.reservations[0];
assert.equal("guest_name" in redacted, false);
assert.equal("amount" in redacted, false);
assert.equal((await manage("reservations" + reporting + "&q=Guest", "GET", undefined, manager)).payload.total, 0);
assert.equal((await manage(reviewPath, "POST", { decision: "REJECT" }, manager)).status, 403);
database.prepare("INSERT INTO hotels(id,name,verification_status) VALUES ('second-hotel','Second Hotel','VERIFIED')").run();
database.prepare("INSERT INTO hotel_memberships(user_id,hotel_id,role) VALUES (?,'second-hotel','VIEWER')").run(manager.userId);
const properties = (await call("/api/me", manager)).payload.hotels;
assert.equal(properties.length, 2);
const secondDashboard = await call("/api/v1/hotels/second-hotel/dashboard/summary" + reporting, manager);
assert.equal(secondDashboard.status, 200);
assert.equal(secondDashboard.payload.current.roomRevenue, null);
assert.equal((await call("/api/v1/hotels/second-hotel/reservations/HX-DATA-01", manager)).status, 404);
const managedAudits = database.prepare("SELECT count(*) AS count FROM audit_events WHERE action LIKE 'INTERNAL_RATE_%' OR action IN ('MEMBER_UPDATED','RESERVATIONS_IMPORTED','ALERT_STATUS_CHANGED')").get().count;
assert.equal(managedAudits, 4);
console.log("PASS hotel-level management API, invitations, CSV mapping, idempotency, KPI math, internal rate limits, alerts and Copilot permissions");
database.close();
