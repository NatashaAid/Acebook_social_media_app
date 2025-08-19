import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import profileIcon from "../../src/assets/profileIcon.jpg";

import { FeedPage } from "../../src/pages/Feed/FeedPage";
import { getPosts } from "../../src/services/posts";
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

describe("Feed Page", () => {
  beforeEach(() => {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
  });

  test("It displays posts from the backend", async () => {
    window.localStorage.setItem("token", "testToken");

    const mockUser = {
      first_name: "john",
      last_name: "doe",
      email: "john@example.com",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));

    const posts = [
      {
        id: 1,
        user: {
          id: 42,
          first_name: "Alice",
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
        <FeedPage />
      </UserProvider>
    );

    const post = await screen.findByText(
      "Excited to share my latest update, how is everyone doing today!"
    );
    expect(post.textContent).toEqual(
      "Excited to share my latest update, how is everyone doing today!"
    );
  });

  test("It navigates to login if no token is present", async () => {
    render(
      <UserProvider>
        <FeedPage />
      </UserProvider>
    );
    const navigateMock = useNavigate();
    expect(navigateMock).toHaveBeenCalledWith("/login");
  });
});
