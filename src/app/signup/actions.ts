"use server";

export interface SignupState {
  success?: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
    agreeTerms?: string[];
    global?: string;
  };
  values?: {
    name?: string;
    email?: string;
  };
}

export async function signupAction(
  prevState: SignupState | null,
  formData: FormData
): Promise<SignupState> {
  // Simulate network latency (1.5 seconds)
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const name = formData.get("name")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const password = formData.get("password")?.toString() || "";
  const confirmPassword = formData.get("confirmPassword")?.toString() || "";
  const agreeTerms = formData.get("agreeTerms") === "true" || formData.get("agreeTerms") === "on";

  const errors: NonNullable<SignupState["errors"]> = {};
  let hasErrors = false;

  // Name Validation
  if (!name) {
    errors.name = ["Name is required"];
    hasErrors = true;
  } else if (name.length < 2) {
    errors.name = ["Name must be at least 2 characters long"];
    hasErrors = true;
  }

  // Email Validation
  if (!email) {
    errors.email = ["Email is required"];
    hasErrors = true;
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errors.email = ["Please enter a valid email address"];
      hasErrors = true;
    } else if (email.toLowerCase() === "taken@example.com") {
      // Mock existing email check
      errors.email = ["This email address is already in use"];
      hasErrors = true;
    }
  }

  // Password Validation
  if (!password) {
    errors.password = ["Password is required"];
    hasErrors = true;
  } else {
    const passwordErrors: string[] = [];
    if (password.length < 8) {
      passwordErrors.push("Password must be at least 8 characters long");
    }
    if (!/[0-9]/.test(password)) {
      passwordErrors.push("Password must contain at least one number");
    }
    if (!/[^A-Za-z0-9]/.test(password)) {
      passwordErrors.push("Password must contain at least one special character");
    }
    if (passwordErrors.length > 0) {
      errors.password = passwordErrors;
      hasErrors = true;
    }
  }

  // Confirm Password Validation
  if (!confirmPassword) {
    errors.confirmPassword = ["Please confirm your password"];
    hasErrors = true;
  } else if (password !== confirmPassword) {
    errors.confirmPassword = ["Passwords do not match"];
    hasErrors = true;
  }

  // Agree Terms Validation
  if (!agreeTerms) {
    errors.agreeTerms = ["You must agree to the Terms of Service and Privacy Policy"];
    hasErrors = true;
  }

  if (hasErrors) {
    return {
      success: false,
      errors,
      values: { name, email },
    };
  }

  // Success case
  return {
    success: true,
    values: { name, email },
  };
}
