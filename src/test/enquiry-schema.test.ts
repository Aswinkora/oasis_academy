import { describe, expect, it } from "vitest";
import { enquirySchema } from "@/lib/enquiry";

const valid = {
  studentName: "Asha",
  parentName: "Ravi Kumar",
  phone: "+91 98765 43210",
  email: "",
  classLevel: "8",
  contactMethod: "whatsapp",
  message: "",
};

describe("admission enquiry rules", () => {
  it("accepts a complete enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("only accepts classes 5 to 10", () => {
    expect(enquirySchema.safeParse({ ...valid, classLevel: "4" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, classLevel: "11" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, classLevel: "5" }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...valid, classLevel: "10" }).success).toBe(true);
  });

  it("requires student name, parent name and phone", () => {
    expect(enquirySchema.safeParse({ ...valid, studentName: "" }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, parentName: " " }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...valid, phone: "abc" }).success).toBe(false);
  });

  it("requires an email when email is the preferred contact method", () => {
    expect(enquirySchema.safeParse({ ...valid, contactMethod: "email" }).success).toBe(false);
    expect(
      enquirySchema.safeParse({ ...valid, contactMethod: "email", email: "parent@example.com" }).success,
    ).toBe(true);
  });
});
