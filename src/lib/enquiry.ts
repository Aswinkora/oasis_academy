import { z } from "zod";

export const CLASS_OPTIONS = [5, 6, 7, 8, 9, 10] as const;

export const CONTACT_METHODS = [
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "email", label: "Email" },
] as const;

export const enquirySchema = z
  .object({
    studentName: z
      .string()
      .trim()
      .min(2, "Please enter the student's name")
      .max(100, "Name must be under 100 characters"),
    parentName: z
      .string()
      .trim()
      .min(2, "Please enter the parent or guardian's name")
      .max(100, "Name must be under 100 characters"),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\-\s()]{7,20}$/, "Please enter a valid phone number")
      .refine((v) => v.replace(/\D/g, "").length >= 7, "Please enter a valid phone number"),
    email: z
      .string()
      .trim()
      .max(255, "Email must be under 255 characters")
      .email("Please enter a valid email address")
      .optional()
      .or(z.literal("")),
    classLevel: z.coerce
      .number({ invalid_type_error: "Please select a class" })
      .int()
      .min(5, "Please select a class from 5 to 10")
      .max(10, "Please select a class from 5 to 10"),
    contactMethod: z.enum(["phone", "whatsapp", "email"], {
      errorMap: () => ({ message: "Please choose how we should contact you" }),
    }),
    message: z.string().trim().max(1000, "Message must be under 1000 characters").optional(),
  })
  .superRefine((val, ctx) => {
    if (val.contactMethod === "email" && !val.email) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["email"],
        message: "Please add an email address so we can reply by email",
      });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryValues = z.output<typeof enquirySchema>;
