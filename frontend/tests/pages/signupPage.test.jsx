import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, vi } from "vitest";

import { useNavigate } from "react-router-dom";
import { signup } from "../../src/services/authentication";

import { SignupPage } from "../../src/pages/Signup/SignupPage";

// Mocking React Router's useNavigate function
vi.mock("react-router-dom", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return { useNavigate: useNavigateMock };
});

// Mocking the signup service
vi.mock("../../src/services/authentication", () => {
  const signupMock = vi.fn();
  return { signup: signupMock };
});

// Reusable function for filling out signup form
async function completeSignupForm() {
  const user = userEvent.setup();

  const firstNameEl = screen.getByLabelText("First Name:");
  const lastNameEl = screen.getByLabelText("Last Name:");
  const emailInputEl = screen.getByLabelText("Email:");
  const passwordInputEl = screen.getByLabelText("Password:");
  const confirmPasswordEl = screen.getByLabelText("Confirm Password:");
  const submitButtonEl = screen.getByRole("submit-button");

  await user.type(firstNameEl, "John");
  await user.type(lastNameEl, "Doe");
  await user.type(emailInputEl, "test@email.com");
  await user.type(passwordInputEl, "Test1234!");
  await user.type(confirmPasswordEl, "Test1234!");
  await user.click(submitButtonEl);
}

describe("Signup Page", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  test("allows a user to signup", async () => {
    render(<SignupPage />);

    await completeSignupForm();

    expect(signup).toHaveBeenCalledWith(
      "test@email.com",
      "Test1234!",
      "John",
      "Doe"
    );
  });

  test("navigates to /login on successful signup", async () => {
    render(<SignupPage />);

    const navigateMock = useNavigate();

    await completeSignupForm();

    expect(navigateMock).toHaveBeenCalledWith("/");
  });

  test("navigates to /signup on unsuccessful signup", async () => {
    render(<SignupPage />);

    signup.mockRejectedValue(new Error("Error signing up"));
    const navigateMock = useNavigate();

    await completeSignupForm();

    expect(navigateMock).toHaveBeenCalledWith("/signup");
  });
  describe("password validation", () => {
    test("shows error for password shorter than 8 characters", async () => {
      render(<SignupPage />);
      const user = userEvent.setup();

      await user.type(screen.getByLabelText("First Name:"), "John");
      await user.type(screen.getByLabelText("Last Name:"), "Doe");
      await user.type(screen.getByLabelText("Email:"), "test@email.com");
      await user.type(screen.getByLabelText("Password:"), "Test1!");
      await user.type(screen.getByLabelText("Confirm Password:"), "Test1!");
      await user.click(screen.getByRole("submit-button"));

      await user.click(screen.getByRole("submit-button"));

      expect(
        screen.getByText(/Password invalid.*At least 8 characters/)
      ).toBeDefined();
      expect(signup).not.toHaveBeenCalled();
    });
    test("shows error for password without uppercase letter", async () => {
      render(<SignupPage />);

      const user = userEvent.setup();
      await user.type(screen.getByLabelText("First Name:"), "John");
      await user.type(screen.getByLabelText("Last Name:"), "Doe");
      await user.type(screen.getByLabelText("Email:"), "test@email.com");
      await user.type(screen.getByLabelText("Password:"), "test1234!");
      await user.type(screen.getByLabelText("Confirm Password:"), "test1234!");
      await user.click(screen.getByRole("submit-button"));

      expect(
        screen.getByText(/Password invalid.*At least one uppercase letter/)
      ).toBeDefined();
      expect(signup).not.toHaveBeenCalled();
    });

    test("shows error whe passwords don't match", async () => {
      render(<SignupPage />);
      const user = userEvent.setup();

      await user.type(screen.getByLabelText("First Name:"), "John");
      await user.type(screen.getByLabelText("Last Name:"), "Doe");
      await user.type(screen.getByLabelText("Email:"), "test@email.com");
      await user.type(screen.getByLabelText("Password:"), "Test1234!");
      await user.type(screen.getByLabelText("Confirm Password:"), "Test5678!");
      await user.click(screen.getByRole("submit-button"));

      expect(screen.getByText("Passwords do not match")).toBeDefined();
      expect(signup).not.toHaveBeenCalled();
    });
    test("shows success messages when passwords match", async () => {
      render(<SignupPage />);
      const user = userEvent.setup();

      await user.type(screen.getByLabelText("First Name:"), "John");
      await user.type(screen.getByLabelText("Last Name:"), "Doe");
      await user.type(screen.getByLabelText("Email:"), "test@email.com");
      await user.type(screen.getByLabelText("Password:"), "Test1234!");
      await user.type(screen.getByLabelText("Confirm Password:"), "Test1234!");
      await user.click(screen.getByRole("submit-button"));

      expect(screen.getByText("Passwords match")).toBeDefined();
    });
  });
  describe("Email Validation", () => {
    test("shows error for invalid email format", async () => {
      render(<SignupPage />);
      const user = userEvent.setup();

      await user.type(screen.getByLabelText("First Name:"), "John123");
      await user.type(screen.getByLabelText("Last Name:"), "Doe");
      await user.type(screen.getByLabelText("Email:"), "test@email.com");
      await user.type(screen.getByLabelText("Password:"), "Test1234!");
      await user.type(screen.getByLabelText("Confirm Password:"), "Test1234!");
      await user.click(screen.getByRole("submit-button"));

      expect(screen.getByText("Names must only contain letters")).toBeDefined();
      expect(signup).not.toHaveBeenCalled();
    });
    test("allows hyphens and apostrophes in names", async () => {
      render(<SignupPage />);
      const user = userEvent.setup();

      await user.type(screen.getByLabelText("First Name:"), "Mary-Jane");
      await user.type(screen.getByLabelText("Last Name:"), "O'Connor");
      await user.type(screen.getByLabelText("Email:"), "test@email.com");
      await user.type(screen.getByLabelText("Password:"), "Test1234!");
      await user.type(screen.getByLabelText("Confirm Password:"), "Test1234!");
      await user.click(screen.getByRole("submit-button"));

      expect(signup).toHaveBeenCalled();
    });
  });
});
