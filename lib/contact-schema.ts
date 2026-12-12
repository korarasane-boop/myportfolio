import { z } from "zod";

export const SUBJECTS = ["job", "internship", "freelance", "collaboration", "podcast", "other"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "name").max(100, "name"),
  email: z.string().trim().max(200, "email").email("email"),
  subject: z.enum(SUBJECTS),
  message: z.string().trim().min(20, "message").max(5000, "message"),
  consent: z.literal("on", { message: "consent" }),
  lang: z.enum(["en", "fr"]),
});
export type ContactInput = z.infer<typeof contactSchema>;
