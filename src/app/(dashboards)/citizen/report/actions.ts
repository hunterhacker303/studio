'use server';

import { z } from 'zod';
import {dummyComplaints} from '@/lib/dummy-data';

const reportSchema = z.object({
  location: z.string().min(1, 'Location is required.'),
  description: z.string().optional(),
  photo: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'A photo is required.')
    .refine((file) => file.size < 4 * 1024 * 1024, 'Photo must be less than 4MB.')
    .refine(
      (file) => ['image/jpeg', 'image/png'].includes(file.type),
      'Only .jpg and .png formats are supported.'
    ),
});

export async function submitReport(prevState: any, formData: FormData) {
    const validatedFields = reportSchema.safeParse({
        location: formData.get('location'),
        description: formData.get('description'),
        photo: formData.get('photo'),
    });
    
    if (!validatedFields.success) {
        const fieldErrors = validatedFields.error.flatten().fieldErrors;
        return {
            message: 'Invalid form data. Please check the fields.',
            errors: {
                location: fieldErrors.location?.[0],
                photo: fieldErrors.photo?.[0],
            },
        };
    }

    const { location, description, photo } = validatedFields.data;

    // In a real application, you would do the following:
    // 1. Upload the photo to a storage service (like Firebase Storage).
    // 2. Get the public URL of the uploaded photo.
    // 3. Save the new complaint details (including the photo URL) to your database.
    
    // For now, we will just log the data and add it to our dummy data array in memory.
    console.log('New Report Submitted:');
    console.log('Location:', location);
    console.log('Description:', description);
    console.log('Photo Name:', photo.name);
    console.log('Photo Size:', photo.size);

    const newComplaint = {
      id: `C00${dummyComplaints.length + 1}`,
      citizenId: 'U-current', // In a real app, this would be the logged-in user's ID
      location: location,
      imageURL: 'https://picsum.photos/seed/newWaste/800/600', // Placeholder for uploaded image
      status: 'Pending' as const,
      timestamp: new Date().toISOString(),
      description: description || 'No description provided',
    };

    dummyComplaints.push(newComplaint);

    // Simulate a delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
        message: 'Success! Your report has been submitted and will be reviewed by an admin.',
        errors: null,
    };
}
