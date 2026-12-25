import { z } from "zod";
import { districts } from "@/lib/delivery";

/** Accepts Bangla digits, spaces, dashes and the +88 prefix. */
export function normalizePhone(value: string) {
  return value
    .replace(/[০-৯]/g, (digit) => String(digit.charCodeAt(0) - 0x09e6))
    .replace(/\D/g, "")
    .replace(/^(00)?88(?=0)/, "");
}

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .transform(normalizePhone)
    .pipe(
      z
        .string()
        .regex(/^01[3-9]\d{8}$/, "Enter an 11-digit mobile number, like 01712345678"),
    ),
  district: z
    .string()
    .refine((value) => districts.includes(value), "Please choose your district"),
  address: z
    .string()
    .trim()
    .min(8, "Please add your house, road or village, and thana")
    .max(400),
  note: z.string().trim().max(400).optional(),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;
export type CheckoutData = z.output<typeof checkoutSchema>;
