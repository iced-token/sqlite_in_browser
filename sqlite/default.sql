-- Enable foreign key support
PRAGMA foreign_keys = ON;

-- =========================
-- Tables
-- =========================

CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- =========================
-- Bulk Inserts
-- =========================

-- Users
INSERT INTO users (email, name, created_at) VALUES
    ('alice@example.com', 'Alice', '2025-01-01 10:00:00'),
    ('bob@example.com',   'Bob',   '2025-01-02 11:00:00'),
    ('carol@example.com', 'Carol', '2025-01-03 12:00:00');

-- Items
INSERT INTO items (user_id, title, description, created_at, updated_at) VALUES
    (1, 'First Item',  'Alice’s first item',  '2025-01-04 09:00:00', NULL),
    (1, 'Second Item', 'Another item by Alice','2025-01-05 09:30:00', NULL),
    (2, 'Bob Item',    'Bob’s only item',     '2025-01-06 14:00:00', NULL),
    (3, 'Carol Item',  'Carol’s project',     '2025-01-07 16:45:00', NULL);
