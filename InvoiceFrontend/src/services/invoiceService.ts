import type { Invoice, CreateInvoiceDto,UpdateInvoiceDto } from '../types/invoice';

const API_URL = 'http://localhost:3000/api/invoices'; 

export const invoiceService = {
  // create fonksiyonu
  async createInvoice(data: CreateInvoiceDto): Promise<Invoice> {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create invoice');
    }

    return response.json();
  },

//update fonksiyonu
async updateInvoice(id: string, data: UpdateInvoiceDto): Promise<Invoice> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to update invoice');
  }

  return response.json();
},
// Retrieve
async getAllInvoices(): Promise<Invoice[]> {
  const response = await fetch(API_URL, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch invoices');
  }

  return response.json();
},
// Retrieve by id
async getInvoiceById(id: string): Promise<Invoice> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch invoice');
  }

  return response.json();
},
// DELETE
async deleteInvoice(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error('Failed to delete invoice');
  }
},
};
