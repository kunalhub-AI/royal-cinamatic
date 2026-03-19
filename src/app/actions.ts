'use server';

import { suggestVideoConcepts } from '@/ai/flows/suggest-video-concepts';
import { z } from 'zod';
import nodemailer from 'nodemailer';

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
  
  const { name, email, videoType, description, planName } = validatedFields.data;
  
  const user = process.env.EMAIL_SERVER_USER;
  const pass = process.env.EMAIL_SERVER_PASSWORD;
  const to = process.env.EMAIL_TO;
  
  if (!user || !pass || !to) {
    console.error("Nodemailer is not configured. EMAIL_SERVER_USER, EMAIL_SERVER_PASSWORD, or EMAIL_TO are likely missing from .env file.");
    return {
      success: false,
      error: "Configuration Error: The email service is not configured correctly. Please check the server environment variables."
    };
  }
  
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true, 
    auth: {
      user: user,
      pass: pass,
    },
  });

  try {
    await transporter.sendMail({
      from: `"${name}" <${user}>`,
      to: to, 
      replyTo: email,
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
    console.error("Nodemailer Error:", error);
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
