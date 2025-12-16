import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, serial, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const clients = pgTable("clients", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  status: text("status").notNull().default("New"),
  ltv: decimal("ltv", { precision: 10, scale: 2 }).notNull().default("0"),
  lastPurchase: text("last_purchase"),
  initials: text("initials").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const quotations = pgTable("quotations", {
  id: serial("id").primaryKey(),
  quotationId: text("quotation_id").notNull().unique(),
  clientId: integer("client_id").references(() => clients.id),
  clientName: text("client_name").notNull(),
  route: text("route").notNull(),
  dates: text("dates").notNull(),
  pax: text("pax").notNull(),
  price: text("price").notNull(),
  profit: text("profit").notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const alerts = pgTable("alerts", {
  id: serial("id").primaryKey(),
  route: text("route").notNull(),
  target: text("target").notNull(),
  status: boolean("status").notNull().default(true),
  hits: integer("hits").notNull().default(0),
  lastHit: text("last_hit"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const agencySettings = pgTable("agency_settings", {
  id: serial("id").primaryKey(),
  agencyName: text("agency_name").notNull(),
  whatsapp: text("whatsapp").notNull(),
  email: text("email").notNull(),
  website: text("website"),
  markupPercent: decimal("markup_percent", { precision: 5, scale: 2 }).notNull().default("30"),
  serviceFee: decimal("service_fee", { precision: 10, scale: 2 }).notNull().default("150"),
  dollarBuffer: decimal("dollar_buffer", { precision: 5, scale: 2 }).notNull().default("0.15"),
  smilesCpm: decimal("smiles_cpm", { precision: 5, scale: 2 }).notNull().default("14.50"),
  latamCpm: decimal("latam_cpm", { precision: 5, scale: 2 }).notNull().default("23.00"),
  tudoazulCpm: decimal("tudoazul_cpm", { precision: 5, scale: 2 }).notNull().default("16.80"),
});

// Relations
export const clientsRelations = relations(clients, ({ many }) => ({
  quotations: many(quotations),
}));

export const quotationsRelations = relations(quotations, ({ one }) => ({
  client: one(clients, {
    fields: [quotations.clientId],
    references: [clients.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertClientSchema = createInsertSchema(clients).omit({
  id: true,
  createdAt: true,
});

export const insertQuotationSchema = createInsertSchema(quotations).omit({
  id: true,
  createdAt: true,
});

export const insertAlertSchema = createInsertSchema(alerts).omit({
  id: true,
  createdAt: true,
  hits: true,
  lastHit: true,
});

export const insertAgencySettingsSchema = createInsertSchema(agencySettings).omit({
  id: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertClient = z.infer<typeof insertClientSchema>;
export type Client = typeof clients.$inferSelect;

export type InsertQuotation = z.infer<typeof insertQuotationSchema>;
export type Quotation = typeof quotations.$inferSelect;

export type InsertAlert = z.infer<typeof insertAlertSchema>;
export type Alert = typeof alerts.$inferSelect;

export type InsertAgencySettings = z.infer<typeof insertAgencySettingsSchema>;
export type AgencySettings = typeof agencySettings.$inferSelect;
