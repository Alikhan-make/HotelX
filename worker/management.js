import { MANAGEMENT_PERMISSIONS, managementPermissions, inventoryAt, dateDistance, MANAGEMENT_STATUSES, PAYMENT_STATUSES, businessDate, validBusinessDate, shiftBusinessDate, datesBetween, managementWindow, managementDays, managementKpis, managementCohort, managementForecast, managementPrice, demoManagementData } from "./management-data.js";
import { previewManagementImport } from "./management-import.js";

const managementErrorCodes = {
  INVALID_INPUT: "Проверьте формат и допустимые значения полей.",
  INVALID_PERIOD: "Выберите период до 93 календарных дней.",
  NOT_FOUND: "Запись в выбранном отеле не найдена.",
  CONFLICT: "Запись уже изменилась. Обновите страницу.",
  DATA_LIMIT: "Слишком много записей за выбранный период. Сократите период.",
  DEMO_READ_ONLY: "Данные демо не записываются в хранилище.",
  RATE_LIMIT: "Лимит запросов исчерпан. Повторите через минуту."
};

function managementError(status, code, message = managementErrorCodes[code]) {
  return Response.json({ error: code, message }, { status, headers: { "cache-control": "no-store" } });
}

function managementResponse(payload, status = 200) {
  return Response.json(payload, { status, headers: { "cache-control": "no-store" } });
}

const defaultManagementSettings = {
  revenue_target: null, stale_days: 7, occupancy_drop: 15, cancellation_increase: 10, high_demand: 85
};
const managementRead = (db, sql, ...values) => db.prepare(sql).bind(...values).all().then(result => result.results || []);
const hasManagementAccess = (context, permission) => context.managementPermissions.includes(permission);
const managementNotes = value => typeof value === "string" && value.length <= 500 ? value.trim() : null;
const boundedInteger = (value, lower, upper) => Number.isInteger(value) && value >= lower && value <= upper;
const validRoomCode = value => typeof value === "string" && /^[a-z0-9][a-z0-9-]{0,31}$/.test(value);
const validReservationId = value => /^[A-Za-z0-9._-]{1,72}$/.test(value);
const modelFreshness = data => [...data.reservations, ...data.totals].reduce((latest, row) => row.updated_at > latest ? row.updated_at : latest, "") || null;

async function getManagementData(db, hotel, today, window) {
  if (!db) return demoManagementData(today);
  const from = [shiftBusinessDate(today, -84), window.priorFrom].sort()[0];
  const to = [shiftBusinessDate(today, 31), window.to].sort().at(-1);
  const [inventory, reservations, totals, coverage, decisions] = await Promise.all([
    managementRead(db, "SELECT i.*, t.name FROM management_inventory i JOIN management_room_types t ON t.hotel_id=i.hotel_id AND t.code=i.room_type WHERE i.hotel_id=? AND i.effective_date<=? ORDER BY i.effective_date", hotel, to),
    managementRead(db, "SELECT * FROM management_reservations WHERE hotel_id=? AND ((check_in<=? AND check_out>?) OR (created_at>=? AND created_at<?)) LIMIT 10001", hotel, to, from, from, shiftBusinessDate(to, 1)),
    managementRead(db, "SELECT * FROM management_total_revenue WHERE hotel_id=? AND date BETWEEN ? AND ?", hotel, from, to),
    managementRead(db, "SELECT first_date AS 'from', last_date AS 'to' FROM management_coverage WHERE hotel_id=? AND first_date<=? AND last_date>=?", hotel, to, from),
    managementRead(db, "SELECT * FROM management_rate_decisions WHERE hotel_id=? AND date BETWEEN ? AND ? ORDER BY created_at DESC, rowid DESC", hotel, from, to)
  ]);
  return { today, inventory, reservations, totals, coverage, decisions, demo: false };
}

function managementSummary(data, window, filters) {
  const days = managementDays(data, window.from, window.to, filters);
  const prior = managementDays(data, window.priorFrom, window.priorTo, filters);
  const now = managementDays(data, data.today, data.today, filters)[0];
  const forecast = filters.channel ? [] : managementForecast(data, data.today, shiftBusinessDate(data.today, 6), filters.room).entries;
  const forecastRevenue = forecast.length && forecast.every(row => row.roomRevenue !== null)
    ? forecast.reduce((total, row) => total + row.roomRevenue, 0) : null;
  return {
    now, days, prior, forecast: { entries: forecast }, freshAt: modelFreshness(data),
    current: managementKpis(days, managementCohort(data, window.from, window.to, filters), forecastRevenue),
    previous: managementKpis(prior, managementCohort(data, window.priorFrom, window.priorTo, filters))
  };
}

function managementChannels(data, window, filters) {
  const channels = new Set(data.reservations.filter(row => (!filters.room || row.room_type === filters.room) &&
    (!filters.channel || row.source === filters.channel) &&
    ((row.check_in <= window.to && row.check_out > window.from) ||
      (row.created_at.slice(0, 10) >= window.from && row.created_at.slice(0, 10) <= window.to))).map(row => row.source));
  return [...channels].map(source => {
    const cohort = managementCohort(data, window.from, window.to, { ...filters, channel: source });
    const days = managementDays(data, window.from, window.to, { ...filters, channel: source });
    return { source, reservations: cohort.length, roomRevenue: managementKpis(days, cohort).roomRevenue };
  }).sort((left, right) => right.reservations - left.reservations || left.source.localeCompare(right.source));
}

function redactManagementFinancials(summary) {
  summary.forecast = { entries: [] };
  for (const metrics of [summary.current, summary.previous]) {
    for (const key of ["totalRevenue", "roomRevenue", "adr", "revpar", "forecastRevenue"]) metrics[key] = null;
  }
  for (const row of [...summary.days, ...summary.prior, summary.now]) {
    row.roomRevenue = null;
    row.totalRevenue = null;
  }
  return summary;
}

