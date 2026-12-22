export const MANAGEMENT_PERMISSIONS = [
  "dashboard.read", "revenue.read", "revenue.recommendations.review", "revenue.prices.update",
  "reservations.read", "reservations.update", "reservations.guests.read", "ai.use",
  "alerts.read", "alerts.manage", "reports.export", "staff.invite", "staff.manage",
  "roles.manage", "hotel.settings.manage", "audit.read"
];

const operationalPermissions = ["dashboard.read", "reservations.read", "alerts.read"];
const managerPermissions = [
  ...operationalPermissions, "revenue.read", "revenue.recommendations.review", "revenue.prices.update",
  "reservations.update", "reservations.guests.read", "ai.use", "alerts.manage", "reports.export"
];

export function managementPermissions(role, overrides = []) {
  if (role === "HOTEL_OWNER" || role === "OWNER") return MANAGEMENT_PERMISSIONS;
  const defaults = role === "HOTEL_STAFF" ? ["reservations.read"]
    : ["HOTEL_MANAGER", "GENERAL_MANAGER"].includes(role) ? managerPermissions : operationalPermissions;
  const permissions = new Set(defaults);
  if (role === "HOTEL_STAFF" && overrides.some(row => row.permission === "VIEW_DASHBOARD" && row.allowed)) {
    permissions.add("dashboard.read");
  }
  for (const row of overrides) {
    if (!MANAGEMENT_PERMISSIONS.includes(row.permission)) continue;
    if (!row.allowed) permissions.delete(row.permission);
    else if (role === "VIEWER" && ["revenue.read", "reports.export"].includes(row.permission)) permissions.add(row.permission);
    else if (defaults.includes(row.permission)) permissions.add(row.permission);
  }
  return [...permissions];
}

const dayLength = 86400000;
const recognizedStayStatuses = new Set(["CHECKED_IN", "CHECKED_OUT"]);
const inventoryStatuses = new Set(["CONFIRMED", "CHECKED_IN", "CHECKED_OUT"]);
export const MANAGEMENT_STATUSES = ["PENDING", "CONFIRMED", "CHECKED_IN", "CHECKED_OUT", "CANCELED", "NO_SHOW"];
export const PAYMENT_STATUSES = ["UNKNOWN", "UNPAID", "PARTIAL", "PAID", "REFUNDED"];

export function businessDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Almaty", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  return ["year", "month", "day"].map(part => parts.find(value => value.type === part).value).join("-");
}

export function validBusinessDate(value) {
  if (typeof value !== "string" || !/^20\d\d-\d\d-\d\d$/.test(value)) return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value;
}

export function shiftBusinessDate(date, days) {
  return new Date(Date.parse(date) + days * dayLength).toISOString().slice(0, 10);
}

export function dateDistance(start, end) {
  return Math.round((Date.parse(end) - Date.parse(start)) / dayLength);
}

export function datesBetween(from, to) {
  return Array.from({ length: dateDistance(from, to) + 1 }, (_, index) => shiftBusinessDate(from, index));
}

export function managementWindow(query, today) {
  const from = query.get("from") || shiftBusinessDate(today, -30);
  const to = query.get("to") || shiftBusinessDate(today, -1);
  if (!validBusinessDate(from) || !validBusinessDate(to) || to < from || dateDistance(from, to) > 92) return null;
  const count = dateDistance(from, to) + 1;
  return { from, to, priorFrom: shiftBusinessDate(from, -count), priorTo: shiftBusinessDate(from, -1) };
}

function sum(rows, value) {
  return rows.reduce((total, row) => total + value(row), 0);
}

function latestBy(rows, key) {
  const result = new Map();
  for (const row of rows) result.set(row[key], row);
  return [...result.values()];
}

export function inventoryAt(inventory, date, type) {
  return latestBy(inventory.filter(row => row.effective_date <= date && (!type || row.room_type === type)), "room_type");
}

function roomRevenueForNight(row, date) {
  const nights = dateDistance(row.check_in, row.check_out);
  const amount = row.amount - row.tax - row.refund;
  return Math.floor(amount / nights) + Number(dateDistance(row.check_in, date) < amount % nights);
}

