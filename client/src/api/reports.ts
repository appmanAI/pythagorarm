import api from './api';

export interface ReportData {
  occupancyRate: number;
  totalRevenue: number;
  totalExpenses: number;
  netIncome: number;
  maintenanceRequests: number;
  monthlyData: Array<{
    month: string;
    revenue: number;
    expenses: number;
    netIncome: number;
  }>;
  propertyPerformance: Array<{
    propertyId: string;
    address: string;
    revenue: number;
    expenses: number;
    occupancyRate: number;
  }>;
}

// Description: Get dashboard analytics
// Endpoint: GET /api/reports/dashboard
// Request: {}
// Response: { data: ReportData }
export const getDashboardAnalytics = () => {
  console.log("Fetching dashboard analytics from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          occupancyRate: 85,
          totalRevenue: 15600,
          totalExpenses: 3200,
          netIncome: 12400,
          maintenanceRequests: 8,
          monthlyData: [
            { month: 'Jan', revenue: 15600, expenses: 3200, netIncome: 12400 },
            { month: 'Dec', revenue: 14800, expenses: 2900, netIncome: 11900 },
            { month: 'Nov', revenue: 15200, expenses: 3100, netIncome: 12100 },
            { month: 'Oct', revenue: 15000, expenses: 2800, netIncome: 12200 },
            { month: 'Sep', revenue: 14600, expenses: 3300, netIncome: 11300 },
            { month: 'Aug', revenue: 15400, expenses: 2700, netIncome: 12700 }
          ],
          propertyPerformance: [
            {
              propertyId: '1',
              address: '123 Main St, Apt 4B',
              revenue: 1200,
              expenses: 200,
              occupancyRate: 100
            },
            {
              propertyId: '2',
              address: '456 Oak Avenue',
              revenue: 1800,
              expenses: 300,
              occupancyRate: 100
            },
            {
              propertyId: '3',
              address: '789 Pine Street, Unit 12',
              revenue: 0,
              expenses: 150,
              occupancyRate: 0
            }
          ]
        }
      });
    }, 500);
  });
};