function managementAlerts(data, summary, settings, window, failedImports = 0) {
  const output = [];
  const add = (type, severity, related, value = null, reference_value = null) => {
    output.push({ id: type + "-" + related, type, severity, related, value, reference_value, status: "UNREAD" });
  };
  const latestDataDay = summary.freshAt?.slice(0, 10);
  if (!latestDataDay || latestDataDay < shiftBusinessDate(data.today, -settings.stale_days)) add("DATA_STALE", "WARNING", "dashboard");
  if (summary.current.occupancy !== null && summary.previous.occupancy !== null &&
    summary.previous.occupancy - summary.current.occupancy >= settings.occupancy_drop) {
    add("OCCUPANCY_DROP", "WARNING", "dashboard", summary.current.occupancy, summary.previous.occupancy);
  }
  if (summary.current.cancellation !== null && summary.previous.cancellation !== null &&
    summary.current.cancellation - summary.previous.cancellation >= settings.cancellation_increase) {
    add("CANCELLATIONS", "WARNING", "reservations", summary.current.cancellation, summary.previous.cancellation);
  }
  const windowDays = datesBetween(window.from, window.to).length;
  const target = settings.revenue_target === null ? null : settings.revenue_target * windowDays;
  if (target !== null && summary.current.totalRevenue !== null && summary.current.totalRevenue < target) {
    add("REVENUE_LOW", "WARNING", "revenue", summary.current.totalRevenue, target);
  }
  const forecast = managementForecast(data, data.today, shiftBusinessDate(data.today, 6)).entries;
  const peak = forecast.find(item => item.occupancy >= settings.high_demand);
  if (peak) add("HIGH_DEMAND", "INFO", "revenue", peak.occupancy, settings.high_demand);
  const badRate = data.decisions.find(item => {
    const policy = inventoryAt(data.inventory, item.date, item.room_type)[0];
    return item.rate !== null && policy && item.date >= data.today && (item.rate < policy.min_rate || item.rate > policy.max_rate);
  });
  if (badRate) add("PRICING_ANOMALY", "WARNING", "revenue", badRate.rate);
  if (failedImports > 0) add("IMPORT_ERRORS", "WARNING", "reservations", failedImports);
  return output;
}

function updateManagementAlertSql(db, hotel, alert, today) {
  return db.prepare("INSERT INTO management_alerts (hotel_id,id,type,severity,related,value,reference_value) SELECT ?,?,?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM management_alerts WHERE hotel_id=? AND type=? AND (status NOT IN ('RESOLVED','DISMISSED') OR created_at>=?))")
    .bind(hotel, alert.id + "-" + today, alert.type, alert.severity, alert.related, alert.value, alert.reference_value,
      hotel, alert.type, shiftBusinessDate(today, -7));
}

function visibleManagementAlerts(alerts, context) {
  return alerts.filter(alert => alert.related === "revenue" ? hasManagementAccess(context, "revenue.read")
    : alert.related === "reservations" ? hasManagementAccess(context, "reservations.read") : hasManagementAccess(context, "dashboard.read"));
}

function managementAlertSqlScope(context) {
  return ["revenue", "reservations", "dashboard"].filter(section =>
    hasManagementAccess(context, ({ revenue: "revenue.read", reservations: "reservations.read", dashboard: "dashboard.read" })[section]));
}

function managementAudit(db, hotel, actor, action, entity, id, metadata = {}) {
  return db.prepare("INSERT INTO audit_events (id, actor_user_id, hotel_id, action, resource_type, resource_id, metadata_json) SELECT ?,?,?,?,?,?,? WHERE changes()>0")
    .bind(crypto.randomUUID(), actor, hotel, action, entity, id, JSON.stringify(metadata));
}

async function managementWrite(db, statement, audit, ...additional) {
  const results = await db.batch([statement, audit, ...additional]);
  return Number(results[0]?.meta?.changes || 0);
}

async function managementBody(request, maximum = 32768) {
  const length = Number(request.headers.get("content-length") || 0);
  if (length > maximum || !request.headers.get("content-type")?.startsWith("application/json")) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let total = 0;
  let value = "";
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      total += chunk.value.byteLength;
      if (total > maximum) { await reader.cancel(); return null; }
      value += decoder.decode(chunk.value, { stream: true });
    }
    const parsed = JSON.parse(value + decoder.decode());
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch { return null; }
}

function publicManagementReservation(row, context) {
  const { guest_name, amount, tax, refund, ...operational } = row;
  if (hasManagementAccess(context, "reservations.guests.read")) operational.guest_name = guest_name;
  if (hasManagementAccess(context, "revenue.read")) Object.assign(operational, { amount, tax, refund });
  return operational;
}

function managementReservationFilter(data, window, query, includeGuest) {
  const params = Object.fromEntries(query);
  const statuses = MANAGEMENT_STATUSES;
  const allowedSorts = ["check_in", "check_out", "created_at", "status", "id"];
  if ((params.status && !statuses.includes(params.status)) || (params.payment && !PAYMENT_STATUSES.includes(params.payment)) ||
    (params.sort && !allowedSorts.includes(params.sort)) || (params.q?.length > 100)) return null;
  const term = params.q?.trim().toLowerCase() || "";
  const sort = params.sort || "check_in";
  const direction = params.dir === "asc" ? 1 : -1;
  return [...data.reservations]
    .filter(row => row.check_in <= window.to && row.check_out > window.from &&
      (!params.status || row.status === params.status) && (!params.payment || row.payment_status === params.payment) &&
      (!params.channel || row.source === params.channel) && (!params.room || row.room_type === params.room) &&
      (!term || [row.id, includeGuest ? row.guest_name : null, row.room_number].some(value => value?.toLowerCase().includes(term))))
    .sort((left, right) => direction * (left[sort].localeCompare(right[sort]) || left.id.localeCompare(right.id)));
}

