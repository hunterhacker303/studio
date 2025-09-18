export type Complaint = {
  id: string;
  citizenId: string;
  location: string;
  imageURL: string;
  status: 'Pending' | 'In-progress' | 'Resolved';
  timestamp: string;
  description: string;
  priority?: number;
  reason?: string;
};

export type Task = {
  id: string;
  workerId: string;
  type: 'Waste Collection' | 'Complaint Resolution';
  location: string;
  status: 'Assigned' | 'Completed' | 'Pending Issue';
  notes?: string;
};

export type UserRole = 'citizen' | 'worker' | 'admin';
