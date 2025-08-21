import { render, screen } from "@testing-library/react";
import FriendsPage from "../../src/pages/Friends/FriendsPage";
import { expect, vi } from "vitest";
import { UserContext } from "../../src/context/UserContext";
import { getFriendRequests } from "../../src/services/friends";
import FriendsRequest from "../../src/components/FriendsRequestList";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

// Mocking the getPosts service
vi.mock("../../src/services/friends", () => {
  const getFriendRequestsMock = vi.fn();
  return { getFriendRequests: getFriendRequestsMock };
});

describe("Friends Page", () => {
  test("should render the friends page with My Friends Header and Friend Requets Header", () => {
    const mockUser = {
      id: 1,
      first_name: "Zaid",
      last_name: "Hassan",
      email: "zaid@live.com",
      password: "Hello123!",
      bio: "I am a software engineer that has expertise in multiple programming languages and paradigms, I enjoy the overall architecture off applications with a big focus on optimisation.",
      friends: [],
      profile_pic: "",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));

    render(
      <UserContext.Provider value={{ user: mockUser }}>
        <FriendsPage />
      </UserContext.Provider>
    );

    expect(screen.getByText("My Friends")).toBeInTheDocument();
    expect(screen.getByText("Friend Requests")).toBeInTheDocument();
  });

  test("should mock api call and return friend requests rendered", async () => {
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

    getFriendRequests.mockResolvedValue({
      friend_requests: mockFriendRequests,
      token: "newToken",
    });

    render(
      <UserContext.Provider
        value={{ user: mockUser, token: "mockToken", initialized: true }}
      >
        <FriendsRequest />
      </UserContext.Provider>
    );

    expect(await screen.findByText("Alice Smith")).toBeInTheDocument();
  });
});
