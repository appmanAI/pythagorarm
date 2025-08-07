import api from './api';

export interface Tenant {
  _id: string;
  name: string;
  email: string;
  phone: string;
  currentProperty?: {
    _id: string;
    address: string;
    rent: number;
  };
  leaseStart?: string;
  leaseEnd?: string;
  status: 'active' | 'inactive' | 'pending';
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  paymentHistory: Array<{
    date: string;
    amount: number;
    status: 'paid' | 'pending' | 'overdue';
  }>;
}

// Description: Get all tenants
// Endpoint: GET /api/tenants
// Request: {}
// Response: { tenants: Tenant[] }
export const getTenants = () => {
  console.log("Fetching tenants from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        tenants: [
          {
            _id: '1',
            name: 'Emily Rodriguez',
            email: 'emily@email.com',
            phone: '(555) 123-4567',
            currentProperty: {
              _id: '1',
              address: '123 Main St, Apt 4B',
              rent: 1200
            },
            leaseStart: '2024-02-01',
            leaseEnd: '2025-01-31',
            status: 'active',
            emergencyContact: {
              name: 'Carlos Rodriguez',
              phone: '(555) 987-6543',
              relationship: 'Brother'
            },
            paymentHistory: [
              {
                date: '2024-01-01',
                amount: 1200,
                status: 'paid'
              },
              {
                date: '2024-02-01',
                amount: 1200,
                status: 'paid'
              }
            ]
          },
          {
            _id: '2',
            name: 'David Kim',
            email: 'david@email.com',
            phone: '(555) 234-5678',
            status: 'pending',
            emergencyContact: {
              name: 'Sarah Kim',
              phone: '(555) 876-5432',
              relationship: 'Sister'
            },
            paymentHistory: []
          }
        ]
      });
    }, 500);
  });
};