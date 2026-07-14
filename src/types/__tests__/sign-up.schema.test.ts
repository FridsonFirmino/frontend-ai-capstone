import { describe, it, expect } from "vitest";
import { signUpSchema } from "../sign-up.schema";

const validData = {
  fullName: "Jane Doe",
  email: "jane@example.com",
  password: "Password1",
  confirmPassword: "Password1",
};

describe("signUpSchema", () => {
  describe("valid data", () => {
    it("passes with correct input", () => {
      const result = signUpSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it("lowercases the email", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        email: "Jane@EXAMPLE.COM",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.email).toBe("jane@example.com");
      }
    });

    it("trims whitespace from fullName", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        fullName: "  Jane Doe  ",
      });
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.fullName).toBe("Jane Doe");
      }
    });
  });

  describe("fullName", () => {
    it("rejects an empty full name", () => {
      const result = signUpSchema.safeParse({ ...validData, fullName: "" });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.fullName).toBeDefined();
      }
    });

    it("rejects a single-character name", () => {
      const result = signUpSchema.safeParse({ ...validData, fullName: "J" });
      expect(result.success).toBe(false);
    });

    it("rejects names over 100 characters", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        fullName: "A".repeat(101),
      });
      expect(result.success).toBe(false);
    });
  });

  describe("email", () => {
    it("rejects an empty email", () => {
      const result = signUpSchema.safeParse({ ...validData, email: "" });
      expect(result.success).toBe(false);
    });

    it("rejects a malformed email", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        email: "not-an-email",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const emailErrors = result.error.flatten().fieldErrors.email;
        expect(emailErrors).toBeDefined();
        expect(emailErrors![0]).toMatch(/valid email/i);
      }
    });

    it("rejects email without a domain", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        email: "user@",
      });
      expect(result.success).toBe(false);
    });
  });

  describe("password", () => {
    it("rejects a password shorter than 8 characters", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        password: "Ab1",
        confirmPassword: "Ab1",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const errs = result.error.flatten().fieldErrors.password;
        expect(errs?.some((e) => /8 characters/i.test(e))).toBe(true);
      }
    });

    it("rejects a password without an uppercase letter", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        password: "password1",
        confirmPassword: "password1",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const errs = result.error.flatten().fieldErrors.password;
        expect(errs?.some((e) => /uppercase/i.test(e))).toBe(true);
      }
    });

    it("rejects a password without a lowercase letter", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        password: "PASSWORD1",
        confirmPassword: "PASSWORD1",
      });
      expect(result.success).toBe(false);
    });

    it("rejects a password without a number", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        password: "Password",
        confirmPassword: "Password",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const errs = result.error.flatten().fieldErrors.password;
        expect(errs?.some((e) => /number/i.test(e))).toBe(true);
      }
    });
  });

  describe("confirmPassword", () => {
    it("rejects when passwords do not match", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        confirmPassword: "DifferentPassword1",
      });
      expect(result.success).toBe(false);
      if (!result.success) {
        const errs = result.error.flatten().fieldErrors.confirmPassword;
        expect(errs?.some((e) => /do not match/i.test(e))).toBe(true);
      }
    });

    it("rejects an empty confirmPassword", () => {
      const result = signUpSchema.safeParse({
        ...validData,
        confirmPassword: "",
      });
      expect(result.success).toBe(false);
    });
  });
});
