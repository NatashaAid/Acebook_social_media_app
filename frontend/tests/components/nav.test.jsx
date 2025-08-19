import { render, screen } from "@testing-library/react";
import { UserProvider } from "../../src/context/UserContext";
import NavComponent from "../../src/components/NavComponent";
import { BrowserRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import userEvent from "@testing-library/user-event";

const mockedNavigate = vi.fn();

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockedNavigate,
  };
});

describe("Nav Component", () => {
  beforeEach(() => {
    mockedNavigate.mockReset(); // reset mock calls before each test
  });

  test("should render the nav component with all links", () => {
    render(
      <BrowserRouter>
        <UserProvider>
          <NavComponent />
        </UserProvider>
      </BrowserRouter>
    );

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Friends")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
  });

  test("should go to the login page if a user logs out", async () => {
    render(
      <BrowserRouter>
        <UserProvider>
          <NavComponent />
        </UserProvider>
      </BrowserRouter>
    );
    const logoutButton = screen.getByRole("button", { name: /logout/i });
    const user = userEvent.setup();

    await user.click(logoutButton);

    expect(mockedNavigate).toHaveBeenCalledWith("/");
  });
});