function managementCsv(records) {
  const columns = ["id", "room_type", "room_number", "guest_name", "check_in", "check_out", "status", "source", "amount", "currency", "payment_status", "created_at"];
  const cell = value => {
    const string = String(value ?? "");
    const safe = /^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(string) ? "'" + string : string;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  return "\uFEFF" + [columns.join(","), ...records.map(row => columns.map(key => cell(row[key])).join(","))].join("\r\n");
}

function managementCopilotIntent(question, context) {
  if (context && context !== "auto") return context;
  if (/цен|тариф|pricing|rate|demand|баға|сұраныс/i.test(question)) return "pricing";
  if (/categor|категор|санат/i.test(question)) return "categories";
  if (/выруч|доход|revenue|compare|сравн|түсім|кіріс|салыстыр/i.test(question)) return "revenue";
  if (/брон|reserv|arrival|journey|бро[нң]|келу/i.test(question)) return "reservations";
  if (/occup|загруз|толым|жүктем/i.test(question)) return "occupancy";
  return null;
}

async function managementCopilot(request, env, context, actor, window, data, filters, operation, id) {
  const db = env.DB;
  const hotel = context.hotelId;
  if (operation === "conversations") {
    if (!db) return managementResponse({ demo: true, conversations: [], messages: [] });
    const permissions = context.managementPermissions;
    const messages = await managementRead(db, "SELECT conversation,id,question,answer_json,permission,created_at FROM management_chat WHERE hotel_id=? AND user_id=? AND (? IS NULL OR conversation=?) AND created_at>=date('now','-30') ORDER BY created_at DESC, rowid DESC LIMIT 120",
      hotel, actor.id, id || null, id || null);
    const allowed = messages.filter(row => permissions.includes(row.permission));
    return managementResponse(id ? { messages: allowed.reverse().map(row => ({ id: row.id, question: row.question, ...JSON.parse(row.answer_json) })) }
      : { conversations: [...new Map(allowed.slice().reverse().map(row => [row.conversation, { id: row.conversation, question: row.question, updatedAt: row.created_at }])).values()].reverse() });
  }

  const body = await managementBody(request, 8192);
  const question = typeof body?.question === "string" ? body.question.trim() : "";
  const language = ["ru", "kk", "en"].includes(body?.language) ? body.language : "ru";
  const idPattern = /^[0-9a-f-]{36}$/i;
  if (!question || question.length > 700 || !["auto", "pricing", "categories", "revenue", "reservations", "occupancy"].includes(body?.context || "auto") ||
      (body?.conversation && !idPattern.test(body.conversation)) || (body?.requestId && !idPattern.test(body.requestId))) return managementError(400, "INVALID_INPUT");
  const intent = managementCopilotIntent(question, body.context);
  const permission = ({ revenue: "revenue.read", categories: "revenue.read", pricing: "revenue.read", reservations: "reservations.read", occupancy: "dashboard.read" })[intent] || "ai.use";
  if (!hasManagementAccess(context, permission)) return managementError(403, "PERMISSION_DENIED", "Доступ к этим данным не разрешён.");
  const conversation = body.conversation || crypto.randomUUID();
  const requestId = body.requestId || crypto.randomUUID();
  if (db) {
    const count = await db.prepare("SELECT count(*) AS count FROM management_chat WHERE hotel_id=? AND user_id=? AND created_at>=datetime('now','-1 minute')")
      .bind(hotel, actor.id).first();
    const previous = await db.prepare("SELECT answer_json,permission FROM management_chat WHERE hotel_id=? AND user_id=? AND conversation=? AND id=?")
      .bind(hotel, actor.id, conversation, requestId).first();
    if (previous) return hasManagementAccess(context, previous.permission)
      ? managementResponse(JSON.parse(previous.answer_json)) : managementError(403, "PERMISSION_DENIED", "Доступ к этим данным не разрешён.");
    if (count.count >= 8) return managementError(429, "RATE_LIMIT");
  }
  const summary = managementSummary(data, window, filters);
  const labels = {
    ru: { empty: "Недостаточно подтверждённых данных за выбранный период.", unknown: "Выберите тему: выручка, загрузка, бронирования или цены.", explanation: "Расчёт выполнен по выбранному отелю и периоду. Причинно-следственные выводы требуют дополнительных данных." },
    kk: { empty: "Таңдалған кезең үшін расталған дерек жеткіліксіз.", unknown: "Тақырыпты таңдаңыз: түсім, толымдылық, брондау немесе баға.", explanation: "Есеп таңдалған қонақүй мен кезеңге негізделген. Себептерді анықтау үшін қосымша дерек қажет." },
    en: { empty: "There is insufficient verified data for the selected period.", unknown: "Choose a topic: revenue, occupancy, reservations, or pricing.", explanation: "The calculation uses the selected property and period. Identifying causes requires additional evidence." }
  }[language];
  let metrics = [];
  let source = null;
  if (intent === "revenue") {
    metrics = ["roomRevenue","totalRevenue","adr","revpar"].map(key => ({ key, value: summary.current[key], previous: summary.previous[key] }));
    source = "/hotel/revenue";
  } else if (intent === "occupancy") {
    metrics = [{ key: "occupancy", value: summary.current.occupancy, previous: summary.previous.occupancy }];
    source = "/hotel/dashboard";
  } else if (intent === "reservations") {
    metrics = [{ key: "arrivals", value: data.reservations.length ? summary.now.arrivals : null },
      { key: "departures", value: data.reservations.length ? summary.now.departures : null }];
    source = "/hotel/reservations";
  } else if (intent === "categories") {
    metrics = inventoryAt(data.inventory, data.today).map(room => ({
      key: "roomRevenue", label: room.name,
      value: managementKpis(managementDays(data, window.from, window.to, { room: room.room_type }), []).roomRevenue
    })).sort((left, right) => (right.value ?? -1) - (left.value ?? -1));
    source = "/hotel/revenue";
  } else if (intent === "pricing") {
    metrics = managementForecast(data, data.today, shiftBusinessDate(data.today, 6)).entries
      .filter(row => row.occupancy !== null).sort((left, right) => right.occupancy - left.occupancy).slice(0, 3)
      .map(row => ({ key: "occupancy", label: row.date, value: row.occupancy }));
    source = "/hotel/revenue";
  }
  metrics = metrics.filter(item => item.value !== null);
  const response = { conversation, requestId, intent, direct: !intent ? labels.unknown : !metrics.length ? labels.empty : null,
    explanation: metrics.length ? labels.explanation : null, metrics, source, from: window.from, to: window.to,
    freshAt: summary.freshAt, demo: data.demo, mode: "analytics-tools", tokenUsage: 0 };
  if (db) {
    const inserted = await db.prepare("INSERT OR IGNORE INTO management_chat (hotel_id,user_id,conversation,id,question,answer_json,permission) SELECT ?,?,?,?,?,?,? WHERE (SELECT count(*) FROM management_chat WHERE hotel_id=? AND user_id=? AND created_at>=datetime('now','-1 minute'))<8")
      .bind(hotel, actor.id, conversation, requestId, question, JSON.stringify(response), permission, hotel, actor.id).run();
    if (!inserted.meta.changes) {
      const saved = await db.prepare("SELECT answer_json,permission FROM management_chat WHERE hotel_id=? AND user_id=? AND conversation=? AND id=?")
        .bind(hotel, actor.id, conversation, requestId).first();
      return saved && hasManagementAccess(context, saved.permission)
        ? managementResponse(JSON.parse(saved.answer_json)) : managementError(429, "RATE_LIMIT");
    }
  }
  return managementResponse(response);
}

const reservationTransitions = {
  PENDING: ["CONFIRMED", "CANCELED"], CONFIRMED: ["CHECKED_IN", "CANCELED", "NO_SHOW"], CHECKED_IN: ["CHECKED_OUT"]
};
const alertTransitions = {
  UNREAD: ["READ", "ACKNOWLEDGED", "RESOLVED", "DISMISSED"],
  READ: ["ACKNOWLEDGED", "RESOLVED", "DISMISSED"], ACKNOWLEDGED: ["RESOLVED", "DISMISSED"]
};

async function managementImport(request, db, context, actor, tail, today) {
  const hotel = context.hotelId;
  if (request.method === "GET") {
    const row = await db.prepare("SELECT id,status,imported_count,error_count,duplicate_count,created_at FROM management_imports WHERE hotel_id=? AND id=?").bind(hotel, tail).first();
    return row ? managementResponse({ import: row }) : managementError(404, "NOT_FOUND");
  }
  const body = await managementBody(request, 360000);
  if (!body) return managementError(400, "INVALID_INPUT");
  if (body.confirm === true) {
    const id = body.id;
    if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) return managementError(400, "INVALID_INPUT");
    const coverage = body.coverage;
    if (coverage && (!validBusinessDate(coverage.from) || !validBusinessDate(coverage.to) || coverage.to < coverage.from || coverage.to >= today ||
      dateDistance(coverage.from, coverage.to) > 366)) return managementError(400, "INVALID_INPUT");
    const preview = await db.prepare("SELECT * FROM management_imports WHERE hotel_id=? AND id=? AND actor_user_id=? AND created_at>=datetime('now','-1 day')").bind(hotel, id, actor.id).first();
    if (!preview) return managementError(404, "NOT_FOUND");
    if (preview.status === "IMPORTED") return managementResponse({ id, imported: preview.imported_count, status: preview.status });
    const insert = db.prepare(`INSERT OR IGNORE INTO management_reservations
      (hotel_id,id,room_type,room_number,guest_name,check_in,check_out,status,source,amount,tax,refund,currency,payment_status,created_at,import_id)
      SELECT ?,j.value->>'$.id',j.value->>'$.room_type',j.value->>'$.room_number',j.value->>'$.guest_name',j.value->>'$.check_in',j.value->>'$.check_out',
      j.value->>'$.status',j.value->>'$.source',j.value->>'$.amount',j.value->>'$.tax',j.value->>'$.refund',j.value->>'$.currency',j.value->>'$.payment_status',j.value->>'$.created_at',?
      FROM management_imports i,json_each(i.rows_json) j WHERE i.hotel_id=? AND i.id=? AND i.status='VALIDATED'`).bind(hotel, id, hotel, id);
    const finalize = db.prepare("UPDATE management_imports SET imported_count=changes(),status='IMPORTED', rows_json=NULL WHERE hotel_id=? AND id=? AND status='VALIDATED'").bind(hotel, id);
    const statements = [insert, finalize, managementAudit(db, hotel, actor.id, "RESERVATIONS_IMPORTED", "import", id)];
    if (coverage && !preview.error_count && !preview.duplicate_count) {
      statements.push(db.prepare("INSERT OR IGNORE INTO management_coverage (hotel_id,import_id,first_date,last_date) VALUES (?,?,?,?)")
        .bind(hotel, id, coverage.from, coverage.to));
    }
    await db.batch(statements);
    const row = await db.prepare("SELECT imported_count,status FROM management_imports WHERE hotel_id=? AND id=?").bind(hotel, id).first();
    return managementResponse({ id, imported: row.imported_count, status: row.status });
  }
  if (typeof body.csv !== "string" || body.csv.length > 290000 || (body.mapping && typeof body.mapping !== "object")) return managementError(400, "INVALID_INPUT");
  const rooms = await managementRead(db, "SELECT code FROM management_room_types WHERE hotel_id=?", hotel);
  const preview = previewManagementImport(body.csv, body.mapping, rooms.map(room => room.code));
  if (preview.error) return managementError(400, preview.error, "Проверьте разделители, заголовки и лимит в 500 строк.");
  if (preview.missing) return managementResponse(preview);
  const existing = await managementRead(db, "SELECT id FROM management_reservations WHERE hotel_id=? AND id IN (SELECT value FROM json_each(?))", hotel, JSON.stringify(preview.valid.map(row => row.id)));
  const ids = new Set(existing.map(row => row.id));
  const duplicates = [...preview.duplicates, ...existing];
  const ready = preview.valid.filter(row => !ids.has(row.id));
  const id = crypto.randomUUID();
  await db.batch([
    db.prepare("DELETE FROM management_imports WHERE hotel_id=? AND status='VALIDATED' AND created_at<datetime('now','-1 day')").bind(hotel),
    db.prepare("INSERT INTO management_imports (hotel_id,id,actor_user_id,status,rows_json,imported_count,error_count,duplicate_count) VALUES (?,?,?,'VALIDATED',?,0,?,?)")
      .bind(hotel, id, actor.id, JSON.stringify(ready), preview.errors.length, duplicates.length)
  ]);
  return managementResponse({ id, headers: preview.headers, required: preview.required, count: ready.length,
    examples: ready.slice(0, 5).map(row => [row.id, row.room_type, row.check_in, row.check_out, row.status]),
    errors: preview.errors, duplicates }, 201);
}

