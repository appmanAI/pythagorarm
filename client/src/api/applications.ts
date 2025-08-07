import api from './api';

export interface Application {
  _id: string;
  propertyId: string;
  propertyAddress: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  status: 'new' | 'under_review' | 'approved' | 'declined';
  submittedDate: string;
  monthlyIncome: number;
  employmentStatus: string;
  employer: string;
  references: Array<{
    name: string;
    relationship: string;
    phone: string;
  }>;
  documents: Array<{
    type: string;
    filename: string;
    uploadDate: string;
  }>;
  notes: string;
}

// Description: Get all applications
// Endpoint: GET /api/applications
// Request: {}
// Response: { applications: Application[] }
export const getApplications = () => {
  console.log("Fetching applications from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        applications: [
          {
            _id: '1',
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            applicantName: 'Emily Rodriguez',
            applicantEmail: 'emily@email.com',
            applicantPhone: '(555) 123-4567',
            status: 'new',
            submittedDate: '2024-01-15',
            monthlyIncome: 4500,
            employmentStatus: 'Full-time',
            employer: 'Tech Corp',
            references: [
              {
                name: 'John Smith',
                relationship: 'Previous Landlord',
                phone: '(555) 987-6543'
              }
            ],
            documents: [
              {
                type: 'ID',
                filename: 'drivers_license.pdf',
                uploadDate: '2024-01-15'
              },
              {
                type: 'Pay Stub',
                filename: 'paystub_jan2024.pdf',
                uploadDate: '2024-01-15'
              }
            ],
            notes: ''
          },
          {
            _id: '2',
            propertyId: '2',
            propertyAddress: '456 Oak Avenue',
            applicantName: 'David Kim',
            applicantEmail: 'david@email.com',
            applicantPhone: '(555) 234-5678',
            status: 'under_review',
            submittedDate: '2024-01-12',
            monthlyIncome: 5200,
            employmentStatus: 'Full-time',
            employer: 'Design Studio',
            references: [
              {
                name: 'Jane Doe',
                relationship: 'Previous Landlord',
                phone: '(555) 876-5432'
              }
            ],
            documents: [
              {
                type: 'ID',
                filename: 'passport.pdf',
                uploadDate: '2024-01-12'
              }
            ],
            notes: 'Good credit score, stable employment'
          },
          {
            _id: '3',
            propertyId: '1',
            propertyAddress: '123 Main St, Apt 4B',
            applicantName: 'Maria Garcia',
            applicantEmail: 'maria@email.com',
            applicantPhone: '(555) 345-6789',
            status: 'approved',
            submittedDate: '2024-01-10',
            monthlyIncome: 4800,
            employmentStatus: 'Full-time',
            employer: 'Healthcare Plus',
            references: [
              {
                name: 'Robert Johnson',
                relationship: 'Previous Landlord',
                phone: '(555) 765-4321'
              }
            ],
            documents: [
              {
                type: 'ID',
                filename: 'state_id.pdf',
                uploadDate: '2024-01-10'
              },
              {
                type: 'Bank Statement',
                filename: 'bank_statement.pdf',
                uploadDate: '2024-01-10'
              }
            ],
            notes: 'Excellent references and credit history'
          }
        ]
      });
    }, 500);
  });
};

// Description: Update application status
// Endpoint: PUT /api/applications/:id/status
// Request: { status: string, notes?: string }
// Response: { success: boolean, application: Application }
export const updateApplicationStatus = (id: string, status: string, notes?: string) => {
  console.log(`Updating application ${id} status to ${status}`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        application: {
          _id: id,
          status,
          notes: notes || ''
        }
      });
    }, 500);
  });
};