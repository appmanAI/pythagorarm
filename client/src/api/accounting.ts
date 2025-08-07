import api from './api';

export interface Transaction {
  _id: string;
  date: string;
  type: 'income' | 'expense';
  category: string;
  description: string;
  amount: number;
  propertyId?: string;
  propertyAddress?: string;
  tenantId?: string;
  tenantName?: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface Invoice {
  _id: string;
  tenantId: string;
  tenantName: string;
  propertyId: string;
  propertyAddress: string;
  amount: number;
  dueDate: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  items: Array<{
    description: string;
    amount: number;
  }>;
  createdDate: string;
}

// Description: Get all transactions
// Endpoint: GET /api/accounting/transactions
// Request: {}
// Response: { transactions: Transaction[] }
export const getTransactions = () => {
  console.log("Fetching transactions from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        transactions: [
          {
            _id: '1',
            date: '2024-01-01',
            type: 'income',
            category: 'Rent',
            description: 'Monthly rent payment',
            amount: 1200,
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            tenantId: 'tenant1',
            tenantName: 'Emily Rodriguez',
            status: 'completed'
          },
          {
            _id: '2',
            date: '2024-01-05',
            type: 'expense',
            category: 'Maintenance',
            description: 'Plumbing repair',
            amount: 150,
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            status: 'completed'
          },
          {
            _id: '3',
            date: '2024-01-10',
            type: 'expense',
            category: 'Insurance',
            description: 'Property insurance premium',
            amount: 300,
            status: 'completed'
          }
        ]
      });
    }, 500);
  });
};

// Description: Get all invoices
// Endpoint: GET /api/accounting/invoices
// Request: {}
// Response: { invoices: Invoice[] }
export const getInvoices = () => {
  console.log("Fetching invoices from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        invoices: [
          {
            _id: '1',
            tenantId: 'tenant1',
            tenantName: 'Emily Rodriguez',
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            amount: 1200,
            dueDate: '2024-02-01',
            status: 'sent',
            items: [
              {
                description: 'Monthly Rent - February 2024',
                amount: 1200
              }
            ],
            createdDate: '2024-01-25'
          },
          {
            _id: '2',
            tenantId: 'tenant2',
            tenantName: 'David Kim',
            propertyId: '2',
            propertyAddress: '456 Oak Avenue',
            amount: 1800,
            dueDate: '2024-02-01',
            status: 'draft',
            items: [
              {
                description: 'Monthly Rent - February 2024',
                amount: 1800
              }
            ],
            createdDate: '2024-01-25'
          }
        ]
      });
    }, 500);
  });
};