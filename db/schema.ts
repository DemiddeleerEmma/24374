import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const annoncesTable = pgTable("annonces", {
  id: serial().primaryKey(),
  title: text().notNull(),
  content: text().notNull(),
  price: integer().notNull(),
  date: timestamp({ mode: "string" }).notNull().defaultNow(),
});
