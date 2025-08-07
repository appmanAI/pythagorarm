import api from './api';

export interface Lease {
  _id: string;
  propertyId: string;
  propertyAddress: string;
  tenantId: string;
  tenantName: string;
  tenantEmail: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  deposit: number;
  status: 'draft' | 'active' | 'expired' | 'terminated';
  signedDate?: string;
  documents: Array<{
    type: string;
    filename: string;
    uploadDate: string;
  }>;
  terms: {
    petPolicy: string;
    smokingPolicy: string;
    maintenanceResponsibility: string;
  };
}

// Description: Get all leases
// Endpoint: GET /api/leases
// Request: {}
// Response: { leases: Lease[] }
export const getLeases = () => {
  console.log("Fetching leases from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        leases: [
          {
            _id: '1',
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            tenantId: 'tenant1',
            tenantName: 'Emily Rodriguez',
            tenantEmail: 'emily@email.com',
            startDate: '2024-02-01',
            endDate: '2025-01-31',
            monthlyRent: 1200,
            deposit: 1200,
            status: 'active',
            signedDate: '2024-01-20',
            documents: [
              {
                type: 'Lease Agreement',
                filename: 'lease_agreement.pdf',
                uploadDate: '2024-01-20'
              }
            ],
            terms: {
              petPolicy: 'No pets allowed',
              smokingPolicy: 'No smoking',
              maintenanceResponsibility: 'Tenant responsible for minor repairs'
            }
          },
          {
            _id: '2',
            propertyId: '2',
            propertyAddress: '456 Oak Avenue',
            tenantId: 'tenant2',
            tenantName: 'David Kim',
            tenantEmail: 'david@email.com',
            startDate: '2024-03-01',
            endDate: '2025-02-28',
            monthlyRent: 1800,
            deposit: 1800,
            status: 'draft',
            documents: [],
            terms: {
              petPolicy: 'Cats allowed with deposit',
              smokingPolicy: 'No smoking',
              maintenanceResponsibility: 'Landlord responsible for all repairs'
            }
          }
        ]
      });
    }, 500);
  });
};

// Description: Create new lease
// Endpoint: POST /api/leases
// Request: { propertyId: string, tenantId: string, startDate: string, endDate: string, monthlyRent: number, deposit: number, terms: object }
// Response: { success: boolean, lease: Lease }
export const createLease = (data: Partial<Lease>) => {
  console.log("Creating new lease:", data);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        lease: {
          _id: Date.now().toString(),
          ...data,
          status: 'draft',
          documents: []
        }
      });
    }, 500);
  });
};