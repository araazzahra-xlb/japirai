'use server';

/**
 * @fileOverview An AI tool suggestion flow.
 *
 * - suggestAiTool - A function that suggests an AI tool based on user input.
 * - SuggestAiToolInput - The input type for the suggestAiTool function.
 * - SuggestAiToolOutput - The return type for the suggestAiTool function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAiToolInputSchema = z.object({
  prompt: z.string().describe('The prompt describing the user needs.'),
});
export type SuggestAiToolInput = z.infer<typeof SuggestAiToolInputSchema>;

const SuggestAiToolOutputSchema = z.object({
  toolName: z.string().describe('The name of the suggested AI tool.'),
  toolDescription: z.string().describe('A brief description of the suggested AI tool.'),
  justification: z.string().describe('Why this tool is suitable for the user needs.'),
});
export type SuggestAiToolOutput = z.infer<typeof SuggestAiToolOutputSchema>;

export async function suggestAiTool(input: SuggestAiToolInput): Promise<SuggestAiToolOutput> {
  return suggestAiToolFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAiToolPrompt',
  input: {schema: SuggestAiToolInputSchema},
  output: {schema: SuggestAiToolOutputSchema},
  prompt: `You are an AI tool suggestion expert. A user will provide a prompt describing their needs, and you will suggest the most suitable AI tool from a directory of AI tools. You will also provide a brief description of the tool and justify why it is suitable for the user's needs. Your response must conform to the JSON schema for SuggestAiToolOutput.

User prompt: {{{prompt}}}`,
});

const suggestAiToolFlow = ai.defineFlow(
  {
    name: 'suggestAiToolFlow',
    inputSchema: SuggestAiToolInputSchema,
    outputSchema: SuggestAiToolOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
