import 'dotenv/config';
import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import { invoicesTable } from './db/schema';

const app = new Hono();
const db = drizzle(process.env.DATABASE_URL!);

// CORS middleware
app.use('/*', cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

// GET all invoices
app.get('/api/invoices', async (c) => {
  const invoices = await db.select().from(invoicesTable);
  return c.json(invoices);
});

// GET invoice by ID
app.get('/api/invoices/:id', async (c) => {
  const id = c.req.param('id');
  const invoice = await db.select().from(invoicesTable).where(eq(invoicesTable.id, id));
  
  if (invoice.length === 0) {
    return c.json({ error: 'Invoice not found' }, 404);
  }
  
  return c.json(invoice[0]);
});

// POST create invoice
app.post('/api/invoices', async (c) => {
  const body = await c.req.json();
  const newInvoice = await db.insert(invoicesTable).values({
    customerNo: body.customerNo,
    description: body.description,
  }).returning();
  
  return c.json(newInvoice[0], 201);
});

// PUT update invoice
app.put('/api/invoices/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  
  const updated = await db.update(invoicesTable)
    .set({
      customerNo: body.customerNo,
      description: body.description,
    })
    .where(eq(invoicesTable.id, id))
    .returning();
  
  if (updated.length === 0) {
    return c.json({ error: 'Invoice not found' }, 404);
  }
  
  return c.json(updated[0]);
});

// DELETE invoice
app.delete('/api/invoices/:id', async (c) => {
  const id = c.req.param('id');
  
  const deleted = await db.delete(invoicesTable)
    .where(eq(invoicesTable.id, id))
    .returning();
  
  if (deleted.length === 0) {
    return c.json({ error: 'Invoice not found' }, 404);
  }
  
  return c.json({ message: 'Invoice deleted successfully' });
});

const port = Number(process.env.PORT) || 3000;

serve({
  fetch: app.fetch,
  port: port,
});

console.log(`Server is running on http://localhost:${port}`);