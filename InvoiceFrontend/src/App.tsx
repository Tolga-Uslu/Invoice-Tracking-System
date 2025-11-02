import { useState, useCallback } from 'react';
import CreateInvoice from './components/CreateInvoice';
import UpdateInvoice from './components/UpdateInvoice';
import InvoiceList from './components/InvoiceList';
import type { Invoice } from './types/invoice';

function App() {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [key, setKey] = useState(0);

  const handleInvoiceCreated = useCallback(() => {
    setKey(prev => prev + 1);
  }, []);

  const handleInvoiceUpdated = useCallback(() => {
    setSelectedInvoice(null);
    setKey(prev => prev + 1);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      {!selectedInvoice ? (
        <div>
          <CreateInvoice onSuccess={handleInvoiceCreated} />
          <InvoiceList 
            key={key}
            onEdit={(invoice) => setSelectedInvoice(invoice)} 
          />
        </div>
      ) : (
        <UpdateInvoice
          invoiceId={selectedInvoice.id}
          currentCustomerNo={selectedInvoice.customerNo}
          currentDescription={selectedInvoice.description}
          onSuccess={handleInvoiceUpdated}
          onCancel={() => setSelectedInvoice(null)}
        />
      )}
    </div>
  );
}

export default App;