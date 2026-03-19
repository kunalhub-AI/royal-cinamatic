
'use server';

import { suggestVideoConcepts } from '@/ai/flows/suggest-video-concepts';
import { z } from 'zod';

const inquirySchema = z.object({
  planName: z.string(),
  name: z.string().min(2, "Name is required."),
  email: z.string().email("Invalid email address."),
  videoType: z.string().min(1, "Please select a video type."),
  description: z.string().min(10, "Please provide a brief description (min. 10 characters)."),
});

export async function submitInquiry(data: z.infer<typeof inquirySchema>) {
  const validatedFields = inquirySchema.safeParse(data);

  if (!validatedFields.success) {
    return { 
      success: false, 
      error: "Invalid data provided." 
    };
  }

  // In a real app, you would save this data to a database (e.g., Firestore).
  console.log("New Inquiry:", validatedFields.data);

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true };
}


export async function getAiConcept(videoType: string, description: string) {
    if (!videoType || !description || description.length < 10) {
        return { error: 'Please select a video type and provide a description (min. 10 characters).' };
    }

    try {
        const result = await suggestVideoConcepts({ videoType, description });
        return { concept: result.concept };
    } catch (e) {
        console.error(e);
        return { error: 'Failed to generate concept. Please try again.' };
    }
}