async function managementTeam(request, db, context, actor, module, action, query) {
  const hotel = context.hotelId;
  if (request.method === "GET") {
    if (module === "permissions") {
      const roles = Object.fromEntries(["OWNER", "GENERAL_MANAGER", "VIEWER"].map(role => [role, managementPermissions(role)]));
      const member = query.get("member");
      if (!member || !db) return managementResponse({ roles, permissions: MANAGEMENT_PERMISSIONS });
      const record = await db.prepare("SELECT role FROM hotel_memberships WHERE hotel_id=? AND user_id=?").bind(hotel, member).first();
      if (!record) return managementError(404, "NOT_FOUND");
      const overrides = await managementRead(db, "SELECT permission,allowed FROM membership_permissions WHERE hotel_id=? AND user_id=?", hotel, member);
      return managementResponse({ roles, permissions: MANAGEMENT_PERMISSIONS, memberPermissions: managementPermissions(record.role, overrides) });
    }
    if (!db) return managementResponse({ demo: true, members: [{ id: "demo-owner", name: "Aspan City Hotel", role: "OWNER", status: "ACTIVE" }], invitations: [] });
    const [members, invitations] = await Promise.all([
      managementRead(db, "SELECT u.id,u.name,u.email,m.role,m.status FROM hotel_memberships m JOIN users u ON u.id=m.user_id WHERE m.hotel_id=? ORDER BY u.name", hotel),
      managementRead(db, "SELECT email,role,created_at FROM management_invitations WHERE hotel_id=? ORDER BY created_at DESC", hotel)
    ]);
    return managementResponse({ members, invitations });
  }
  const body = await managementBody(request);
  if (request.method === "POST" && action === "invitations") {
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const role = body?.role;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !["GENERAL_MANAGER", "VIEWER"].includes(role)) return managementError(400, "INVALID_INPUT");
    const duplicate = await db.prepare("SELECT 1 FROM hotel_memberships m JOIN users u ON u.id=m.user_id WHERE m.hotel_id=? AND lower(u.email)=? AND m.status='ACTIVE'").bind(hotel, email).first();
    if (duplicate) return managementError(409, "CONFLICT");
    const result = await managementWrite(db,
      db.prepare("INSERT OR IGNORE INTO management_invitations (hotel_id,email,role,invited_by) VALUES (?,?,?,?)").bind(hotel, email, role, actor.id),
      managementAudit(db, hotel, actor.id, "INVITATION_CREATED", "member", null, { role }));
    return managementResponse({ email, role, pending: true, created: Boolean(result) }, result ? 201 : 200);
  }
  if (request.method === "PATCH" && action) {
    if (!body || action.length > 128 || action === actor.id) return managementError(400, "INVALID_INPUT");
    const existing = await db.prepare("SELECT role,status FROM hotel_memberships WHERE hotel_id=? AND user_id=?").bind(hotel, action).first();
    if (!existing) return managementError(404, "NOT_FOUND");
    if (["HOTEL_OWNER", "OWNER"].includes(existing.role)) return managementError(403, "PERMISSION_DENIED", "Роль владельца защищена процедурой верификации.");
    const role = body.role ?? existing.role;
    const status = body.status ?? existing.status;
    if (!["GENERAL_MANAGER", "VIEWER", "HOTEL_MANAGER", "HOTEL_STAFF"].includes(role) || !["ACTIVE", "REVOKED"].includes(status)) return managementError(400, "INVALID_INPUT");
    if (body.permissions !== undefined && (!hasManagementAccess(context, "roles.manage") ||
      !Array.isArray(body.permissions) || body.permissions.some(value => !MANAGEMENT_PERMISSIONS.includes(value) ||
        ![...managementPermissions(role), ...(role === "VIEWER" ? ["revenue.read", "reports.export"] : [])].includes(value)))) {
      return managementError(403, "PERMISSION_DENIED", "Недопустимые права для этой роли.");
    }
    const update = db.prepare("UPDATE hotel_memberships SET role=?,status=? WHERE hotel_id=? AND user_id=? AND role NOT IN ('OWNER','HOTEL_OWNER')")
      .bind(role, status, hotel, action);
    const statements = [update, managementAudit(db, hotel, actor.id, "MEMBER_UPDATED", "member", action, { role, status, permissions: body.permissions })];
    if (body.permissions !== undefined || existing.role !== role) {
      statements.push(db.prepare("DELETE FROM membership_permissions WHERE hotel_id=? AND user_id=? AND EXISTS (SELECT 1 FROM hotel_memberships WHERE hotel_id=? AND user_id=? AND role NOT IN ('OWNER','HOTEL_OWNER'))").bind(hotel, action, hotel, action));
    }
    if (body.permissions !== undefined) {
      for (const permission of MANAGEMENT_PERMISSIONS) {
        statements.push(db.prepare("INSERT INTO membership_permissions (user_id,hotel_id,permission,allowed) SELECT ?,?,?,? WHERE EXISTS (SELECT 1 FROM hotel_memberships WHERE hotel_id=? AND user_id=? AND role NOT IN ('OWNER','HOTEL_OWNER'))")
          .bind(action, hotel, permission, Number(body.permissions.includes(permission)), hotel, action));
      }
    }
    const result = await db.batch(statements);
    return result[0].meta.changes ? managementResponse({ id: action, role, status }) : managementError(409, "CONFLICT");
  }
  return managementError(404, "NOT_FOUND");
}

