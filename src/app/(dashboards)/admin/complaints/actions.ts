'use server';

import { prioritizeComplaints, PrioritizeComplaintsInput } from '@/ai/flows/complaint-prioritization';
import type { Complaint } from '@/lib/types';
import { z } from 'zod';

// Helper to convert image URL to data URI on the server
async function imageUrlToDataUri_server(url: string): Promise<string> {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            console.error(`Failed to fetch image: ${response.statusText}`);
            return 'data:image/png;base64,';
        }
        const buffer = await response.arrayBuffer();
        const base64 = Buffer.from(buffer).toString('base64');
        const mimeType = response.headers.get('content-type') || 'image/jpeg';
        return `data:${mimeType};base64,${base64}`;
    } catch (error) {
        console.error('Error converting image to data URI:', error);
        return 'data:image/png;base64,';
    }
}


const prioritizeSchema = z.object({
  complaints: z.array(z.any()),
  availableWorkers: z.coerce.number().min(1),
  area: z.string().min(1),
});

export async function getPrioritizedComplaints(prevState: any, formData: FormData) {
  const validatedFields = prioritizeSchema.safeParse({
    complaints: JSON.parse(formData.get('complaints') as string),
    availableWorkers: formData.get('availableWorkers'),
    area: formData.get('area'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check the inputs.',
      errors: validatedFields.error.flatten().fieldErrors,
      data: prevState.data,
    };
  }

  const { complaints, availableWorkers, area } = validatedFields.data;

  try {
    const complaintsWithDataUri = await Promise.all(
        complaints.map(async (c: Complaint) => ({
            ...c,
            imageURL: await imageUrlToDataUri_server(c.imageURL),
        }))
    );
    
    const input: PrioritizeComplaintsInput = {
      complaints: complaintsWithDataUri,
      availableWorkers,
      area,
    };

    const prioritizedList = await prioritizeComplaints(input);

    const updatedComplaints = complaints.map((complaint: Complaint) => {
      const priorityInfo = prioritizedList.find(p => p.complaintId === complaint.id);
      return {
        ...complaint,
        priority: priorityInfo?.priority,
        reason: priorityInfo?.reason,
      };
    });

    return {
      message: 'Prioritization complete.',
      data: updatedComplaints,
    };
  } catch (error) {
    console.error('AI Prioritization Error:', error);
    return {
      message: 'An error occurred during AI prioritization. Please try again.',
      data: complaints,
    };
  }
}
