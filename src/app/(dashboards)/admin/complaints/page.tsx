import { ComplaintsClient } from './complaints-client';
import { dummyComplaints } from '@/lib/dummy-data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Complaint Management - WasteWise',
};


export default function ComplaintsPage() {
  const complaints = dummyComplaints.filter(c => c.status !== 'Resolved');

  return (
    <ComplaintsClient initialComplaints={complaints} />
  );
}
