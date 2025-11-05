# Invoice Tracking System

A simple app to manage invoices. Add, view, edit, and delete invoices easily.

## What It Does

You can create invoices, see them in a list, view details, edit them, or delete them. That's it!

## Built With

**Backend:** TypeScript, Hono, PostgreSQL  
**Frontend:** React, TailwindCSS

## Setup

### What You Need

- Node.js installed
- PostgreSQL installed

### 1. Download the Project
```bash
git clone https://github.com/yourusername/Invoice-Tracking-System.git
cd Invoice-Tracking-System
```

### 2. Setup Database

Open pgAdmin and create a database called `invoice_tracking`

### 3. Setup Backend
```bash
cd InvoiceBackend
npm install
```

Create a `.env` file:
```
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/invoice_tracking
PORT=3000
```

Run these:
```bash
npm run db:generate
npm run db:migrate
npm run dev
```

### 4. Setup Frontend

Open a new terminal:
```bash
cd InvoiceFrontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser!

## How to Use

1. Fill the form and click "Create Invoice"
2. Click "View" to see details
3. Click "Edit" to change it
4. Click "Delete" to remove it

## Problems?

**Backend won't start?**
- Check if PostgreSQL is running
- Check your password in `.env`

**Can't see invoices?**
- Make sure backend is running
- Check http://localhost:3000/api/invoices

## Project Structure
```
InvoiceBackend/    # Server stuff
InvoiceFrontend/   # React app
```

That's it! Simple invoice tracker.
