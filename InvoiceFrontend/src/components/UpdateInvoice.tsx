import { useState, type FormEvent } from 'react';
import { invoiceService } from '../services/invoiceService';
import type { UpdateInvoiceDto } from '../types/invoice';

interface UpdateInvoiceProps {
  invoiceId: string;
  currentCustomerNo: number;
  currentDescription: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function UpdateInvoice({
  invoiceId,
  currentCustomerNo,
  currentDescription,
  onSuccess,
  onCancel,
}: UpdateInvoiceProps) {
  const [formData, setFormData] = useState<UpdateInvoiceDto>({
    customerNo: currentCustomerNo,
    description: currentDescription,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await invoiceService.updateInvoice(invoiceId, formData);
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Update Invoice</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="customerNo" className="block text-sm font-medium text-gray-700 mb-1">
            Customer Number
          </label>
          <input
            type="number"
            id="customerNo"
            value={formData.customerNo || ''}
            onChange={(e) =>
              setFormData({ ...formData, customerNo: parseInt(e.target.value) || 0 })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
            min="1"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description || ''}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
            required
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Updating...' : 'Update Invoice'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-500 text-white py-2 px-4 rounded-md hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}