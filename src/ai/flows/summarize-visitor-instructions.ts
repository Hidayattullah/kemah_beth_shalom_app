'use server';

/**
 * @fileOverview Summarizes visitor instructions or memos for staff members.
 *
 * - summarizeVisitorInstructions - A function that summarizes visitor instructions.
 * - SummarizeVisitorInstructionsInput - The input type for the summarizeVisitorInstructions function.
 * - SummarizeVisitorInstructionsOutput - The return type for the summarizeVisitorInstructions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeVisitorInstructionsInputSchema = z.object({
  instructions: z
    .string()
    .describe('Special instructions or memos associated with the visitor appointment.'),
});
export type SummarizeVisitorInstructionsInput = z.infer<
  typeof SummarizeVisitorInstructionsInputSchema
>;

const SummarizeVisitorInstructionsOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise summary of the special instructions or memos.'),
});
export type SummarizeVisitorInstructionsOutput = z.infer<
  typeof SummarizeVisitorInstructionsOutputSchema
>;

export async function summarizeVisitorInstructions(
  input: SummarizeVisitorInstructionsInput
): Promise<SummarizeVisitorInstructionsOutput> {
  return summarizeVisitorInstructionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeVisitorInstructionsPrompt',
  input: {schema: SummarizeVisitorInstructionsInputSchema},
  output: {schema: SummarizeVisitorInstructionsOutputSchema},
  prompt: `You are a helpful assistant that summarizes special instructions or memos for visitor appointments.

  Summarize the following instructions or memos in a concise and easy-to-understand manner:

  Instructions/Memos: {{{instructions}}} `,
});

const summarizeVisitorInstructionsFlow = ai.defineFlow(
  {
    name: 'summarizeVisitorInstructionsFlow',
    inputSchema: SummarizeVisitorInstructionsInputSchema,
    outputSchema: SummarizeVisitorInstructionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
