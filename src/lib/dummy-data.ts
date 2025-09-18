import type { Complaint, Task } from '@/lib/types';

export const dummyComplaints: Complaint[] = [
  {
    id: 'C001',
    citizenId: 'U123',
    location: 'City Park, Main St.',
    imageURL: 'https://picsum.photos/seed/waste1/800/600',
    status: 'Pending',
    timestamp: '2024-07-29T09:15:00Z',
    description: 'The main bin near the park entrance is overflowing. It has not been collected for 3 days.',
  },
  {
    id: 'C002',
    citizenId: 'U456',
    location: '12th Avenue, Oakwood',
    imageURL: 'https://picsum.photos/seed/waste2/800/600',
    status: 'Pending',
    timestamp: '2024-07-29T08:30:00Z',
    description: 'Illegal dumping of furniture and other large items on the sidewalk.',
  },
  {
    id: 'C003',
    citizenId: 'U789',
    location: 'Elm Street & 4th',
    imageURL: 'https://picsum.photos/seed/waste3/800/600',
    status: 'In-progress',
    timestamp: '2024-07-28T17:00:00Z',
    description: 'A large pile of trash bags that seems to be from a commercial entity.',
  },
  {
    id: 'C004',
    citizenId: 'U101',
    location: 'Maple Business Complex',
    imageURL: 'https://picsum.photos/seed/waste4/800/600',
    status: 'Pending',
    timestamp: '2024-07-29T10:05:00Z',
    description: 'Construction debris, including wood and concrete, left on the road, causing a hazard.',
  },
  {
    id: 'C005',
    citizenId: 'U112',
    location: 'Residential Area, Pine Lane',
    imageURL: 'https://picsum.photos/seed/waste5/800/600',
    status: 'Resolved',
    timestamp: '2024-07-27T11:45:00Z',
    description: 'Recycling bin for our lane has not been emptied for over a week.',
  },
];

export const dummyTasks: Task[] = [
    {
        id: 'T001',
        workerId: 'W01',
        type: 'Waste Collection',
        location: 'Route A - Downtown',
        status: 'Assigned',
    },
    {
        id: 'T002',
        workerId: 'W01',
        type: 'Complaint Resolution',
        location: 'Elm Street & 4th',
        status: 'Assigned',
        notes: 'Resolve complaint C003.'
    },
    {
        id: 'T003',
        workerId: 'W02',
        type: 'Waste Collection',
        location: 'Route B - Suburbs',
        status: 'Completed',
    }
];
