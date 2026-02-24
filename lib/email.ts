import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendPasswordResetEmail(
  email: string,
  resetToken: string
): Promise<void> {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/reset-password?token=${resetToken}`;
  
  const fromEmail = process.env.EMAIL_FROM || "noreply@yourdomain.com";
  
  // Check if RESEND_API_KEY is configured
  if (!process.env.RESEND_API_KEY) {
    // Fallback to console logging if no API key is configured
    console.log("=".repeat(50));
    console.log("PASSWORD RESET EMAIL (Development Mode)");
    console.log("=".repeat(50));
    console.log(`To: ${email}`);
    console.log(`Reset Link: ${resetUrl}`);
    console.log("NOTE: Set RESEND_API_KEY in .env to send actual emails");
    console.log("=".repeat(50));
    return;
  }

  try {
    await resend.emails.send({
      from: fromEmail,
      to: email,
      subject: "Reset your password",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2>Password Reset Request</h2>
          <p>You requested a password reset. Click the button below to reset your password:</p>
          <a href="${resetUrl}" style="display: inline-block; background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; margin: 16px 0;">
            Reset Password
          </a>
          <p>Or copy and paste this link in your browser:</p>
          <p style="word-break: break-all;">${resetUrl}</p>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this, please ignore this email.</p>
        </div>
      `,
    });
    
    console.log("Password reset email sent successfully to:", email);
  } catch (error) {
    console.error("Failed to send password reset email:", error);
    throw new Error("Failed to send password reset email");
  }
}

export function generateResetToken(): string {
  // Generate a secure random token
  const buffer = new Uint8Array(32);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(buffer);
  } else {
    // Fallback for Node.js < 18
    for (let i = 0; i < 32; i++) {
      buffer[i] = Math.floor(Math.random() * 256);
    }
  }
  
  return Array.from(buffer, byte => byte.toString(16).padStart(2, '0')).join('');
}
