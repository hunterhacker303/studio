'use server';

/**
 * @fileOverview Complaint prioritization AI agent.
 *
 * - prioritizeComplaints - A function that handles the complaint prioritization process.
 * - PrioritizeComplaintsInput - The input type for the prioritizeComplaints function.
 * - PrioritizeComplaintsOutput - The return type for the prioritizeComplaints function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeComplaintsInputSchema = z.object({
  complaints: z.array(
    z.object({
      id: z.string().describe('The ID of the complaint.'),
      citizenId: z.string().describe('The ID of the citizen reporting the complaint.'),
      location: z.string().describe('The location of the waste issue.'),
      imageURL: z.string().describe(
        "The URL of the image associated with the complaint. It must be a data URI that includes a MIME type and uses Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
      ),
      status: z.string().describe('The current status of the complaint (e.g., Pending, In-progress, Resolved).'),
      timestamp: z.string().describe('The timestamp of when the complaint was reported.'),
      description: z.string().optional().describe('A text description of the complaint if provided'),
    })
  ).describe('A list of waste complaints from citizens.'),
  availableWorkers: z.number().describe('The number of workers available to address the complaints.'),
  area: z.string().describe('The area/region where complaints are located.')
});

export type PrioritizeComplaintsInput = z.infer<typeof PrioritizeComplaintsInputSchema>;

const PrioritizeComplaintsOutputSchema = z.array(
  z.object({
    complaintId: z.string().describe('The ID of the complaint.'),
    priority: z.number().describe('The priority of the complaint (1 being highest, 5 being lowest).'),
    reason: z.string().describe('The reason for the assigned priority.'),
  })
).describe('A list of complaints with assigned priorities and reasons.');

export type PrioritizeComplaintsOutput = z.infer<typeof PrioritizeComplaintsOutputSchema>;

export async function prioritizeComplaints(input: PrioritizeComplaintsInput): Promise<PrioritizeComplaintsOutput> {
  return prioritizeComplaintsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'prioritizeComplaintsPrompt',
  input: {schema: PrioritizeComplaintsInputSchema},
  output: {schema: PrioritizeComplaintsOutputSchema},
  prompt: `You are an AI assistant helping to prioritize waste complaints for a city. 

You will receive a list of complaints, the number of available workers, and the area where the complaints are located.  Consider all available data about the complaint and assign a priority from 1 (highest) to 5 (lowest). Justify the prioritization.

Complaints:
{{#each complaints}}
  - ID: {{id}}
    Citizen ID: {{citizenId}}
    Location: {{location}}
    Image: {{media url=imageURL}}
    Status: {{status}}
    Timestamp: {{timestamp}}
    Description: {{description}}
{{/each}}

Available Workers: {{availableWorkers}}
Area: {{area}}

Prioritization:
Given the available resources and the nature of the complaints, prioritize the complaints as follows:

Output in JSON format:
`,
});

const prioritizeComplaintsFlow = ai.defineFlow(
  {
    name: 'prioritizeComplaintsFlow',
    inputSchema: PrioritizeComplaintsInputSchema,
    outputSchema: PrioritizeComplaintsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