async function managementSettings(request, db, context, actor, kind, data, settings) {
  const hotel = context.hotelId;
  if (request.method === "GET") {
    if (kind === "audit") {
      const events = db ? await managementRead(db, "SELECT action,resource_type,resource_id,created_at FROM audit_events WHERE hotel_id=? ORDER BY created_at DESC LIMIT 40", hotel) : [];
      return managementResponse({ events });
    }
    return managementResponse({ hotel: context.label, currency: "KZT", timezone: "Asia/Almaty", settings,
      rooms: inventoryAt(data.inventory, data.today), demo: data.demo });
  }
  const body = await managementBody(request);
  if (!body) return managementError(400, "INVALID_INPUT");
  if (kind === "inventory") {
    const { room, name, effectiveDate, capacity, unavailable, base, minimum, maximum } = body;
    if (!validRoomCode(room) || typeof name !== "string" || !name.trim() || name.length > 100 || !validBusinessDate(effectiveDate) ||
      !boundedInteger(capacity, 1, 5000) || !boundedInteger(unavailable, 0, capacity) || !boundedInteger(minimum, 1, 10000000) ||
      !boundedInteger(maximum, minimum, 10000000) || !boundedInteger(base, minimum, maximum)) return managementError(400, "INVALID_INPUT");
    await db.batch([
      db.prepare("INSERT INTO management_room_types (hotel_id,code,name) VALUES (?,?,?) ON CONFLICT(hotel_id,code) DO UPDATE SET name=excluded.name").bind(hotel, room, name.trim()),
      db.prepare("INSERT INTO management_inventory (hotel_id,room_type,effective_date,capacity,out_of_service,base_rate,min_rate,max_rate) VALUES (?,?,?,?,?,?,?,?) ON CONFLICT(hotel_id,room_type,effective_date) DO UPDATE SET capacity=excluded.capacity,out_of_service=excluded.out_of_service,base_rate=excluded.base_rate,min_rate=excluded.min_rate,max_rate=excluded.max_rate,updated_at=CURRENT_TIMESTAMP")
        .bind(hotel, room, effectiveDate, capacity, unavailable, base, minimum, maximum),
      managementAudit(db, hotel, actor.id, "INVENTORY_UPDATED", "room_type", room, { effectiveDate, capacity, unavailable, base, minimum, maximum })
    ]);
    return managementResponse({ room, effectiveDate });
  }
  if (kind === "revenue") {
    if (!validBusinessDate(body.date) || body.date >= data.today || !boundedInteger(body.amount, 0, 10000000000)) return managementError(400, "INVALID_INPUT");
    await managementWrite(db, db.prepare("INSERT INTO management_total_revenue (hotel_id,date,amount) VALUES (?,?,?) ON CONFLICT(hotel_id,date) DO UPDATE SET amount=excluded.amount,updated_at=CURRENT_TIMESTAMP").bind(hotel, body.date, body.amount),
      managementAudit(db, hotel, actor.id, "TOTAL_REVENUE_RECORDED", "daily_metric", body.date, { amount: body.amount }));
    return managementResponse({ date: body.date });
  }
  if (kind) return managementError(404, "NOT_FOUND");
  for (const [key, low, high] of [["stale_days",1,90],["occupancy_drop",1,100],["cancellation_increase",1,100],["high_demand",1,100]]) {
    if (!boundedInteger(body[key], low, high)) return managementError(400, "INVALID_INPUT");
  }
  if (body.revenue_target !== null && !boundedInteger(body.revenue_target, 0, 10000000000)) return managementError(400, "INVALID_INPUT");
  await managementWrite(db, db.prepare("INSERT INTO management_settings VALUES (?,?,?,?,?,?) ON CONFLICT(hotel_id) DO UPDATE SET revenue_target=excluded.revenue_target,stale_days=excluded.stale_days,occupancy_drop=excluded.occupancy_drop,cancellation_increase=excluded.cancellation_increase,high_demand=excluded.high_demand")
    .bind(hotel, body.revenue_target, body.stale_days, body.occupancy_drop, body.cancellation_increase, body.high_demand),
    managementAudit(db, hotel, actor.id, "ALERT_THRESHOLDS_UPDATED", "hotel", hotel, body));
  return managementResponse({ saved: true });
}

