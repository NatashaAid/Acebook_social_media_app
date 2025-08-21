import { render, screen } from "@testing-library/react";
import FriendsPage from "../../src/pages/Friends/FriendsPage";
import { expect } from "vitest";
import { UserContext } from "../../src/context/UserContext";
import FriendsRequest from "../../src/components/FriendsRequestList";
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => vi.fn() };
});
describe("Friends Page", () => {
  test("should render the friends page with My Friends Header and Friend Requests Header", () => {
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

    render(
      <UserContext.Provider value={{ user: mockUser }}>
        <FriendsPage />
      </UserContext.Provider>
    );

    expect(screen.getByText("My Friends")).toBeInTheDocument();
    expect(screen.getByText("Friend Requests")).toBeInTheDocument();
  });

  test("should display friend requests passed as props", async () => {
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

    const mockFriendRequests = [
      {
        id: 1,
        requestor: {
          id: 2,
          first_name: "Alice",
          last_name: "Smith",
          email: "alice@example.com",
          profile_pic: "",
        },
        status: "pending",
        created_at: "2025-08-20T12:00:00Z",
      },
    ];

    render(
      <UserContext.Provider value={{ user: mockUser }}>
        <FriendsRequest friendRequestsList={mockFriendRequests} />
      </UserContext.Provider>
    );

    // Should render requestor's name
    expect(await screen.findByText("Alice Smith")).toBeInTheDocument();
  });
});
