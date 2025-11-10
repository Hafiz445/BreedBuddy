'use server';
/**
 * @fileOverview Identifies the breed and species of a pet from a photo using AI.
 *
 * - identifyPetBreedFromPhoto - A function that handles the breed identification process.
 * - IdentifyPetBreedInput - The input type for the identifyPetBreedFromPhoto function.
 * - IdentifyPetBreedOutput - The return type for the identifyPetBreedFromPhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyPetBreedInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a pet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyPetBreedInput = z.infer<typeof IdentifyPetBreedInputSchema>;

const IdentifyPetBreedOutputSchema = z.object({
  species: z.string().describe('The species of the pet (Dog, Cat, or Bird).'),
  breed: z.string().describe('The breed of the pet.'),
});
export type IdentifyPetBreedOutput = z.infer<typeof IdentifyPetBreedOutputSchema>;

export async function identifyPetBreedFromPhoto(input: IdentifyPetBreedInput): Promise<IdentifyPetBreedOutput> {
  return identifyPetBreedFlow(input);
}

const identifyPetBreedPrompt = ai.definePrompt({
  name: 'identifyPetBreedPrompt',
  input: {schema: IdentifyPetBreedInputSchema},
  output: {schema: IdentifyPetBreedOutputSchema},
  model: 'googleai/gemini-2.5-flash',
  prompt: `You are an expert in pet breeds.

  Analyze the provided image and identify the species (Dog, Cat, or Bird) and breed of the pet in the photo.

  Here is the photo of the pet:
  {{media url=photoDataUri}}

  Return the species and breed in the format specified in the output schema.
  `,
});

const identifyPetBreedFlow = ai.defineFlow(
  {
    name: 'identifyPetBreedFlow',
    inputSchema: IdentifyPetBreedInputSchema,
    outputSchema: IdentifyPetBreedOutputSchema,
  },
  async input => {
    const {output} = await identifyPetBreedPrompt(input);
    return output!;
  }
);
