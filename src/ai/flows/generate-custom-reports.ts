'use server';

/**
 * @fileOverview Custom report generation flow using Genkit.
 *
 * This file defines a Genkit flow for generating custom reports based on user search requests.
 * - generateCustomReport - The main function to generate custom reports.
 * - GenerateCustomReportInput - The input type for the generateCustomReport function.
 * - GenerateCustomReportOutput - The output type for the generateCustomReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the custom report generation.
const GenerateCustomReportInputSchema = z.object({
  searchQuery: z.string().describe('The search query for generating the report.'),
  reportType: z
    .string()
    .describe(
      'The type of report to generate (e.g., guest list, sales report, financial summary, resident profiles).'
    ),
  additionalDetails: z
    .string()
    .optional()
    .describe('Any additional details or specifications for the report.'),
});
export type GenerateCustomReportInput = z.infer<typeof GenerateCustomReportInputSchema>;

// Define the output schema for the custom report generation.
const GenerateCustomReportOutputSchema = z.object({
  report: z.string().describe('The generated custom report.'),
});
export type GenerateCustomReportOutput = z.infer<typeof GenerateCustomReportOutputSchema>;

export async function generateCustomReport(input: GenerateCustomReportInput): Promise<GenerateCustomReportOutput> {
  return generateCustomReportFlow(input);
}

// Define the prompt for the custom report generation.
const generateCustomReportPrompt = ai.definePrompt({
  name: 'generateCustomReportPrompt',
  input: {schema: GenerateCustomReportInputSchema},
  output: {schema: GenerateCustomReportOutputSchema},
  prompt: `You are an AI assistant specialized in generating custom reports for BSAPP, an application for managing orphanages and nursing homes. Generate a report based on the following search query, report type, and additional details provided by the user.

Search Query: {{{searchQuery}}}
Report Type: {{{reportType}}}
Additional Details: {{{additionalDetails}}}

The report should be comprehensive, well-formatted, and easy to understand. Consider the user's access level and provide only relevant information.
`,
});

// Define the Genkit flow for generating custom reports.
const generateCustomReportFlow = ai.defineFlow(
  {
    name: 'generateCustomReportFlow',
    inputSchema: GenerateCustomReportInputSchema,
    outputSchema: GenerateCustomReportOutputSchema,
  },
  async input => {
    const {output} = await generateCustomReportPrompt(input);
    return output!;
  }
);
