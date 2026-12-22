CREATE INDEX hotel_memberships_active_user ON hotel_memberships(user_id, status, hotel_id);

CREATE TABLE management_settings (
  hotel_id TEXT PRIMARY KEY REFERENCES hotels(id),
  revenue_target INTEGER CHECK(revenue_target >= 0),
  stale_days INTEGER NOT NULL DEFAULT 7 CHECK(stale_days BETWEEN 1 AND 90),
  occupancy_drop INTEGER NOT NULL DEFAULT 15 CHECK(occupancy_drop BETWEEN 1 AND 100),
  cancellation_increase INTEGER NOT NULL DEFAULT 10 CHECK(cancellation_increase BETWEEN 1 AND 100),
  high_demand INTEGER NOT NULL DEFAULT 85 CHECK(high_demand BETWEEN 1 AND 100)
);

CREATE TABLE management_room_types (
  hotel_id TEXT NOT NULL REFERENCES hotels(id),
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  PRIMARY KEY(hotel_id, code)
);

CREATE TABLE management_inventory (
  hotel_id TEXT NOT NULL,
  room_type TEXT NOT NULL,
  effective_date TEXT NOT NULL,
  capacity INTEGER NOT NULL CHECK(capacity > 0),
  out_of_service INTEGER NOT NULL CHECK(out_of_service BETWEEN 0 AND capacity),
  base_rate INTEGER NOT NULL CHECK(base_rate > 0),
  min_rate INTEGER NOT NULL CHECK(min_rate > 0),
  max_rate INTEGER NOT NULL CHECK(max_rate >= min_rate),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(hotel_id, room_type, effective_date),
  FOREIGN KEY(hotel_id, room_type) REFERENCES management_room_types(hotel_id, code)
);

CREATE TABLE management_imports (
  hotel_id TEXT NOT NULL REFERENCES hotels(id),
  id TEXT NOT NULL,
  actor_user_id TEXT NOT NULL REFERENCES users(id),
  source TEXT NOT NULL DEFAULT 'CSV',
  status TEXT NOT NULL CHECK(status IN ('VALIDATED', 'IMPORTED')),
  rows_json TEXT,
  imported_count INTEGER NOT NULL,
  error_count INTEGER NOT NULL,
  duplicate_count INTEGER NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(hotel_id, id)
);

CREATE TABLE management_reservations (
  hotel_id TEXT NOT NULL,
  id TEXT NOT NULL,
  room_type TEXT NOT NULL,
  room_number TEXT,
  guest_name TEXT,
  check_in TEXT NOT NULL,
  check_out TEXT NOT NULL CHECK(check_out > check_in),
  status TEXT NOT NULL CHECK(status IN ('PENDING','CONFIRMED','CHECKED_IN','CHECKED_OUT','CANCELED','NO_SHOW')),
  source TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK(amount >= 0),
  tax INTEGER NOT NULL CHECK(tax BETWEEN 0 AND amount),
  refund INTEGER NOT NULL CHECK(refund BETWEEN 0 AND amount - tax),
  currency TEXT NOT NULL CHECK(currency = 'KZT'),
  payment_status TEXT NOT NULL CHECK(payment_status IN ('UNKNOWN','UNPAID','PARTIAL','PAID','REFUNDED')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  import_id TEXT NOT NULL,
  PRIMARY KEY(hotel_id, id),
  FOREIGN KEY(hotel_id, room_type) REFERENCES management_room_types(hotel_id, code),
  FOREIGN KEY(hotel_id, import_id) REFERENCES management_imports(hotel_id, id)
);
CREATE INDEX management_reservation_dates ON management_reservations(hotel_id, check_out, check_in);
CREATE INDEX management_reservation_created ON management_reservations(hotel_id, created_at);

CREATE TABLE management_total_revenue (
  hotel_id TEXT NOT NULL REFERENCES hotels(id),
  date TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK(amount >= 0),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(hotel_id, date)
);

CREATE TABLE management_rate_decisions (
  hotel_id TEXT NOT NULL,
  id TEXT NOT NULL,
  room_type TEXT NOT NULL,
  date TEXT NOT NULL,
  decision TEXT NOT NULL CHECK(decision IN ('ACCEPT','REJECT','OVERRIDE')),
  rate INTEGER,
  reason TEXT,
  actor_user_id TEXT NOT NULL REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(hotel_id, id),
  FOREIGN KEY(hotel_id, room_type) REFERENCES management_room_types(hotel_id, code)
);
CREATE INDEX management_rates_calendar ON management_rate_decisions(hotel_id, date, room_type, created_at);

CREATE TABLE management_alerts (
  hotel_id TEXT NOT NULL REFERENCES hotels(id),
  id TEXT NOT NULL,
  type TEXT NOT NULL,
  severity TEXT NOT NULL CHECK(severity IN ('CRITICAL','WARNING','INFO')),
  related TEXT NOT NULL,
  value REAL,
  reference_value REAL,
  status TEXT NOT NULL DEFAULT 'UNREAD' CHECK(status IN ('UNREAD','READ','ACKNOWLEDGED','RESOLVED','DISMISSED')),
  note TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(hotel_id, id)
);
CREATE INDEX management_alerts_status ON management_alerts(hotel_id, status, created_at);

CREATE TABLE management_chat (
  hotel_id TEXT NOT NULL REFERENCES hotels(id),
  user_id TEXT NOT NULL REFERENCES users(id),
  conversation TEXT NOT NULL,
  id TEXT NOT NULL,
  question TEXT NOT NULL,
  answer_json TEXT NOT NULL,
  permission TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(hotel_id, user_id, conversation, id)
);
CREATE INDEX management_chat_limit ON management_chat(hotel_id, user_id, created_at);

CREATE TABLE management_invitations (
  hotel_id TEXT NOT NULL REFERENCES hotels(id),
  email TEXT NOT NULL COLLATE NOCASE,
  role TEXT NOT NULL CHECK(role IN ('GENERAL_MANAGER','VIEWER')),
  invited_by TEXT NOT NULL REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY(hotel_id, email)
);

CREATE TABLE management_coverage (
  hotel_id TEXT NOT NULL REFERENCES hotels(id),
  import_id TEXT NOT NULL,
  first_date TEXT NOT NULL,
  last_date TEXT NOT NULL CHECK(last_date >= first_date),
  PRIMARY KEY(hotel_id, import_id),
  FOREIGN KEY(hotel_id, import_id) REFERENCES management_imports(hotel_id, id)
);
