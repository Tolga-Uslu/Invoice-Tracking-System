import { useState, useEffect } from 'react';
import { invoiceService } from '../services/invoiceService';
import type { Invoice } from '../types/invoice';

interface InvoiceDetailProps {
  invoiceId: string;
  onBack: () => void;
}

export default function InvoiceDetail({ invoiceId, onBack }: InvoiceDetailProps) {
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInvoice = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await invoiceService.getInvoiceById(invoiceId);
        setInvoice(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load invoice');
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();
  }, [invoiceId]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
        <p className="text-center text-gray-600">Loading invoice...</p>
      </div>
    );
  }

  if (error || !invoice) {
    return (
      <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
        <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded mb-4">
          {error || 'Invoice not found'}
        </div>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600"
        >
          Back to List
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Invoice Details</h2>

      <div className="space-y-4">
        <div className="border-b pb-3">
          <p className="text-sm text-gray-500 mb-1">Invoice ID</p>
          <p className="font-mono text-gray-800">{invoice.id}</p>
        </div>

        <div className="border-b pb-3">
          <p className="text-sm text-gray-500 mb-1">Customer Number</p>
          <p className="text-xl font-semibold text-gray-800">#{invoice.customerNo}</p>
        </div>

        <div className="border-b pb-3">
          <p className="text-sm text-gray-500 mb-1">Description</p>
          <p className="text-gray-700">{invoice.description}</p>
        </div>

        <div className="border-b pb-3">
          <p className="text-sm text-gray-500 mb-1">Created At</p>
          <p className="text-gray-700">{new Date(invoice.createdAt).toLocaleString()}</p>
        </div>
      </div>

      <button
        onClick={onBack}
        className="mt-6 w-full bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
      >
        Back to List
      </button>
    </div>
  );
}