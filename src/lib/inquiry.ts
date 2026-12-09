import { z } from "zod";
import { series } from "@/content/catalog";

const seriesIds = series.map((item) => item.id) as [string, ...string[]];

export const inquirySchema = z
  .object({
    name: z.string().trim().min(1).max(80),
    company: z.string().trim().min(1).max(120),
    phone: z.string().trim().max(40).optional().default(""),
    email: z.string().trim().max(120).optional().default(""),
    seriesId: z.enum(seriesIds).optional(),
    message: z.string().trim().min(10).max(1000),
    locale: z.enum(["zh", "en", "ja", "ko", "de", "es"]),
    website: z.string().max(0),
  })
  .refine((value) => value.phone.length > 0 || value.email.length > 0, {
    message: "contact",
    path: ["phone"],
  });

export type InquiryInput = z.infer<typeof inquirySchema>;
