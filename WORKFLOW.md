# Workflow Comparison: Single Prompt vs. Structured AI Engineering

## Purpose

This document compares two AI-generated sign-up page implementations for the same Next.js 16 project. The goal is to evaluate how prompting strategy — vague vs. structured with planning, constraints, and verification — influences code quality, maintainability, and reliability.

## Implementation Overview

**Round One** (`round-one`): Generated from a single vague prompt. It produced two main files — a 629-line monolithic `src/app/signup/page.tsx` and a server action. The implementation used `useActionState`, manual `useState` management for each field, and duplicated validation logic between client and server without consistent rules. No tests were generated.

**Round Two** (`round-two`): Generated from a detailed prompt with planning, constraints, and verification steps. It introduced a centralized Zod schema in `lib/`, reusable components such as `FormField`, `PasswordField`, and `SocialButton`, a separated `SignUpForm` component, and two test suites containing 22 tests.

## Comparative Analysis

### Correctness

Round-one created a visually functional page but introduced implementation issues such as using `window.location.reload()` after submission and `alert()` for social login feedback. These approaches create unnecessary UX and maintainability problems. Round-two handled state transitions more predictably by separating validation, UI, and submission responsibilities.

### Accessibility

Round-one included basic `<label>` elements but lacked complete accessibility support for validation feedback. Error messages were not connected to inputs using attributes such as `aria-describedby` and `aria-invalid`.

Round-two improved accessibility by linking inputs with their validation messages, marking invalid fields correctly, using `role="alert"` for errors, and applying `aria-live="polite"` for success feedback.

### Validation and Edge Cases

Round-one duplicated validation logic across client and server. The password strength meter evaluated four criteria (length, number, special character, and mixed case), while the server validation only checked three criteria. For example, `"Password1"` scored as good on the strength meter but failed submission because it did not contain a special character.

Round-two solved this issue by centralizing validation rules in a shared Zod schema using `superRefine` for password confirmation and input normalization with `.toLowerCase()` and `.trim()`.

### Code Quality and Maintainability

Round-one's 629-line component combined layout, form state, validation, and password strength logic in a single file, making future changes harder.

Round-two separated responsibilities into focused modules: validation schemas in `lib/`, reusable inputs in `components/ui/`, form logic in components, and the route inside `app/sign-up/`.

### Review and Debugging Effort

Round-one required more manual review because issues were hidden inside a large component. It also introduced a `clearedFields` workaround to hide server errors after edits.

Round-two required more planning upfront but reduced debugging effort because the implementation followed clear constraints and included verification through generated tests.

## AI Mistake Identified

The main mistake found in round-one was inconsistent password validation. The client-side password strength indicator and server validation used different rules, causing a confusing user experience. This was corrected in round-two by using a single source of truth through the Zod schema.

## Lesson Learned

This exercise demonstrated that AI output quality depends heavily on the quality of instructions provided. A vague prompt can generate code that works visually but hides maintainability, accessibility, and consistency problems.

A structured workflow with planning, constraints, and verification guides AI toward more reliable solutions. Using AI effectively is not about accepting generated code blindly, but about directing, reviewing, testing, and improving the result as you would when collaborating with another engineer.
