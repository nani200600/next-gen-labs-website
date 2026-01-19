import { Router, Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../db/client";
import { sendAdminAlert, sendAutoReply } from "../services/email";

const router = Router();

const contactSchema = z.object({
  schoolName: z.string().min(1, "School name is required").max(200, "School name is too long"),
  contactPerson: z.string().min(1, "Contact person name is required").max(200, "Name is too long"),
  email: z.string().email("Invalid email address").max(200, "Email is too long"),
  phone: z.string().max(20, "Phone number is too long").optional().nullable(),
  message: z.string().min(10, "Message must be at least 10 characters").max(5000, "Message is too long"),
});

type ContactRequest = z.infer<typeof contactSchema>;

/**
 * POST /api/contact
 * Submit a contact form
 */
router.post("/", async (req: Request, res: Response) => {
  try {
    // Validate input
    const validationResult = contactSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        details: validationResult.error.errors.map((err) => ({
          field: err.path.join("."),
          message: err.message,
        })),
      });
    }

    const data: ContactRequest = validationResult.data;

    // Sanitize phone number (remove any non-digit characters except +)
    const sanitizedPhone = data.phone
      ? data.phone.replace(/[^\d+]/g, "").trim() || null
      : null;

    // Save to database
    const submission = await prisma.contactSubmission.create({
      data: {
        schoolName: data.schoolName.trim(),
        contactPerson: data.contactPerson.trim(),
        email: data.email.trim().toLowerCase(),
        phone: sanitizedPhone,
        message: data.message.trim(),
      },
    });

    // Send emails (don't await auto-reply to avoid blocking)
    try {
      await sendAdminAlert(submission);
      // Send auto-reply in background (don't await)
      sendAutoReply(submission).catch((err) => {
        console.error("Auto-reply email failed:", err);
      });
    } catch (emailError) {
      // Log email error but still return success since data was saved
      console.error("Email notification failed:", emailError);
      // In production, you might want to queue this for retry
    }

    return res.status(201).json({
      success: true,
      message: "Thank you for your message. We'll get back to you soon!",
    });
  } catch (error) {
    console.error("Contact form submission error:", error);
    
    // Handle database errors
    if (error instanceof Error) {
      return res.status(500).json({
        success: false,
        error: "Failed to process your submission. Please try again later.",
      });
    }

    return res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
});

export default router;