export function managementRoute(path, method) {
  const prefix = /^\/api\/v1\/hotels\/([a-z0-9-]{1,70})\/(.+)$/.exec(path);
  if (!prefix) return null;
  const parts = prefix[2].split("/");
  const [module, action, id, suffix] = parts;
  const keys = {
    "GET dashboard/summary": "dashboard.read", "GET dashboard/revenue": "revenue.read",
    "GET dashboard/occupancy": "dashboard.read", "GET dashboard/channels": "dashboard.read",
    "GET revenue/overview": "revenue.read", "GET revenue/calendar": "revenue.read",
    "GET revenue/forecasts": "revenue.read", "GET revenue/recommendations": "revenue.read",
    "GET reservations": "reservations.read", "GET reservations/calendar": "reservations.read",
    "GET reservations/export": "reports.export", "POST ai/chat": "ai.use", "GET ai/conversations": "ai.use",
    "GET alerts": "alerts.read", "GET alerts/unread-count": "alerts.read", "POST alerts/evaluate": "alerts.manage",
    "GET members": "staff.manage", "POST members/invitations": "staff.invite", "GET permissions": "roles.manage",
    "POST imports/reservations": "hotel.settings.manage", "GET settings": "hotel.settings.manage",
    "PATCH settings": "hotel.settings.manage", "POST settings/inventory": "hotel.settings.manage",
    "POST settings/revenue": "hotel.settings.manage", "GET settings/audit": "audit.read"
  };
  let permission = parts.length < 3 ? keys[method + " " + parts.join("/")] : null;
  if (parts.length === 2 && action) {
    if (!permission && module === "reservations" && validReservationId(action)) {
      permission = ({ GET: "reservations.read", PATCH: "reservations.update" })[method];
    } else if (module === "alerts" && method === "PATCH") permission = "alerts.manage";
    else if (module === "members" && method === "PATCH") permission = "staff.manage";
    else if (module === "imports" && method === "GET") permission = "hotel.settings.manage";
  }
  if (module === "ai" && action === "conversations" && id && !suffix && parts.length === 3 && method === "GET") permission = "ai.use";
  if (module === "revenue" && action === "recommendations" && id && suffix === "review" && parts.length === 4 && method === "POST") permission = "revenue.recommendations.review";
  return { hotel: prefix[1], module, action, id, permission };
}

