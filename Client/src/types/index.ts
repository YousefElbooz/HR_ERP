export interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  avatar?: string;
  tenantId: string;
}

export interface Tenant {
  id: string;
  name: string;
  logo?: string;
}

export interface Customer {
  id: string;
  name: string;
  type: string;
  email: string;
  status: 'active' | 'inactive' | 'pending';
}

export interface Policy {
  id: string;
  seqNo: string;
  name: string;
  reference: string;
  status: 'Active' | 'Draft' | 'Archived';
  description?: string;
  rules?: {
    tenureMonths?: number;
    balanceDays?: string;
    wagePercent?: string;
    resetPeriod?: string;
    expiryRule?: string;
  };
}

export interface Request {
  id: string;
  type: string;
  submittedDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  requesterId: string;
  approverId?: string;
  details?: Record<string, any>;
}
