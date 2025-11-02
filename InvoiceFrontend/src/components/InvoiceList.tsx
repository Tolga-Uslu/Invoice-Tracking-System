import { useState, useEffect } from 'react';
import { invoiceService } from '../services/invoiceService';
import type { Invoice } from '../types/invoice';

interface InvoiceListProps {
  onEdit: (invoice: Invoice) => void;
}

export default function InvoiceList({ onEdit }: InvoiceListProps) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const fetchInvoices = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await invoiceService.getAllInvoices();
      setInvoices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load invoices');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this invoice?')) {
      return;
    }

    try {
      await invoiceService.deleteInvoice(id);
      setInvoices(invoices.filter((inv) => inv.id !== id));
      alert('Invoice deleted successfully!');
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to delete invoice');
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="ml-4 text-lg text-gray-600 font-medium">Loading invoices...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl">
        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-lg">
          <div className="flex items-center">
            <span className="text-2xl mr-3">⚠️</span>
            <p className="font-medium">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="max-w-6xl mx-auto mt-10 bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-8 py-6">
          <h2 className="text-3xl font-bold text-white">All Invoices</h2>
          <p className="text-blue-100 mt-1">Manage and track your invoices</p>
        </div>

        {/* Content */}
        <div className="p-8">
          {invoices.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📋</div>
              <p className="text-xl text-gray-500 font-medium">No invoices found</p>
              <p className="text-gray-400 mt-2">Create your first invoice to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {invoices.map((invoice) => (
                <div
                  key={invoice.id}
                  className="border-2 border-gray-100 rounded-xl p-6 hover:border-blue-200 hover:shadow-lg transition-all duration-200 bg-gradient-to-r from-white to-gray-50"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                          Invoice
                        </span>
                        <span className="text-xs text-gray-400 font-mono">{invoice.id}</span>
                      </div>
                      
                      <div>
                        <p className="text-2xl font-bold text-gray-800">
                          Customer #{invoice.customerNo}
                        </p>
                        <p className="text-gray-600 mt-2 leading-relaxed">{invoice.description}</p>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-500">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        Created: {new Date(invoice.createdAt).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                    
                    {/* BUTTONS */}
                    <div className="ml-6 flex gap-2">
                      <button
                        onClick={() => setSelectedInvoice(invoice)}
                        className="bg-gradient-to-r from-green-500 to-green-600 text-white px-5 py-2.5 rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-md hover:shadow-lg font-medium"
                      >
                         View
                      </button>
                      <button
                        onClick={() => onEdit(invoice)}
                        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-5 py-2.5 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg font-medium"
                      >
                         Edit
                      </button>
                      <button
                        onClick={() => handleDelete(invoice.id)}
                        className="bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-2.5 rounded-lg hover:from-red-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg font-medium"
                      >
                         Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* MODERN MODAL */}
      {selectedInvoice && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedInvoice(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full transform transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-2xl px-6 py-4">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-bold">Invoice Details</h3>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-full w-8 h-8 flex items-center justify-center transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-5">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Invoice ID</p>
                <p className="font-mono text-sm text-gray-800 break-all">{selectedInvoice.id}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">Customer Number</p>
                  <p className="text-2xl font-bold text-blue-700">#{selectedInvoice.customerNo}</p>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide mb-2">Created At</p>
                  <p className="text-sm font-semibold text-green-700">
                    {new Date(selectedInvoice.createdAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    {new Date(selectedInvoice.createdAt).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Description</p>
                <p className="text-gray-700 leading-relaxed">{selectedInvoice.description}</p>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 rounded-b-2xl px-6 py-4 flex justify-end">
              <button
                onClick={() => setSelectedInvoice(null)}
                className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}