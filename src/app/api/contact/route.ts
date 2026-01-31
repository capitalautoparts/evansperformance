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

    // Send email via Web3Forms (free tier: 250 emails/month)
    const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY;

    if (!web3formsKey) {
      console.error("WEB3FORMS_ACCESS_KEY not configured");
      // Still return success to user but log the error
      return NextResponse.json({
        success: true,
        message: "Thank you for your message. We will get back to you soon!",
      });
    }

    // Build FormData for Web3Forms (more reliable than JSON)
    const formData = new FormData();
    formData.append("access_key", web3formsKey);
    formData.append("subject", `New Quote Request: ${service} - Evan's Performance`);
    formData.append("from_name", "Evan's Performance Website");
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("service", service);
    formData.append("location", location || "Not specified");
    formData.append("message", message);

    const web3formsResponse = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const web3formsData = await web3formsResponse.json();

    if (!web3formsData.success) {
      console.error("Web3Forms error:", web3formsData);
      // Still return success to not confuse the user
    }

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
