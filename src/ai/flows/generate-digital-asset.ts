'use server';

/**
 * @fileOverview Flow for generating digital assets using AI.
 *
 * - generateDigitalAsset - A function that generates a digital asset based on the provided description.
 * - GenerateDigitalAssetInput - The input type for the generateDigitalAsset function.
 * - GenerateDigitalAssetOutput - The return type for the generateDigitalAsset function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDigitalAssetInputSchema = z.object({
  assetType: z.enum(['image', 'text']).describe('The type of digital asset to generate.'),
  description: z.string().describe('A detailed description of the desired digital asset.'),
});
export type GenerateDigitalAssetInput = z.infer<typeof GenerateDigitalAssetInputSchema>;

const GenerateDigitalAssetOutputSchema = z.object({
  assetDataUri: z.string().describe('The data URI of the generated digital asset.'),
  assetDescription: z.string().describe('A description of the generated digital asset'),
});
export type GenerateDigitalAssetOutput = z.infer<typeof GenerateDigitalAssetOutputSchema>;

export async function generateDigitalAsset(input: GenerateDigitalAssetInput): Promise<GenerateDigitalAssetOutput> {
  return generateDigitalAssetFlow(input);
}

const generateDigitalAssetPrompt = ai.definePrompt({
  name: 'generateDigitalAssetPrompt',
  input: {schema: GenerateDigitalAssetInputSchema},
  output: {schema: GenerateDigitalAssetOutputSchema},
  prompt: `You are an AI assistant designed to generate digital assets for creators.

You will be provided with a description of the desired asset and its type.
Based on this information, you will generate the asset and return it as a data URI.

Asset Type: {{{assetType}}}
Description: {{{description}}}

Output a data URI of the appropriate media type:
- For images, use 'data:image/png;base64,<encoded_image_data>'
- For text, use 'data:text/plain;charset=utf-8,<encoded_text_data>'

Ensure the output adheres to the requested asset type and accurately reflects the provided description.
Also create an asset description using your own words.
`,
});

const generateDigitalAssetFlow = ai.defineFlow(
  {
    name: 'generateDigitalAssetFlow',
    inputSchema: GenerateDigitalAssetInputSchema,
    outputSchema: GenerateDigitalAssetOutputSchema,
  },
  async input => {
    if (input.assetType === 'image') {
      const {media} = await ai.generate({
        model: 'googleai/imagen-4.0-fast-generate-001',
        prompt: input.description,
      });

      return {
        assetDataUri: media.url!,
        assetDescription: `An image of ${input.description}`,
      };
    } else {
      const {text} = await generateDigitalAssetPrompt(input);

      // Extract the data URI from the generated text
      return {
        assetDataUri: text.assetDataUri,
        assetDescription: text.assetDescription,
      };
    }
  }
);
