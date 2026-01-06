import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Contact form validation schema
const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  service: z.string().min(1),
  location: z.string().optional(),
  message: z.string().min(10),
  honeypot: z.string().max(0), // Should be empty (spam protection)
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const result = contactSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, phone, service, location, message, honeypot } = result.data;

    // Check honeypot (spam protection)
    if (honeypot) {
      // Silently accept but don't process spam
      return NextResponse.json({ success: true });
    }

    // Log the submission (replace with actual email sending in production)
    console.log("Contact form submission:", {
      name,
      email,
      phone,
      service,
      location,
      message,
      timestamp: new Date().toISOString(),
    });

    // TODO: Implement actual email sending
    // Options:
    // 1. Resend (https://resend.com)
    // 2. SendGrid
    // 3. Nodemailer with SMTP
    //
    // Example with Resend:
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    //
    // await resend.emails.send({
    //   from: 'Alpine Air <noreply@alpineair.ca>',
    //   to: 'info@alpineair.ca',
    //   subject: `New Quote Request: ${service}`,
    //   html: `
    //     <h2>New Contact Form Submission</h2>
    //     <p><strong>Name:</strong> ${name}</p>
    //     <p><strong>Email:</strong> ${email}</p>
    //     <p><strong>Phone:</strong> ${phone}</p>
    //     <p><strong>Service:</strong> ${service}</p>
    //     <p><strong>Location:</strong> ${location || 'Not specified'}</p>
    //     <p><strong>Message:</strong></p>
    //     <p>${message}</p>
    //   `,
    // });

    // For now, just return success
    return NextResponse.json({
      success: true,
      message: "Thank you for your message. We will get back to you soon!",
    });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}
