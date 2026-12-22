import { MANAGEMENT_STATUSES, PAYMENT_STATUSES, validBusinessDate, dateDistance, businessDate } from "./management-data.js";

const importColumns = [
  "id", "room_type", "room_number", "guest_name", "check_in", "check_out", "status",
  "source", "amount", "tax", "refund", "currency", "payment_status", "created_at"
];
const requiredColumns = ["id", "room_type", "check_in", "check_out", "status", "amount", "created_at"];

export function parseManagementCsv(input) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  let closed = false;
  const text = input.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").trimEnd();
  const delimiters = /^(?:"(?:[^"]|"")*"|[^,;\n])*([,;])/u.exec(text);
  const delimiter = delimiters?.[1] || ",";
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') { field += '"'; index++; }
      else if (char === '"') { quoted = false; closed = true; }
      else field += char;
    } else if (char === delimiter || char === "\n") {
      row.push(field.trim());
      field = "";
      closed = false;
      if (char === "\n") { rows.push(row); row = []; }
    } else if (char === '"' && !field && !closed) quoted = true;
    else if (closed || char === '"') return null;
    else field += char;
  }
  if (quoted) return null;
  rows.push([...row, field.trim()]);
  return rows.filter(line => line.some(Boolean));
}

function safeMoney(value) {
  return /^\d{1,10}$/.test(value) ? Number(value) : null;
}

export function previewManagementImport(csv, mapping, roomCodes) {
  const rows = parseManagementCsv(csv);
  if (!rows || rows.length < 2 || rows.length > 501) return { error: "CSV_ROW_LIMIT" };
  const [headers, ...records] = rows;
  if (headers.some(name => !name) || new Set(headers).size !== headers.length || headers.length > 60) return { error: "CSV_INVALID_HEADERS" };
  const indexes = Object.fromEntries(importColumns.map(key => [key, headers.indexOf(mapping?.[key] ?? key)]));
  const missing = requiredColumns.filter(key => indexes[key] < 0);
  if (missing.length) return { headers, required: requiredColumns, missing, examples: records.slice(0, 3) };
  const selected = Object.values(indexes).filter(value => value >= 0);
  if (new Set(selected).size !== selected.length) return { error: "CSV_DUPLICATE_MAPPING" };

  const valid = [];
  const errors = [];
  const ids = new Set();
  const duplicates = [];
  for (const [offset, record] of records.entries()) {
    const values = Object.fromEntries(importColumns.map(key => [key, record[indexes[key]] || ""]));
    const { id, room_type, check_in, check_out } = values;
    const status = values.status.toUpperCase().replace("CANCELLED", "CANCELED");
    const payment_status = (values.payment_status || "UNKNOWN").toUpperCase();
    const currency = (values.currency || "KZT").toUpperCase();
    const amount = safeMoney(values.amount);
    const tax = safeMoney(values.tax || "0");
    const refund = safeMoney(values.refund || "0");
    const createdDate = /^(20\d\d-\d\d-\d\d)(?:T\d\d:\d\d(?::\d\d(?:\.\d{1,3})?)?(?:Z|[+-]\d\d:\d\d))?$/.exec(values.created_at);
    const bookingTime = createdDate && validBusinessDate(createdDate[1]) ? (values.created_at.length === 10
      ? values.created_at + "T00:00:00+05:00" : values.created_at) : null;
    const bookingDate = bookingTime && Number.isFinite(Date.parse(bookingTime)) ? businessDate(new Date(bookingTime)) : null;
    const timeText = bookingDate ? bookingDate + "T" + new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Almaty", timeStyle: "medium", hourCycle: "h23"
    }).format(new Date(bookingTime)) + "+05:00" : null;

    if (record.length !== headers.length || !/^[A-Za-z0-9._-]{1,72}$/.test(id) || !roomCodes.includes(room_type) ||
      !validBusinessDate(check_in) || !validBusinessDate(check_out) || check_out <= check_in ||
      dateDistance(check_in, check_out) > 180 || !bookingDate || bookingDate > check_out ||
      !MANAGEMENT_STATUSES.includes(status) || !PAYMENT_STATUSES.includes(payment_status) ||
      amount === null || tax === null || refund === null || tax + refund > amount || currency !== "KZT" ||
      [values.source, values.guest_name, values.room_number].some(value => value.length > 100)) {
      errors.push({ row: offset + 2, code: "CSV_INVALID_ROW" });
      continue;
    }
    if (ids.has(id)) { duplicates.push({ row: offset + 2, id }); continue; }
    ids.add(id);
    valid.push({ ...values, status, payment_status, currency, amount, tax, refund,
      created_at: timeText, source: values.source || "CSV", guest_name: values.guest_name || null,
      room_number: values.room_number || null });
  }
  return { headers, required: requiredColumns, valid, errors, duplicates };
}
