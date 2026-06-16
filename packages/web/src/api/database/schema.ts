import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export * from "./auth-schema";

/**
 * Extra app data: trial tracking + profile + simple goals saved from dashboard.
 */
export const userProfile = sqliteTable("user_profile", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  trialStartedAt: integer("trial_started_at", { mode: "timestamp_ms" }).notNull(),
  monthlyGoal: integer("monthly_goal").notNull().default(2000),
  focusProduct: text("focus_product"),
  // profile fields
  avatarUrl: text("avatar_url"),
  phone: text("phone"),
  bankName: text("bank_name"),
  bankAgency: text("bank_agency"),
  bankAccount: text("bank_account"),
  pixKey: text("pix_key"),
  theme: text("theme").notNull().default("dark"), // dark | light | auto
  plan: text("plan").notNull().default("free"), // free | pro
  trialEmailSent: integer("trial_email_sent", { mode: "boolean" }).notNull().default(false),
  trialReminderSent: integer("trial_reminder_sent", { mode: "boolean" }).notNull().default(false),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

/** User-managed sales records (starts empty, the user adds them). */
export const sale = sqliteTable("sale", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  product: text("product").notNull(),
  value: integer("value").notNull(),
  date: text("date").notNull(),
  platform: text("platform").notNull(),
  status: text("status").notNull().default("Aprovada"),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

/** Blueprints the user created in the creation studio. */
export const savedProduct = sqliteTable("saved_product", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  productSlug: text("product_slug"),
  theme: text("theme").notNull(),
  audience: text("audience"),
  data: text("data").notNull(), // JSON blueprint
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});

/** One-time codes for verified password changes. */
export const passwordOtp = sqliteTable("password_otp", {
  id: text("id").primaryKey(),
  userId: text("user_id").notNull(),
  email: text("email").notNull(),
  code: text("code").notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull(),
});
