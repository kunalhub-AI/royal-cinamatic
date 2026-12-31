"use server";

import { headers } from "next/headers";
import { z } from "zod";
import nodemailer from "nodemailer";

const submissionTracker = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_SUBMISSIONS = 2;

async function getClientIp() {
  const currentHeaders = await headers();
  const forwardedFor = currentHeaders.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return currentHeaders.get("x-real-ip") || "unknown";
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const inquirySchema = z.object({
  planName: z.string().min(1).max(120),
  name: z.string().min(2, "Name is required.").max(120),
  email: z
    .string()
    .email("Invalid email address.")
    .max(160)
    .optional()
    .or(z.literal("")),
  phone: z.string().max(32).optional(),
  eventDate: z
    .string()
    .min(1, "Event date is required.")
    .max(32)
    .refine((value) => !Number.isNaN(Date.parse(value)), {
      message: "Please select a valid event date.",
    }),
  addOns: z.array(z.string().max(120)).max(20).default([]),
  description: z
    .string()
    .min(10, "Please provide a brief description (min. 10 characters).")
    .max(3000),
});

export async function submitInquiry(data: z.infer<typeof inquirySchema>) {
  const validatedFields = inquirySchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Invalid data provided.",
    };
  }

  const { name, email, phone, addOns, eventDate, description, planName } =
    validatedFields.data;

  const clientIp = await getClientIp();
  const clientKey =
    clientIp !== "unknown" ? clientIp : email || phone || "anonymous";
  const now = Date.now();
  const recentSubmissions = (submissionTracker.get(clientKey) ?? []).filter(
    (timestamp) => now - timestamp <= RATE_LIMIT_WINDOW_MS
  );

  if (recentSubmissions.length >= RATE_LIMIT_MAX_SUBMISSIONS) {
    return {
      success: false,
      error:
        "Rate limit exceeded. Please wait a minute before sending more inquiries.",
    };
  }

  submissionTracker.set(clientKey, [...recentSubmissions, now]);

  const user = process.env.EMAIL_SERVER_USER;
  const pass = process.env.EMAIL_SERVER_PASSWORD;
  const to = process.env.EMAIL_TO;

  const formattedEventDate = new Date(eventDate).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (!user || !pass || !to) {
    console.error(
      "Nodemailer is not configured. EMAIL_SERVER_USER, EMAIL_SERVER_PASSWORD, or EMAIL_TO are likely missing from .env file."
    );
    return {
      success: false,
      error:
        "Configuration Error: The email service is not configured correctly. Please check the server environment variables.",
    };
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: user,
      pass: pass,
    },
  });

  const safePlanName = escapeHtml(planName);
  const safeName = escapeHtml(name);
  const safeEmail = email ? escapeHtml(email) : "";
  const safePhone = phone ? escapeHtml(phone) : "";
  const safeEventDate = escapeHtml(formattedEventDate);
  const safeAddOns =
    addOns.length > 0
      ? addOns.map((item) => escapeHtml(item).replace(/\n/g, "<br>")).join("<br>")
      : "None";
  const safeDescription = escapeHtml(description).replace(/\n/g, "<br>");

  const emailHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            body {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol';
                background-color: #f4f4f4;
                margin: 0;
                padding: 0;
                color: #333;
            }
            .container {
                width: 100%;
                max-width: 600px;
                margin: 20px auto;
                background-color: #ffffff;
                border-radius: 8px;
                overflow: hidden;
                border: 1px solid #ddd;
            }
            .header {
                background-color: #202A2D;
                color: #ffffff;
                padding: 20px;
                text-align: center;
            }
            .header h1 {
                margin: 0;
                font-size: 24px;
                color: #66BBDB;
            }
            .content {
                padding: 30px;
            }
            .content h2 {
                color: #202A2D;
                font-size: 20px;
            }
            .info-table {
                width: 100%;
                border-collapse: collapse;
                margin-bottom: 20px;
            }
            .info-table td {
                padding: 12px 0;
                border-bottom: 1px solid #eee;
            }
            .info-table td.label {
                font-weight: bold;
                width: 120px;
                color: #555;
            }
            .description-box {
                background-color: #f9f9f9;
                border: 1px solid #eee;
                border-radius: 4px;
                padding: 15px;
                margin-top: 10px;
            }
            .footer {
                text-align: center;
                padding: 20px;
                font-size: 12px;
                color: #777;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>New Project Inquiry</h1>
            </div>
            <div class="content">
                <h2>${safePlanName}</h2>
                <table class="info-table">
                    <tr>
                        <td class="label">Name:</td>
                        <td>${safeName}</td>
                    </tr>
                    ${
                      safeEmail
                        ? `<tr><td class="label">Email:</td><td><a href="mailto:${safeEmail}" style="color: #66BBDB;">${safeEmail}</a></td></tr>`
                        : ""
                    }
                    ${
                      safePhone
                        ? `<tr><td class="label">Phone:</td><td>${safePhone}</td></tr>`
                        : ""
                    }
                    <tr>
                        <td class="label">Event Date:</td>
                        <td>${safeEventDate}</td>
                    </tr>
                    <tr>
                        <td class="label">Add-On Services:</td>
                        <td>${safeAddOns}</td>
                    </tr>
                </table>
                <h3>Project Description</h3>
                <div class="description-box">
                    <p>${safeDescription}</p>
                </div>
            </div>
        </div>
        <div class="footer">
            ROYAL VISUALS & ADS
        </div>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: `"ROYAL VISUALS & ADS Inquiry" <${user}>`,
      to: to,
      ...(email ? { replyTo: email } : {}),
      subject: `New Project Inquiry: ${planName} from ${name}`,
      html: emailHtml,
    });
    return { success: true };
  } catch (error) {
    console.error("Nodemailer Error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "An unknown error occurred.";
    return {
      success: false,
      error: `Email provider error: ${errorMessage}`,
    };
  }
}
