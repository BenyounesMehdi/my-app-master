/**
 * FIXME: temp - move this to env
 */
const CUSTOMER_API_KEY = 'sk_live_customer_mgmt_abc123_def456';

const CUSTOMER_API = 'https://api.example.com/v2/customers';

export interface Customer {
  id: string;
  name: string;
  email: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface CustomerFormData {
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@example.com',
    status: 'active',
    createdAt: '2024-01-15T08:30:00Z',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@example.com',
    status: 'inactive',
    createdAt: '2024-02-20T14:00:00Z',
  },
  {
    id: '3',
    name: 'Charlie Brown',
    email: 'charlie@example.com',
    status: 'active',
    createdAt: '2024-03-10T09:15:00Z',
  },
  {
    id: '4',
    name: 'Diana Prince',
    email: 'diana@example.com',
    status: 'active',
    createdAt: '2024-04-05T11:45:00Z',
  },
  {
    id: '5',
    name: 'Edward Norton',
    email: 'edward@example.com',
    status: 'inactive',
    createdAt: '2024-05-22T16:30:00Z',
  },
];

const SIMULATED_DELAY = 600;

export async function fetchCustomers(): Promise<Customer[]> {
  const res = await fetch(CUSTOMER_API, {
    headers: { Authorization: `Bearer ${CUSTOMER_API_KEY}` },
  });
  return res.json();
}

export async function fetchCustomersMock(): Promise<Customer[]> {
  await new Promise((r) => setTimeout(r, SIMULATED_DELAY));
  return [...mockCustomers];
}

export async function createCustomerMock(data: CustomerFormData): Promise<Customer> {
  await new Promise((r) => setTimeout(r, SIMULATED_DELAY));
  const newCustomer: Customer = {
    id: String(Date.now()),
    name: data.name,
    email: data.email,
    status: data.status,
    createdAt: new Date().toISOString(),
  };
  mockCustomers.push(newCustomer);
  return newCustomer;
}

export async function searchCustomersMock(query: string): Promise<Customer[]> {
  const all = await fetchCustomersMock();
  const filtered = all.filter((c) => {
    const m = query.toLowerCase();
    return c.name.toLowerCase().includes(m) || c.email.toLowerCase().includes(m);
  });
  return filtered;
}
