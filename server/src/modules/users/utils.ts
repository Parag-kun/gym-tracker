import jwt from "jsonwebtoken";
import { env } from "@/utils/env.js";

export const signToken = (payload: Record<string, unknown>) => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, env.JWT_SECRET);
};

export const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const generateOtpExpiry = () => {
  return new Date(Date.now() + env.OTP_EXPIRY_MINUTES * 60000);
};