async function reviewManagementPrice(request, db, context, actor, data, id) {
  const [room, date] = id.split("~");
  if (!validRoomCode(room) || !validBusinessDate(date) || date < data.today || date > shiftBusinessDate(data.today, 31)) return managementError(400, "INVALID_INPUT");
  const body = await managementBody(request);
  const decision = body?.decision;
  const reason = body?.reason === undefined ? "" : managementNotes(body.reason);
  if (!["ACCEPT", "REJECT", "OVERRIDE"].includes(decision) || reason === null) return managementError(400, "INVALID_INPUT");
  if (decision !== "REJECT" && !hasManagementAccess(context, "revenue.prices.update")) return managementError(403, "PERMISSION_DENIED", "Требуется право изменения цен.");
  const previous = data.decisions.find(row => row.id === id);
  if (previous) return previous.decision === decision && (decision !== "OVERRIDE" || previous.rate === body.price)
    ? managementResponse({ id, status: previous.decision, rate: previous.rate, internal: true })
    : managementError(409, "CONFLICT");
  const baseline = managementForecast(data, date, date, room).entries[0];
  const price = managementPrice(data, date, room, baseline);
  if (!price || price.id !== id) return managementError(409, "CONFLICT");
  if (decision === "ACCEPT" && (price.suggested === null || body.expected !== price.suggested)) return managementError(409, "CONFLICT");
  if (decision === "OVERRIDE" && (!reason || !boundedInteger(body.price, price.min, price.max))) return managementError(400, "INVALID_INPUT");
  if (decision === "REJECT" && price.suggested === null) return managementError(409, "CONFLICT");
  const rate = decision === "REJECT" ? null : decision === "ACCEPT" ? price.suggested : body.price;
  const hotel = context.hotelId;
  const result = await managementWrite(db,
    db.prepare("INSERT OR IGNORE INTO management_rate_decisions (hotel_id,id,room_type,date,decision,rate,reason,actor_user_id) VALUES (?,?,?,?,?,?,?,?)")
      .bind(hotel, id, room, date, decision, rate, reason, actor.id),
    managementAudit(db, hotel, actor.id, "INTERNAL_RATE_REVIEWED", "rate_decision", id, { decision, rate, previous: price.current, reason }));
  return result ? managementResponse({ id, status: decision, rate, internal: true }) : managementError(409, "CONFLICT");
}

async function managementReservationDetail(request, db, data, context, actor, id) {
  const hotel = context.hotelId;
  const record = db ? await db.prepare("SELECT * FROM management_reservations WHERE hotel_id=? AND id=?").bind(hotel, id).first()
    : data.reservations.find(row => row.id === id);
  if (!record) return managementError(404, "NOT_FOUND");
  if (request.method === "GET") {
    const history = db && hasManagementAccess(context, "audit.read") ? await managementRead(db,
      "SELECT action,created_at,metadata_json FROM audit_events WHERE hotel_id=? AND resource_type='reservation' AND resource_id=? ORDER BY created_at DESC LIMIT 40", hotel, id) : [];
    return managementResponse({ reservation: publicManagementReservation(record, context), history, transitions: reservationTransitions[record.status] || [] });
  }
  const body = await managementBody(request);
  if (!body || !MANAGEMENT_STATUSES.includes(body.status)) return managementError(400, "INVALID_INPUT");
  if (body.status === record.status) return managementResponse({ id, status: record.status });
  if (!reservationTransitions[record.status]?.includes(body.status)) return managementError(409, "CONFLICT");
  const result = await managementWrite(db,
    db.prepare("UPDATE management_reservations SET status=?,updated_at=CURRENT_TIMESTAMP WHERE hotel_id=? AND id=? AND status=?")
      .bind(body.status, hotel, id, record.status),
    managementAudit(db, hotel, actor.id, "RESERVATION_STATUS_CHANGED", "reservation", id, { from: record.status, to: body.status }));
  return result ? managementResponse({ id, status: body.status }) : managementError(409, "CONFLICT");
}

