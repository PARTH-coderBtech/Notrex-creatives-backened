import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); // 👈 YE MISSING THA

export const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, // SAME NAME
    pass: process.env.EMAIL_PASS,
  },
});
