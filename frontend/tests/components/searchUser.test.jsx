import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SearchUser from "../../src/components/SearchUser"; // update with your path
import { getUsers } from "../../src/services/users"; // update with your service path
import { vi } from "vitest";
import { UserContext } from "../../src/context/UserContext";

// Mocking the getPosts service
vi.mock("../../src/services/users", () => {
  const getUsersMock = vi.fn();
  return { getUsers: getUsersMock };
});

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe("SearchUser Component", () => {
  test("should fetch and display users filtered by search input", async () => {
    const mockUser = {
      id: 1,
      first_name: "Zaid",
      last_name: "Hassan",
      email: "zaid@live.com",
      password: "Hello123!",
      bio: "I am a software engineer.",
      friends: [],
      profile_pic: "",
    };
    const mockUsers = [
      { id: 1, first_name: "Adam", last_name: "Smith" },
      { id: 2, first_name: "Adam", last_name: "Johnson" },
      { id: 3, first_name: "Alice", last_name: "Brown" },
    ];

    getUsers.mockResolvedValue({
      users: mockUsers,
      token: "newToken",
    });

    render(
      <UserContext.Provider
        value={{ user: mockUser, token: "mockToken", initialized: true }}
      >
        <SearchUser />
      </UserContext.Provider>
    );

    await waitFor(() => {
      expect(getUsers).toHaveBeenCalled();
    });

    // Simulate typing "Adam" in the search input
    const input = screen.getByPlaceholderText(/Search/i);
    fireEvent.change(input, { target: { value: "Adam" } });

    expect(await screen.findByText("Adam Smith")).toBeInTheDocument();
    expect(await screen.findByText("Adam Johnson")).toBeInTheDocument();
  });
});
