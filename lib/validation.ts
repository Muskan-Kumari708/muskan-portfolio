import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters.").max(80),
  email: z.email("Enter a valid email address.").max(254),
  message: z
    .string()
    .trim()
    .min(10, "Enter at least 10 characters.")
    .max(2000, "Message must be 2,000 characters or fewer."),
  website: z.string().max(0).optional(),
});

export const adminLoginSchema = z.object({
  username: z.string().trim().min(1, "Enter your username.").max(100),
  password: z.string().min(1, "Enter your password.").max(256),
});

export const secureUrlSchema = z
  .string()
  .trim()
  .refine((value) => value === "" || value.startsWith("https://"), {
    message: "Enter a URL starting with https://.",
  });

export type ContactInput = z.infer<typeof contactSchema>;
export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
