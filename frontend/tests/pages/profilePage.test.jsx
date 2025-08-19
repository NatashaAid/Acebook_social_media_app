import { render, screen } from "@testing-library/react";
import { beforeEach, vi } from "vitest";
import profileIcon from "../../src/assets/profileIcon.jpg";
import { getPosts } from "../../src/services/posts";
import ProfilePage from "../../src/pages/Profile/ProfilePage";
import { useNavigate } from "react-router-dom";
import { UserProvider } from "../../src/context/UserContext";

// Mocking the getPosts service
vi.mock("../../src/services/posts", () => {
  const getPostsMock = vi.fn();
  return { getPosts: getPostsMock };
});

// Mocking React Router's useNavigate function
vi.mock("react-router-dom", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return { useNavigate: useNavigateMock };
});

describe("Profile Page", () => {
  beforeEach(() => {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
  });

  test("renders all posts by logged in user.", async () => {
    window.localStorage.setItem("token", "testToken");

    const mockUser = {
      first_name: "John",
      last_name: "Smith",
      email: "john@example.com",
    };
    window.localStorage.setItem("user", JSON.stringify(mockUser));

    const posts = [
      {
        id: 1,
        user: {
          id: 42,
          first_name: "John",
          last_name: "Smith",
        },
        text: "Excited to share my latest update, how is everyone doing today!",
        img_url: profileIcon,
        published_date: "2025-08-14T15:30:00+00:00",
        likes_count: 3,
        liked_by_user_ids: [7, 12, 19],
      },
    ];

    getPosts.mockResolvedValue({
      posts: posts,
      token: "newToken",
    });

    render(
      <UserProvider>
        <ProfilePage />
      </UserProvider>
    );

    expect(getPosts).toHaveBeenCalledWith("testToken", "me");

    const post = await screen.findByText(
      "Excited to share my latest update, how is everyone doing today!"
    );
    expect(post.textContent).toEqual(
      "Excited to share my latest update, how is everyone doing today!"
    );
  });

  test("should render No Posts if empty", async () => {
    window.localStorage.setItem("token", "testToken");

    const mockUser = {
      first_name: "John",
      last_name: "Smith",
      email: "john@example.com",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));

    const posts = [];

    getPosts.mockResolvedValue({
      posts: posts,
      token: "newToken",
    });

    render(
      <UserProvider>
        <ProfilePage />
      </UserProvider>
    );

    const post = await screen.findByText("No Posts");
    expect(post.textContent).toEqual("No Posts");
  });
  test("It navigates to login if no token is present", async () => {
    const mockUser = {
      first_name: "John",
      last_name: "Smith",
      email: "john@example.com",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));
    render(
      <UserProvider>
        <ProfilePage />
      </UserProvider>
    );
    const navigateMock = useNavigate();
    expect(navigateMock).toHaveBeenCalledWith("/login");
  });
});
