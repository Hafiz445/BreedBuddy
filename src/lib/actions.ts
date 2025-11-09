
"use server";

import { identifyPetBreedFromPhoto } from "@/ai/flows/identify-pet-breed-from-photo";
import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];


const formSchema = z.object({
    photo: z
        .any()
        .refine((file) => file?.size <= MAX_FILE_SIZE, `Max image size is 5MB.`)
        .refine(
        (file) => ACCEPTED_IMAGE_TYPES.includes(file?.type),
        "Only .jpg, .jpeg, .png and .webp formats are supported."
        ),
});


type IdentifyResult = {
    success: boolean;
    data?: {
        species: string;
        breed: string;
    };
    error?: string;
}

export async function identifyBreedAction(formData: FormData): Promise<IdentifyResult> {
    const file = formData.get('photo');
    
    const validation = formSchema.safeParse({ photo: file });
    if (!validation.success) {
        return { success: false, error: validation.error.errors.map(e => e.message).join(', ') };
    }
    
    const validatedFile = validation.data.photo as File;

    try {
        const buffer = await validatedFile.arrayBuffer();
        const mimeType = validatedFile.type;
        const base64 = Buffer.from(buffer).toString('base64');
        const dataUri = `data:${mimeType};base64,${base64}`;

        const result = await identifyPetBreedFromPhoto({ photoDataUri: dataUri });

        return { success: true, data: result };

    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
        return { success: false, error: `Failed to identify breed. ${errorMessage}`};
    }
}
