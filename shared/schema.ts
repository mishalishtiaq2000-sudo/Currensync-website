import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const currencies = pgTable("currencies", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  country: text("country").notNull(),
  currency: text("currency").notNull(),
  code: varchar("code", { length: 3 }).notNull(),
  symbol: text("symbol").notNull(),
  rate: real("rate").notNull(),
  flag: varchar("flag", { length: 10 }).notNull(),
  description: text("description"),
});

export const countries = pgTable("countries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  capital: text("capital").notNull(),
  population: text("population").notNull(),
  area: text("area").notNull(),
  currency: text("currency").notNull(),
  code: varchar("code", { length: 3 }).notNull(),
  flag: varchar("flag", { length: 10 }).notNull(),
});

export const insertCurrencySchema = createInsertSchema(currencies).omit({
  id: true,
});

export const insertCountrySchema = createInsertSchema(countries).omit({
  id: true,
});

export type InsertCurrency = z.infer<typeof insertCurrencySchema>;
export type Currency = typeof currencies.$inferSelect;

export type InsertCountry = z.infer<typeof insertCountrySchema>;
export type Country = typeof countries.$inferSelect;