export function managementDays(dataset, from, to, { room, channel } = {}) {
  return datesBetween(from, to).map(date => {
    const inventory = inventoryAt(dataset.inventory, date, room);
    const stays = dataset.reservations.filter(row => (!room || row.room_type === room) && (!channel || row.source === channel) &&
      row.check_in <= date && row.check_out > date);
    const sold = stays.filter(row => recognizedStayStatuses.has(row.status));
    const reserved = stays.filter(row => inventoryStatuses.has(row.status));
    const covered = dataset.coverage.some(row => row.from <= date && row.to >= date);
    const net = covered ? sum(sold, row => roomRevenueForNight(row, date)) : null;
    const cohort = dataset.reservations.filter(row => row.created_at.slice(0, 10) === date &&
      (!room || row.room_type === room) && (!channel || row.source === channel));
    const total = !room && !channel ? dataset.totals.find(row => row.date === date) : null;
    return {
      date, roomRevenue: date < dataset.today ? net : null,
      totalRevenue: total?.amount ?? null,
      available: !channel && inventory.length ? sum(inventory, row => row.capacity - row.out_of_service) : null,
      outOfService: inventory.length ? sum(inventory, row => row.out_of_service) : null,
      sold: date < dataset.today && net !== null ? sold.length : null, reserved: reserved.length,
      arrivals: dataset.reservations.filter(row => row.check_in === date && inventoryStatuses.has(row.status) && (!room || row.room_type === room) && (!channel || row.source === channel)).length,
      departures: dataset.reservations.filter(row => row.check_out === date && inventoryStatuses.has(row.status) && (!room || row.room_type === room) && (!channel || row.source === channel)).length,
      occupied: date === dataset.today && !dataset.demo && !stays.length ? null : stays.filter(row => row.status === "CHECKED_IN").length,
      bookings: cohort.length || (covered ? 0 : null),
      canceled: cohort.length ? cohort.filter(row => row.status === "CANCELED").length : null
    };
  });
}

function completeTotal(rows, key) {
  return rows.length && rows.every(row => row[key] !== null) ? sum(rows, row => row[key]) : null;
}

function divide(numerator, denominator) {
  return numerator === null || !denominator ? null : numerator / denominator;
}

export function managementKpis(days, cohort, forecastRevenue = null) {
  const roomRevenue = completeTotal(days, "roomRevenue");
  const sold = completeTotal(days, "sold");
  const available = completeTotal(days, "available");
  return {
    totalRevenue: completeTotal(days, "totalRevenue"), roomRevenue,
    occupancy: sold !== null && available !== null && sold <= available ? divide(sold * 100, available) : null,
    adr: divide(roomRevenue, sold), revpar: divide(roomRevenue, available),
    reservations: cohort.length || (sold !== null ? 0 : null),
    cancellation: cohort.length ? divide(cohort.filter(row => row.status === "CANCELED").length * 100, cohort.length) : null,
    forecastRevenue
  };
}

export function managementCohort(dataset, from, to, { room, channel } = {}) {
  return dataset.reservations.filter(row => row.created_at.slice(0, 10) >= from && row.created_at.slice(0, 10) <= to &&
    (!room || row.room_type === room) && (!channel || row.source === channel));
}

function weekday(date) {
  return new Date(date).getUTCDay();
}

export function managementForecast(dataset, from, to, room) {
  const history = managementDays(dataset, shiftBusinessDate(dataset.today, -84), shiftBusinessDate(dataset.today, -1), { room });
  const historyWithInventory = history.filter(row => row.available > 0 && row.sold !== null && row.sold <= row.available);
  const entries = datesBetween(from, to).map(date => {
    const base = historyWithInventory.filter(row => weekday(row.date) === weekday(date));
    const inventory = inventoryAt(dataset.inventory, date, room);
    const available = sum(inventory, row => row.capacity - row.out_of_service);
    if (base.length < 4 || !available) return { date, occupancy: null, roomRevenue: null, low: null, high: null, samples: base.length };
    const rates = base.map(row => row.sold / row.available);
    const historicalOccupancy = sum(base, row => row.sold) / sum(base, row => row.available) * 100;
    const onBooks = dataset.reservations.filter(row => (!room || row.room_type === room) && row.check_in <= date && row.check_out > date && inventoryStatuses.has(row.status)).length;
    const occupancy = Math.min(100, Math.max(historicalOccupancy, onBooks / available * 100));
    const adr = divide(sum(base, row => row.roomRevenue), sum(base, row => row.sold));
    return {
      date, occupancy, roomRevenue: adr === null ? null : Math.round(adr * available * occupancy / 100),
      low: Math.min(occupancy, Math.max(Math.min(...rates) * 100, Math.min(100, onBooks / available * 100))),
      high: Math.max(occupancy, Math.max(...rates) * 100), historicalOccupancy, samples: base.length
    };
  });
  return { entries, model: "weekday-baseline-v1", generatedAt: new Date().toISOString() };
}

