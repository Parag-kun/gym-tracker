import nodemailer from "nodemailer";
import { env } from "@/utils/env.js";
import { logger } from "@/utils/logger.js";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_PORT === 465,
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASS,
  },
});

export const sendOtpEmail = async (to: string, otp: string) => {
  try {
    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e1e1e1; border-radius: 8px;">
        <h2 style="color: #333; text-align: center;">Gym Tracker</h2>
        <p style="font-size: 16px; color: #555;">Hello,</p>
        <p style="font-size: 16px; color: #555;">Use the following One-Time Password (OTP) to sign in to your account. This code is valid for <b>${env.OTP_EXPIRY_MINUTES} minutes</b>.</p>
        <div style="text-align: center; margin: 30px 0;">
          <span style="font-size: 32px; font-weight: bold; color: #3b82f6; letter-spacing: 5px; background: #f0f7ff; padding: 10px 20px; border-radius: 4px;">${otp}</span>
        </div>
        <p style="font-size: 14px; color: #888; text-align: center;">If you did not request this, please ignore this email.</p>
      </div>
    `;

    const info = await transporter.sendMail({
      from: env.SMTP_FROM,
      to,
      subject: `OTP Verification from Gym Tracker`,
      text: `Your Gym Tracker OTP is ${otp}. It expires in ${env.OTP_EXPIRY_MINUTES} minutes.`,
      html: htmlContent,
    });

    logger.info(`OTP email sent successfully to ${to}: ${info.messageId}`);

    return info;
  } catch (error) {
    logger.error(error, `Error sending OTP email to ${to}:`);

    throw new Error("Failed to send verification email");
  }
};
