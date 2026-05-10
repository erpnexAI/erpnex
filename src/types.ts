export interface User {
  uid: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  department: string;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  quantity: number;
  unit: string;
  minStockLevel: number;
  warehouse: string;
}

export interface Transaction {
  id: string;
  date: any;
  description: string;
  amount: number;
  type: 'debit' | 'credit';
  account: string;
}

export interface ProductionOrder {
  id: string;
  productId: string;
  productName?: string;
  quantity: number;
  status: 'draft' | 'planned' | 'in_progress' | 'completed' | 'cancelled';
  startDate: any;
  endDate: any;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'closed';
  score: number;
  notes: string;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  salary: number;
  joinDate: any;
}
