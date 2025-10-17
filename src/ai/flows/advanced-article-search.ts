'use server';

/**
 * @fileOverview A flow that uses AI to search for articles based on complex queries.
 *
 * - advancedArticleSearch - A function that searches for articles using AI to translate user queries.
 * - AdvancedArticleSearchInput - The input type for the advancedArticleSearch function.
 * - AdvancedArticleSearchOutput - The return type for the advancedArticleSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdvancedArticleSearchInputSchema = z.object({
  query: z.string().describe('A complex search query combining titles, descriptions, and UIDs.'),
});

export type AdvancedArticleSearchInput = z.infer<typeof AdvancedArticleSearchInputSchema>;

const AdvancedArticleSearchOutputSchema = z.object({
  searchTerms: z.string().describe('The translated search terms for database lookup.'),
});

export type AdvancedArticleSearchOutput = z.infer<typeof AdvancedArticleSearchOutputSchema>;

export async function advancedArticleSearch(input: AdvancedArticleSearchInput): Promise<AdvancedArticleSearchOutput> {
  return advancedArticleSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'advancedArticleSearchPrompt',
  input: {schema: AdvancedArticleSearchInputSchema},
  output: {schema: AdvancedArticleSearchOutputSchema},
  prompt: `You are an AI assistant designed to translate complex user queries into optimized search terms for a database of articles.

  Given the user's query, extract the key terms and phrases that can be used to search for relevant articles.
  Consider that users may combine titles, descriptions, and UIDs in their queries.

  User Query: {{{query}}}

  Translated Search Terms:`,
});

const advancedArticleSearchFlow = ai.defineFlow(
  {
    name: 'advancedArticleSearchFlow',
    inputSchema: AdvancedArticleSearchInputSchema,
    outputSchema: AdvancedArticleSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      searchTerms: output?.text ?? 'No search terms extracted',
    };
  }
);
