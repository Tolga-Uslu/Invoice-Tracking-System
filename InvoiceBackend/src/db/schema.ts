import { pgTable, uuid, timestamp, varchar, text } from 'drizzle-orm/pg-core';

export const invoicesTable = pgTable('invoices', {
  id: uuid('id').defaultRandom().primaryKey(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  customerNo: varchar('customer_no', { length: 255 }).notNull(),
  description: text('description').notNull(),
});