import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, vi } from "vitest";

import { useNavigate } from "react-router-dom";
import { login } from "../../src/services/authentication";
import { LoginPage } from "../../src/pages/Login/LoginPage";
import { UserProvider } from "../../src/context/UserContext";

const loginUserMock = vi.fn();
const logoutUserMock = vi.fn();
const navigateMock = vi.fn();

vi.mock("react-router-dom", () => ({
  useNavigate: () => navigateMock,
}));

//  Mock the login function
vi.mock("../../src/services/authentication", () => ({
  login: vi.fn(),
}));

// Mock UserContext
vi.mock("../../src/context/UserContext", () => ({
  useUser: () => ({
    loginUser: loginUserMock,
    logoutUser: logoutUserMock,
    token: null,
    user: null,
    isLoggedIn: false,
    initialized: true,
  }),
  UserProvider: ({ children }) => <div>{children}</div>,
}));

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
    render(
      <UserProvider>
        <LoginPage />
      </UserProvider>
    );
  });

  test("allows a user to login", async () => {
    await completeLoginForm();

    expect(loginUserMock).toHaveBeenCalledWith("test@email.com", "1234");
  });

  test("navigates to /posts on successful login", async () => {
    login.mockResolvedValue("secrettoken123");
    const navigateMock = useNavigate();

    await completeLoginForm();

    expect(navigateMock).toHaveBeenCalledWith("/posts");
  });

  test("shows error if email imput is empty", async () => {
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Password:"), "1234");
    await user.click(screen.getByRole("submit-button"));

    expect(
      screen.getByText(/Please enter a valid email address/i)
    ).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });
  test("shows error if password input is empty", async () => {
    const user = userEvent.setup();

    await user.type(screen.getByLabelText("Email:"), "jandoes@mail.com");
    await user.click(screen.getByRole("submit-button"));

    expect(screen.getByText(/Please enter your password/i)).toBeInTheDocument();
    expect(login).not.toHaveBeenCalled();
  });
  test("shows error if invalid email format has been provided", async () => {
    const user = userEvent.setup();
    await user.type(screen.getByLabelText("Email:"), "jandoesmail.com");
    await user.type(screen.getByLabelText("Password:"), "1234");
    await user.click(screen.getByRole("submit-button"));

    expect(
      screen.getByText(/Please enter a valid email address/i)
    ).toBeTruthy();

    expect(login).not.toHaveBeenCalled();
  });
  test("shows 'invalid email or password' when no token is returned", async () => {
    loginUserMock.mockRejectedValue(new Error("Invalid email or password"));

    const user = userEvent.setup();
    await user.type(screen.getByLabelText("Email:"), "test@email.com");
    await user.type(screen.getByLabelText("Password:"), "1234");
    await user.click(screen.getByRole("submit-button"));

    expect(
      await screen.findByText(/Invalid email or password/i)
    ).toBeInTheDocument();

    expect(loginUserMock).toHaveBeenCalledWith("test@email.com", "1234");
  });

  test("clears error message when valid credentials are entered", async () => {
    const user = userEvent.setup();

    // First trigger err
    await user.type(screen.getByLabelText("Email:"), "bademail");
    await user.type(screen.getByLabelText("Password:"), "1234");
    await user.click(screen.getByRole("submit-button"));
    expect(
      screen.getByText(/Please enter a valid email address/i)
    ).toBeInTheDocument();

    // Now email is fixed
    await user.clear(screen.getByLabelText("Email:"));
    await user.type(screen.getByLabelText("Email:"), "test@email.com");
    await user.click(screen.getByRole("submit-button"));

    // Error message should disappear
    expect(
      screen.queryByText(/Please enter a valid email address/i)
    ).toBeNull();
  });

  test("navigates to /signup when signup button is clicked", async () => {
    const navigateMock = useNavigate();
    const user = userEvent.setup();

    await user.click(screen.getByRole("button", { name: /sign up/i }));

    expect(navigateMock).toHaveBeenCalledWith("/signup");
  });
});