export function managementPrice(dataset, date, room, baseline) {
  const row = inventoryAt(dataset.inventory, date, room)[0];
  if (!row) return null;
  const decisions = dataset.decisions.filter(item => item.date === date && item.room_type === room);
  const current = decisions.find(item => item.rate !== null)?.rate ?? row.base_rate;
  const suggested = baseline?.occupancy == null ? null : Math.max(row.min_rate, Math.min(row.max_rate,
    Math.round(current * (baseline.occupancy >= 82 ? 1.08 : baseline.occupancy <= 55 ? 0.94 : 1) / 100) * 100));
  const id = [room, date, row.base_rate, row.min_rate, row.max_rate].join("~");
  const review = decisions.find(item => item.id === id);
  const onBooks = dataset.reservations.filter(item => item.room_type === room && item.check_in <= date && item.check_out > date && inventoryStatuses.has(item.status));
  const pickup = onBooks.filter(item => item.created_at.slice(0, 10) >= shiftBusinessDate(dataset.today, -7)).length;
  return { id, date, room, current, suggested: review || suggested === current ? null : suggested, change: suggested == null ? null : suggested - current,
    occupancy: baseline?.occupancy ?? null, samples: baseline?.samples ?? 0, inventory: Math.max(0, row.capacity - row.out_of_service - onBooks.length),
    pickup, onBooks: onBooks.length, min: row.min_rate, max: row.max_rate, status: review?.decision ?? "OPEN",
    sources: ["inventory", "room_night_history", "reservations"], rule: "weekday-baseline-v1" };
}

export function demoManagementData(today) {
  const inventory = [
    { room_type: "standard", name: "Standard King", capacity: 28, out_of_service: 2, base_rate: 39000, min_rate: 30000, max_rate: 65000 },
    { room_type: "deluxe", name: "Deluxe City View", capacity: 18, out_of_service: 1, base_rate: 54000, min_rate: 42000, max_rate: 90000 },
    { room_type: "suite", name: "Executive Suite", capacity: 8, out_of_service: 0, base_rate: 78000, min_rate: 59000, max_rate: 125000 }
  ].map(room => ({ ...room, effective_date: shiftBusinessDate(today, -200) }));
  const channels = ["Direct", "Booking.com", "Expedia", "Corporate"];
  const reservations = [];
  const totals = [];
  const from = shiftBusinessDate(today, -185);

  for (const [index, date] of datesBetween(from, shiftBusinessDate(today, 38)).entries()) {
    let dailyRevenue = 0;
    for (const [category, room] of inventory.entries()) {
      const future = date >= today;
      const weekend = [5, 6].includes(weekday(date));
      const variability = Math.sin(index * 0.4) * 0.11 + Math.sin(index * 0.17) * 0.1;
      const sold = Math.floor((room.capacity - room.out_of_service) * ((future ? 0.37 : 0.69) + (weekend ? 0.14 : 0) + variability));
      for (let slot = 0; slot < sold + 2; slot++) {
        const status = slot === sold ? "CANCELED" : slot > sold ? future ? "PENDING" : "NO_SHOW"
          : future ? date === today && slot % 3 === 0 ? "CHECKED_IN" : "CONFIRMED" : date === shiftBusinessDate(today, -1) ? "CHECKED_IN" : "CHECKED_OUT";
        const price = room.base_rate + (weekend ? 3200 : 0) + (slot % 4) * 375;
        if (recognizedStayStatuses.has(status)) dailyRevenue += price;
        reservations.push({
          id: "HX-" + date.replaceAll("-", "") + "-" + category + String(slot + 1).padStart(2, "0"),
          room_type: room.room_type, room_number: String(100 * (category + 2) + slot + 1),
          guest_name: "Demo Guest " + (slot + 1), check_in: date, check_out: shiftBusinessDate(date, 1), status,
          source: channels[(slot + category) % channels.length], amount: price, tax: 0, refund: 0, currency: "KZT",
          payment_status: recognizedStayStatuses.has(status) ? "PAID" : "UNPAID",
          created_at: shiftBusinessDate(date, -((slot * 3 + category) % 15)) + "T09:00:00+05:00", updated_at: today + "T00:00:00+05:00"
        });
      }
    }
    if (date < today) totals.push({ date, amount: dailyRevenue + 135000 + index % 7 * 18000, updated_at: today + "T00:00:00+05:00" });
  }
  return { today, inventory, reservations, totals, decisions: [], coverage: [{ from, to: shiftBusinessDate(today, -1) }], demo: true };
}
