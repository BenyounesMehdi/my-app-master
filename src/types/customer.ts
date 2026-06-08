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
