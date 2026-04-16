import { eq, and, gt } from "drizzle-orm";
import { db } from "@/core/db/index.js";
import { BadRequestError } from "@/utils/error.js";
import { Users } from "@/core/db/schema.js";
import { generateOtp, generateOtpExpiry, signToken } from "./utils.js";
import { sendOtpEmail } from "@/services/email.js";

export const login = async (email: string) => {
  const otp = generateOtp();
  const otpExpiry = generateOtpExpiry();

  // Find or create user
  await db.insert(Users).values({ email, otp, otpExpiry }).onConflictDoUpdate({
    target: Users.email,
    set: { otp, otpExpiry },
  });

  // Send OTP email
  await sendOtpEmail(email, otp);

  return { message: "OTP sent successfully", email };
};

export const verifyOtp = async (email: string, otp: string) => {
  otp;

  const [user] = await db
    .select()
    .from(Users)
    .where(
      and(
        eq(Users.email, email),
        eq(Users.otp, otp),
        gt(Users.otpExpiry, new Date()),
      ),
    )
    .limit(1);

  if (!user) {
    throw new BadRequestError("Invalid or expired OTP");
  }

  // Clear OTP after successful verification
  await db
    .update(Users)
    .set({ otp: null, otpExpiry: null })
    .where(eq(Users.id, user.id));

  // Generate JWT
  const token = signToken({ id: user.id, email: user.email });

  return { token, user: { id: user.id, email: user.email } };
};
