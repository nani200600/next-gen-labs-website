import { Resend } from "resend";
import { env } from "../config/env";

const resend = new Resend(env.RESEND_API_KEY);

interface ContactSubmissionData {
  schoolName: string;
  contactPerson: string;
  email: string;
  phone?: string | null;
  message: string;
  createdAt: Date;
}

/**
 * Send email alert to admin when a contact form is submitted
 */
export async function sendAdminAlert(data: ContactSubmissionData): Promise<void> {
  const phoneDisplay = data.phone ? `Phone: ${data.phone}` : "Phone: Not provided";
  const timestamp = new Date(data.createdAt).toLocaleString("en-US", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  });

  try {
    await resend.emails.send({
      from: env.FROM_EMAIL,
      to: env.ADMIN_EMAIL,
      subject: `New Contact Form Submission: ${data.schoolName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #0a0a0b; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 20px; border-radius: 0 0 8px 8px; }
              .field { margin-bottom: 15px; }
              .label { font-weight: 600; color: #555; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; }
              .value { margin-top: 5px; color: #333; }
              .message-box { background: white; padding: 15px; border-left: 4px solid #0a0a0b; margin-top: 10px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1 style="margin: 0;">New Contact Form Submission</h1>
              </div>
              <div class="content">
                <div class="field">
                  <div class="label">School Name</div>
                  <div class="value">${escapeHtml(data.schoolName)}</div>
                </div>
                <div class="field">
                  <div class="label">Contact Person</div>
                  <div class="value">${escapeHtml(data.contactPerson)}</div>
                </div>
                <div class="field">
                  <div class="label">Email</div>
                  <div class="value"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></div>
                </div>
                <div class="field">
                  <div class="label">Phone</div>
                  <div class="value">${data.phone ? escapeHtml(data.phone) : "Not provided"}</div>
                </div>
                <div class="field">
                  <div class="label">Message</div>
                  <div class="message-box">${escapeHtml(data.message).replace(/\n/g, "<br>")}</div>
                </div>
                <div class="field">
                  <div class="label">Submitted At</div>
                  <div class="value">${timestamp}</div>
                </div>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
New Contact Form Submission

School Name: ${data.schoolName}
Contact Person: ${data.contactPerson}
Email: ${data.email}
${phoneDisplay}
Submitted At: ${timestamp}

Message:
${data.message}
      `.trim(),
    });
  } catch (error) {
    console.error("Failed to send admin alert email:", error);
    throw new Error("Failed to send notification email");
  }
}

/**
 * Send auto-reply confirmation email to the person who submitted the form
 */
export async function sendAutoReply(data: ContactSubmissionData): Promise<void> {
  try {
    await resend.emails.send({
      from: env.FROM_EMAIL,
      to: data.email,
      subject: "Thank you for contacting Next Gen Labs",
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .content { background: #f9f9f9; padding: 30px; border-radius: 8px; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="content">
                <h1 style="margin-top: 0;">Thank you for reaching out!</h1>
                <p>Hi ${escapeHtml(data.contactPerson)},</p>
                <p>Thank you for contacting Next Gen Labs. We've received your message and our team will get back to you shortly.</p>
                <p>We appreciate your interest in our services and look forward to connecting with you.</p>
                <p style="margin-top: 30px;">
                  Best regards,<br>
                  The Next Gen Labs Team
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
      text: `
Thank you for reaching out!

Hi ${data.contactPerson},

Thank you for contacting Next Gen Labs. We've received your message and our team will get back to you shortly.

We appreciate your interest in our services and look forward to connecting with you.

Best regards,
The Next Gen Labs Team
      `.trim(),
    });
  } catch (error) {
    // Log error but don't fail the request if auto-reply fails
    console.error("Failed to send auto-reply email:", error);
  }
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}
