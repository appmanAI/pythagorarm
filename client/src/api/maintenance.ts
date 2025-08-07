import api from './api';

export interface MaintenanceRequest {
  _id: string;
  propertyId: string;
  propertyAddress: string;
  tenantId: string;
  tenantName: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  category: 'plumbing' | 'electrical' | 'hvac' | 'appliance' | 'other';
  submittedDate: string;
  scheduledDate?: string;
  completedDate?: string;
  assignedTo?: string;
  cost?: number;
  photos: string[];
  notes: string;
}

// Description: Get all maintenance requests
// Endpoint: GET /api/maintenance
// Request: {}
// Response: { requests: MaintenanceRequest[] }
export const getMaintenanceRequests = () => {
  console.log("Fetching maintenance requests from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        requests: [
          {
            _id: '1',
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            tenantId: 'tenant1',
            tenantName: 'Emily Rodriguez',
            title: 'Leaky Faucet in Kitchen',
            description: 'The kitchen faucet has been dripping constantly for the past week.',
            priority: 'medium',
            status: 'open',
            category: 'plumbing',
            submittedDate: '2024-01-15',
            photos: ['/api/placeholder/300/200'],
            notes: ''
          },
          {
            _id: '2',
            propertyId: '2',
            propertyAddress: '456 Oak Avenue',
            tenantId: 'tenant2',
            tenantName: 'David Kim',
            title: 'Heating Not Working',
            description: 'The heating system is not turning on despite adjusting the thermostat.',
            priority: 'high',
            status: 'in_progress',
            category: 'hvac',
            submittedDate: '2024-01-12',
            scheduledDate: '2024-01-16',
            assignedTo: 'Mike Johnson - HVAC Tech',
            photos: [],
            notes: 'Scheduled for repair on Tuesday'
          },
          {
            _id: '3',
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            tenantId: 'tenant1',
            tenantName: 'Emily Rodriguez',
            title: 'Broken Light Switch',
            description: 'Light switch in bedroom is not working properly.',
            priority: 'low',
            status: 'completed',
            category: 'electrical',
            submittedDate: '2024-01-08',
            completedDate: '2024-01-10',
            assignedTo: 'Tom Wilson - Electrician',
            cost: 75,
            photos: [],
            notes: 'Replaced faulty switch'
          }
        ]
      });
    }, 500);
  });
};

// Description: Create new maintenance request
// Endpoint: POST /api/maintenance
// Request: { propertyId: string, title: string, description: string, priority: string, category: string }
// Response: { success: boolean, request: MaintenanceRequest }
export const createMaintenanceRequest = (data: Partial<MaintenanceRequest>) => {
  console.log("Creating new maintenance request:", data);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        request: {
          _id: Date.now().toString(),
          ...data,
          status: 'open',
          submittedDate: new Date().toISOString().split('T')[0],
          photos: [],
          notes: ''
        }
      });
    }, 500);
  });
};

// Description: Update maintenance request
// Endpoint: PUT /api/maintenance/:id
// Request: { status?: string, assignedTo?: string, cost?: number, notes?: string }
// Response: { success: boolean, request: MaintenanceRequest }
export const updateMaintenanceRequest = (id: string, data: Partial<MaintenanceRequest>) => {
  console.log(`Updating maintenance request ${id}:`, data);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        request: { _id: id, ...data }
      });
    }, 500);
  });
};