import api from './api';

export interface Property {
  _id: string;
  address: string;
  type: 'apartment' | 'house' | 'condo' | 'townhouse';
  bedrooms: number;
  bathrooms: number;
  rent: number;
  deposit: number;
  status: 'available' | 'rented' | 'maintenance';
  images: string[];
  amenities: string[];
  description: string;
  availableDate: string;
  owner: {
    _id: string;
    name: string;
    email: string;
  };
  units?: Array<{
    _id: string;
    unitNumber: string;
    rent: number;
    status: 'available' | 'rented' | 'maintenance';
  }>;
}

// Description: Get all properties
// Endpoint: GET /api/properties
// Request: {}
// Response: { properties: Property[] }
export const getProperties = () => {
  console.log("Fetching properties from API");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        properties: [
          {
            _id: '1',
            address: '123 Main St, Apt 4B',
            type: 'apartment',
            bedrooms: 2,
            bathrooms: 1,
            rent: 1200,
            deposit: 1200,
            status: 'available',
            images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
            amenities: ['Parking', 'Laundry', 'Pet Friendly'],
            description: 'Beautiful 2-bedroom apartment in downtown area',
            availableDate: '2024-02-01',
            owner: {
              _id: 'owner1',
              name: 'Sarah Johnson',
              email: 'sarah@email.com'
            }
          },
          {
            _id: '2',
            address: '456 Oak Avenue',
            type: 'house',
            bedrooms: 3,
            bathrooms: 2,
            rent: 1800,
            deposit: 1800,
            status: 'rented',
            images: ['/api/placeholder/400/300'],
            amenities: ['Garage', 'Garden', 'Fireplace'],
            description: 'Spacious family home with large backyard',
            availableDate: '2024-03-15',
            owner: {
              _id: 'owner2',
              name: 'Mike Wilson',
              email: 'mike@email.com'
            }
          },
          {
            _id: '3',
            address: '789 Pine Street, Unit 12',
            type: 'condo',
            bedrooms: 1,
            bathrooms: 1,
            rent: 950,
            deposit: 950,
            status: 'maintenance',
            images: ['/api/placeholder/400/300'],
            amenities: ['Pool', 'Gym', 'Concierge'],
            description: 'Modern condo with city views',
            availableDate: '2024-01-20',
            owner: {
              _id: 'owner3',
              name: 'Lisa Chen',
              email: 'lisa@email.com'
            }
          }
        ]
      });
    }, 500);
  });
};

// Description: Get property by ID
// Endpoint: GET /api/properties/:id
// Request: {}
// Response: { property: Property }
export const getPropertyById = (id: string) => {
  console.log(`Fetching property ${id} from API`);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        property: {
          _id: id,
          address: '123 Main St, Apt 4B',
          type: 'apartment',
          bedrooms: 2,
          bathrooms: 1,
          rent: 1200,
          deposit: 1200,
          status: 'available',
          images: ['/api/placeholder/400/300', '/api/placeholder/400/300'],
          amenities: ['Parking', 'Laundry', 'Pet Friendly'],
          description: 'Beautiful 2-bedroom apartment in downtown area with modern amenities and great location.',
          availableDate: '2024-02-01',
          owner: {
            _id: 'owner1',
            name: 'Sarah Johnson',
            email: 'sarah@email.com'
          }
        }
      });
    }, 500);
  });
};

// Description: Create new property
// Endpoint: POST /api/properties
// Request: { address: string, type: string, bedrooms: number, bathrooms: number, rent: number, deposit: number, description: string, amenities: string[] }
// Response: { success: boolean, property: Property }
export const createProperty = (data: Partial<Property>) => {
  console.log("Creating new property:", data);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        property: {
          _id: Date.now().toString(),
          ...data,
          status: 'available',
          images: [],
          owner: {
            _id: 'owner1',
            name: 'Current User',
            email: 'user@email.com'
          }
        }
      });
    }, 500);
  });
};

// Description: Update property
// Endpoint: PUT /api/properties/:id
// Request: { address?: string, type?: string, bedrooms?: number, bathrooms?: number, rent?: number, deposit?: number, description?: string, amenities?: string[], status?: string }
// Response: { success: boolean, property: Property }
export const updateProperty = (id: string, data: Partial<Property>) => {
  console.log(`Updating property ${id}:`, data);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        property: { _id: id, ...data }
      });
    }, 500);
  });
};