export async function handleManagement(request, url, env, context, actor, route) {
  const { module, action, id } = route;
  if (!route.permission) return managementError(404, "NOT_FOUND");
  if (!hasManagementAccess(context, route.permission) || (action === "export" && !hasManagementAccess(context, "reservations.read"))) {
    return managementError(403, "PERMISSION_DENIED", "Доступ к этим данным не разрешён.");
  }
  const db = env.DB;
  const isWrite = request.method !== "GET";
  if (!db && isWrite && !(module === "ai" && action === "chat")) return managementError(403, "DEMO_READ_ONLY");
  const hotel = context.hotelId;
  const today = businessDate();
  const query = url.searchParams;
  const window = managementWindow(query, today);
  if (!window) return managementError(400, "INVALID_PERIOD");
  if (module === "imports") return managementImport(request, db, context, actor, action, today);
  if (["members", "permissions"].includes(module)) return managementTeam(request, db, context, actor, module, action, query);
  if (module === "reservations" && action && !["calendar", "export"].includes(action) && db) {
    return managementReservationDetail(request, db, null, context, actor, action);
  }
  const data = await getManagementData(db, hotel, today, window);
  if (data.reservations.length > 10000 && db) return managementError(422, "DATA_LIMIT");
  const filters = { room: query.get("room") || "", channel: query.get("channel") || "" };
  if ((filters.room && !validRoomCode(filters.room)) || filters.channel.length > 100) return managementError(400, "INVALID_INPUT");
  const roomTypes = [...new Map(data.inventory.map(row => [row.room_type, { id: row.room_type, name: row.name }])).values()];
  const channels = [...new Set(data.reservations.map(row => row.source))].sort();
  const metadata = { today, period: window, currency: "KZT", timezone: "Asia/Almaty", demo: data.demo,
    freshAt: modelFreshness(data), rooms: roomTypes, channels };

  if (module === "ai") return managementCopilot(request, env, context, actor, window, data, filters, action, id);

  if (module === "reservations") {
    if (action === "calendar") {
      const days = managementDays(data, window.from, window.to, filters).map(({ date, available, outOfService, reserved, arrivals, departures }) =>
        ({ date, available, outOfService, reserved, arrivals, departures, free: available === null ? null : Math.max(0, available - reserved) }));
      return managementResponse({ ...metadata, days });
    }
    if (action && action !== "export") return managementReservationDetail(request, db, data, context, actor, action);
    const records = managementReservationFilter(data, window, query, hasManagementAccess(context, "reservations.guests.read"));
    if (!records) return managementError(400, "INVALID_INPUT");
    if (action === "export") {
      if (records.length > 5000) return managementError(422, "DATA_LIMIT");
      if (db) await db.prepare("INSERT INTO audit_events (id,actor_user_id,hotel_id,action,resource_type,metadata_json) VALUES (?,?,?,'RESERVATIONS_EXPORTED','reservation',?)")
        .bind(crypto.randomUUID(), actor.id, hotel, JSON.stringify({ count: records.length, from: window.from, to: window.to })).run();
      return new Response(managementCsv(records.map(row => publicManagementReservation(row, context))), {
        headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": 'attachment; filename="hotelx-reservations.csv"', "cache-control": "no-store" }
      });
    }
    const page = Number(query.get("page") || 1);
    const size = Number(query.get("size") || 15);
    if (!boundedInteger(page, 1, 1000) || !boundedInteger(size, 1, 100)) return managementError(400, "INVALID_INPUT");
    return managementResponse({ ...metadata, page, size, total: records.length,
      reservations: records.slice((page - 1) * size, page * size).map(row => publicManagementReservation(row, context)) });
  }

  if (module === "revenue") {
    if (action === "forecasts") {
      const horizon = Number(query.get("horizon") || 7);
      if (![7, 30].includes(horizon)) return managementError(400, "INVALID_INPUT");
      return managementResponse({ ...metadata, ...managementForecast(data, today, shiftBusinessDate(today, horizon - 1), filters.room) });
    }
    if (action === "overview") {
      const summary = managementSummary(data, window, filters);
      const categories = roomTypes.map(room => ({
        ...room, ...managementKpis(managementDays(data, window.from, window.to, { ...filters, room: room.id }), [])
      }));
      return managementResponse({ ...metadata, ...summary, categories });
    }
    if (isWrite) return reviewManagementPrice(request, db, context, actor, data, id);
    const selectedRoom = filters.room || roomTypes[0]?.id;
    const calendar = selectedRoom ? managementForecast(data, window.from, window.to, selectedRoom).entries.map(row => {
      if (row.date >= today) return managementPrice(data, row.date, selectedRoom, row);
      return managementPrice(data, row.date, selectedRoom, null);
    }).filter(Boolean) : [];
    return managementResponse({ ...metadata, calculatedAt: new Date().toISOString(), selectedRoom, calendar, decisions: data.decisions.filter(row =>
      !selectedRoom || row.room_type === selectedRoom).slice(0, 50) });
  }

  const summary = managementSummary(data, window, filters);
  const settings = db ? await db.prepare("SELECT * FROM management_settings WHERE hotel_id=?").bind(hotel).first() || defaultManagementSettings : defaultManagementSettings;
  if (module === "settings") return managementSettings(request, db, context, actor, action, data, settings);

  if (module === "dashboard") {
    const sources = managementChannels(data, window, filters);
    const insights = visibleManagementAlerts(managementAlerts(data, summary, settings, window), context);
    if (!hasManagementAccess(context, "revenue.read")) {
      redactManagementFinancials(summary);
      for (const source of sources) source.roomRevenue = null;
    }
    if (action === "revenue") return managementResponse({ ...metadata, days: summary.days, prior: summary.prior });
    if (action === "occupancy") {
      const operational = ({ date, available, outOfService, reserved, arrivals, departures, occupied, sold }) =>
        ({ date, available, outOfService, reserved, arrivals, departures, occupied, sold });
      return managementResponse({ ...metadata, now: operational(summary.now), days: summary.days.map(operational) });
    }
    if (action === "channels") return managementResponse({ ...metadata, sources });
    return managementResponse({ ...metadata, ...summary, sources, insights });
  }

  const scope = managementAlertSqlScope(context);
  const allAlerts = !db ? managementAlerts(data, summary, settings, window).map(alert => ({ ...alert, created_at: today + "T09:00:00+05:00" }))
    : await managementRead(db, "SELECT * FROM management_alerts WHERE hotel_id=? AND related IN (SELECT value FROM json_each(?)) ORDER BY created_at DESC LIMIT 100",
      hotel, JSON.stringify(scope));
  if (request.method === "GET") {
    const visible = visibleManagementAlerts(allAlerts, context);
    const unread = db ? (await db.prepare("SELECT count(*) AS count FROM management_alerts WHERE hotel_id=? AND status='UNREAD' AND related IN (SELECT value FROM json_each(?))")
      .bind(hotel, JSON.stringify(scope)).first()).count : visible.filter(row => row.status === "UNREAD").length;
    if (action === "unread-count") return managementResponse({ unread });
    const severity = query.get("severity");
    if (severity && !["CRITICAL", "WARNING", "INFO"].includes(severity)) return managementError(400, "INVALID_INPUT");
    return managementResponse({ alerts: visible.filter(row => !severity || row.severity === severity), unread, demo: data.demo });
  }
  if (action === "evaluate") {
    const standardWindow = managementWindow(new URLSearchParams(), today);
    const count = await db.prepare("SELECT count(*) AS count FROM management_imports WHERE hotel_id=? AND error_count>0 AND created_at>=date('now','-7 days')").bind(hotel).first();
    const alerts = visibleManagementAlerts(managementAlerts(data, managementSummary(data, standardWindow, {}), settings, standardWindow, count.count), context);
    const results = alerts.length ? await db.batch(alerts.map(alert => updateManagementAlertSql(db, hotel, alert, today))) : [];
    return managementResponse({ created: results.reduce((total, row) => total + row.meta.changes, 0) });
  }
  const previous = await db.prepare("SELECT id,status FROM management_alerts WHERE hotel_id=? AND id=? AND related IN (SELECT value FROM json_each(?))")
    .bind(hotel, action, JSON.stringify(scope)).first();
  const body = await managementBody(request);
  const note = body?.note === undefined ? "" : managementNotes(body.note);
  if (!previous) return managementError(404, "NOT_FOUND");
  if (!body || note === null || !Object.hasOwn({ UNREAD: 1, READ: 1, ACKNOWLEDGED: 1, RESOLVED: 1, DISMISSED: 1 }, body.status)) return managementError(400, "INVALID_INPUT");
  if (previous.status === body.status) return managementResponse({ id: action, status: body.status });
  if (!alertTransitions[previous.status]?.includes(body.status)) return managementError(409, "CONFLICT");
  const changed = await managementWrite(db,
    db.prepare("UPDATE management_alerts SET status=?,note=?,updated_at=CURRENT_TIMESTAMP WHERE hotel_id=? AND id=? AND status=?")
      .bind(body.status, note, hotel, action, previous.status),
    managementAudit(db, hotel, actor.id, "ALERT_STATUS_CHANGED", "alert", action, { status: body.status }));
  return changed ? managementResponse({ id: action, status: body.status }) : managementError(409, "CONFLICT");
}
