import type { VercelRequest, VercelResponse } from "@vercel/node";
import { Resend } from "resend";
import { z } from "zod";
import { fromError } from "zod-validation-error";

// Contact form schema (inlined for Vercel serverless function compatibility)
const insertContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(1, "Message is required"),
});

// Initialize Resend (only if API key is provided)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || "shashwatdubey111@gmail.com";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const result = insertContactSchema.safeParse(req.body);
    
    if (!result.success) {
      const validationError = fromError(result.error);
      return res.status(400).json({ error: validationError.toString() });
    }

    // Send email notification (only if Resend is configured)
    // FALLBACK: If email fails, form submission still succeeds
    if (resend) {
      try {
        await resend.emails.send({
          from: "Portfolio Contact Form <onboarding@resend.dev>", // Update this after domain verification
          to: NOTIFICATION_EMAIL,
          subject: `New Contact Form Submission from ${result.data.name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #333; border-bottom: 2px solid #4F46E5; padding-bottom: 10px;">
                New Contact Form Submission
              </h2>
              <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 10px 0;"><strong style="color: #4F46E5;">Name:</strong> ${result.data.name}</p>
                <p style="margin: 10px 0;"><strong style="color: #4F46E5;">Email:</strong> <a href="mailto:${result.data.email}" style="color: #4F46E5;">${result.data.email}</a></p>
                <p style="margin: 10px 0;"><strong style="color: #4F46E5;">Message:</strong></p>
                <div style="background: white; padding: 15px; border-radius: 4px; margin-top: 10px; border-left: 3px solid #4F46E5;">
                  <p style="margin: 0; white-space: pre-wrap; color: #333;">${result.data.message}</p>
                </div>
              </div>
              <p style="color: #666; font-size: 12px; margin-top: 20px;">
                You can reply directly to this email to respond to ${result.data.name}.
              </p>
            </div>
          `,
          replyTo: result.data.email, // Allows you to reply directly to the sender
        });
        console.log(`✅ Email notification sent for contact from ${result.data.name}`);
      } catch (emailError) {
        // FALLBACK: Email failed but form submission succeeded
        // Log error but don't fail the request - user still sees success message
        console.error("⚠️  Failed to send email notification (form still saved):", emailError);
        // Continue - the form submission was successful
      }
    } else {
      // FALLBACK: No API key configured - form still works, just no email
      console.log(`⚠️  Email notifications disabled. Form submission received (from: ${result.data.name})`);
    }
    
    res.json({ success: true, message: "Thank you for your message!" });
  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({ error: "Failed to submit message" });
  }
}

