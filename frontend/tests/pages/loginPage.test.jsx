import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, vi } from "vitest";

import { useNavigate } from "react-router-dom";
import { login } from "../../src/services/authentication";

import { LoginPage } from "../../src/pages/Login/LoginPage";

// Mocking React Router's useNavigate function
vi.mock("react-router-dom", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return { useNavigate: useNavigateMock };
});

// Mocking the login service
vi.mock("../../src/services/authentication", () => {
  const loginMock = vi.fn();
  return { login: loginMock };
});

// Reusable function for filling out login form
async function completeLoginForm() {
  const user = userEvent.setup();

  const emailInputEl = screen.getByLabelText("Email:");
  const passwordInputEl = screen.getByLabelText("Password:");
  const submitButtonEl = screen.getByRole("submit-button");

  await user.type(emailInputEl, "test@email.com");
  await user.type(passwordInputEl, "1234");
  await user.click(submitButtonEl);
}

describe("Login Page", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    render(<LoginPage />)
  });

  test("allows a user to login", async () => {
    

    await completeLoginForm();

    expect(login).toHaveBeenCalledWith("test@email.com", "1234");
  });

  test("navigates to /posts on successful login", async () => {
    

    login.mockResolvedValue("secrettoken123");
    const navigateMock = useNavigate();

    await completeLoginForm();

    expect(navigateMock).toHaveBeenCalledWith("/posts");
  });

  test("navigates to /login on unsuccessful login", async () => {
    

    login.mockRejectedValue(new Error("Error logging in"));
    const navigateMock = useNavigate();

    await completeLoginForm();

    expect(navigateMock).toHaveBeenCalledWith("/login");
  });
  test("shows error if email imput is empty", async () =>{
    
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Password:"), "1234");
    await user.click(screen.getByRole("submit-button"));

    expect(screen.getByText(/Please enter a valid email address/i)).to.exist;
    expect(login).not.toHaveBeenCalled();
  })
  test("shows error if password input is empty", async ()=>{
    
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Email:"), "jandoes@mail.com");
    await user.click(screen.getByRole("submit-button"));

    expect(screen.getByText(/Please enter your password/i)).to.exist;
    expect(login).not.toHaveBeenCalled();
  })
  test("shows error if invalid email format has been provided", async()=>{
    const user = userEvent.setup()
    await user.type(screen.getByLabelText("Email:"), "jandoesmail.com");
    await user.type(screen.getByLabelText("Password:"), "1234");
    await user.click(screen.getByRole("submit-button"));

    
    expect(screen.getByText(/Please enter a valid email address/i)).toBeTruthy()
    
    expect(login).not.toHaveBeenCalled()

  })
  test("shows 'invalid email or password' when no tokin is returned", async () => {
  login.mockResolvedValue(null); //no token here

  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Email:"), "test@email.com");
  await user.type(screen.getByLabelText("Password:"), "1234");
  await user.click(screen.getByRole("submit-button"));

  expect(screen.getByText(/Invalid email or password/i)).to.exist;
  expect(login).toHaveBeenCalledWith("test@email.com", "1234");
});

test("clears error message when valid credentials are entered", async () => {
  const user = userEvent.setup();

  // First trigger err
  await user.type(screen.getByLabelText("Email:"), "bademail");
  await user.type(screen.getByLabelText("Password:"), "1234");
  await user.click(screen.getByRole("submit-button"));
  expect(screen.getByText(/Please enter a valid email address/i)).to.exist;

  // Now email is fixed
  await user.clear(screen.getByLabelText("Email:"));
  await user.type(screen.getByLabelText("Email:"), "test@email.com");
  await user.click(screen.getByRole("submit-button"));

  // Error message should disappear
  expect(screen.queryByText(/Please enter a valid email address/i)).toBeNull();
});

test("navigates to /signup when signup button is clicked", async () => {
  const navigateMock = useNavigate();
  const user = userEvent.setup();

  await user.click(screen.getByRole("button", { name: /sign up/i }));

  expect(navigateMock).toHaveBeenCalledWith("/signup");
});


  
});
