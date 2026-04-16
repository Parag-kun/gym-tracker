import { Request } from "express";
import * as UserService from "./service.js";
import { asyncWrapper } from "@/utils/async-wrapper.js";
import { loginSchema, verifyOtpSchema } from "./schema.js";

export const login = asyncWrapper(async (req: Request) => {
  const { email } = loginSchema.parse(req.body);
  const result = await UserService.login(email);
  return { data: result, message: "Success" };
});

export const verifyOtp = asyncWrapper(async (req: Request) => {
  const { email, otp } = verifyOtpSchema.parse(req.body);
  const result = await UserService.verifyOtp(email, otp);
  return { data: result, message: "Logged in successfully" };
});
