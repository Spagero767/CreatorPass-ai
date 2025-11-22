'use server';

/**
 * @fileOverview An AI agent that suggests trending content ideas for creators.
 *
 * - suggestTrendingContent - A function that suggests content ideas.
 * - SuggestTrendingContentInput - The input type for the suggestTrendingContent function.
 * - SuggestTrendingContentOutput - The return type for the suggestTrendingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTrendingContentInputSchema = z.object({
  currentTrends: z.string().describe('Current trending topics and hashtags.'),
  topCreators: z.string().describe('Information about top creators in the relevant niche.'),
  followerInterests: z.string().describe('Overview of the creator’s follower interests.'),
});

export type SuggestTrendingContentInput = z.infer<typeof SuggestTrendingContentInputSchema>;

const SuggestTrendingContentOutputSchema = z.object({
  contentSuggestions: z.array(z.string()).describe('A list of content suggestions based on the input data.'),
});

export type SuggestTrendingContentOutput = z.infer<typeof SuggestTrendingContentOutputSchema>;

export async function suggestTrendingContent(input: SuggestTrendingContentInput): Promise<SuggestTrendingContentOutput> {
  return suggestTrendingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTrendingContentPrompt',
  input: {schema: SuggestTrendingContentInputSchema},
  output: {schema: SuggestTrendingContentOutputSchema},
  prompt: `You are an AI assistant for content creators. Your task is to suggest trending content ideas based on the following information:

Current Trends: {{{currentTrends}}}
Top Creators: {{{topCreators}}}
Follower Interests: {{{followerInterests}}}

Based on this information, suggest 3-5 specific content ideas that the creator could create to engage their audience and capitalize on current trends. Return a numbered list of content suggestions.
`,
});

const suggestTrendingContentFlow = ai.defineFlow(
  {
    name: 'suggestTrendingContentFlow',
    inputSchema: SuggestTrendingContentInputSchema,
    outputSchema: SuggestTrendingContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
