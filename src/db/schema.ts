import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgTable,
  serial,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

export const users = pgTable(
  "users",
  {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 80 }).notNull(),
    email: varchar("email", { length: 160 }).notNull(),
    passwordHash: varchar("password_hash", { length: 100 }).notNull(),
    isVerified: boolean("is_verified").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [uniqueIndex("users_email_uq").on(t.email)],
);

export const sessions = pgTable(
  "sessions",
  {
    tokenHash: varchar("token_hash", { length: 64 }).primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const expenses = pgTable(
  "expenses",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    amount: numeric("amount", { precision: 10, scale: 2 }).notNull(),
    category: varchar("category", { length: 30 }).notNull(),
    description: varchar("description", { length: 80 }).notNull().default(""),
    expenseDate: date("expense_date").notNull(),
    receiptPath: varchar("receipt_path", { length: 255 }),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    index("expenses_user_date_idx").on(t.userId, t.expenseDate),
    index("expenses_user_cat_idx").on(t.userId, t.category),
  ],
);

export const budgets = pgTable(
  "budgets",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    monthlyBudget: numeric("monthly_budget", { precision: 10, scale: 2 })
      .notNull()
      .default("8000.00"),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => [uniqueIndex("budgets_user_uq").on(t.userId)],
);

export const savingsGoals = pgTable(
  "savings_goals",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 80 }).notNull(),
    targetAmount: numeric("target_amount", { precision: 10, scale: 2 }).notNull(),
    savedAmount: numeric("saved_amount", { precision: 10, scale: 2 })
      .notNull()
      .default("0.00"),
    targetDate: date("target_date"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [index("goals_user_idx").on(t.userId)],
);

export const emailVerificationCodes = pgTable(
  "email_verification_codes",
  {
    id: serial("id").primaryKey(),
    userId: integer("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    purpose: varchar("purpose", { length: 20 }).notNull().default("verify"),
    codeHash: varchar("code_hash", { length: 100 }).notNull(),
    attempts: integer("attempts").notNull().default(0),
    expiresAt: timestamp("expires_at").notNull(),
    lastSentAt: timestamp("last_sent_at").notNull().defaultNow(),
    consumedAt: timestamp("consumed_at"),
  },
  (t) => [index("evc_user_purpose_idx").on(t.userId, t.purpose)],
);
