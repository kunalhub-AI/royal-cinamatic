'use server';

import { suggestVideoConcepts } from '@/ai/flows/suggest-video-concepts';
import { z } from 'zod';
import { Resend } from 'resend';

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

  if (!process.env.RESEND_API_KEY) {
      console.error("Resend API key is not configured. RESEND_API_KEY is likely missing from .env file.");
      return { 
        success: false, 
        error: "Configuration Error: The Resend API key is missing from the server environment. Please add it to the .env file."
      };
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { name, email, videoType, description, planName } = validatedFields.data;

  try {
    await resend.emails.send({
      from: 'ReelFolio Studio <onboarding@resend.dev>',
      to: 'avinashmarabhal8@gmail.com', 
      reply_to: email,
      subject: `New Project Inquiry: ${planName}`,
      html: `
        <h1>New Project Inquiry</h1>
        <p><strong>Plan:</strong> ${planName}</p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email from form:</strong> ${email}</p>
        <p><strong>Video Type:</strong> ${videoType}</p>
        <p><strong>Description:</strong></p>
        <p>${description.replace(/\n/g, '<br>')}</p>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error("Resend API Error:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { 
      success: false, 
      error: `Email provider error: ${errorMessage}`
    };
  }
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
