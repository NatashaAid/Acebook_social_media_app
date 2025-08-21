import { render, screen } from "@testing-library/react";
import { vi } from "vitest";

import { SinglePostPage } from "../../src/pages/SinglePost/SinglePost";
import { getSinglePost } from "../../src/services/posts";
import * as router from "react-router-dom"; // for mocking useNavigate and useParams

vi.mock("react-router-dom", () => {
  return {
    useNavigate: () => navigateMock,
    useParams: () => ({ postId: "1" }),
  };
});

const navigateMock = vi.fn();

// Mock getSinglePost service
vi.mock("../../src/services/posts", () => ({
  getSinglePost: vi.fn(),
  getComments: vi.fn().mockResolvedValue({ comments: [] }),
}));

// Clear localStorage before each test
beforeEach(() => {
  window.localStorage.clear();
  navigateMock.mockClear();
});

describe("SinglePostPage", () => {
  const mockPost = {
    id: 1,
    user: { first_name: "Alice", last_name: "Smith" },
    text: "Excited to share my latest update!",
    img_url: "testImage.jpg",
    published_date: "2025-08-14T15:30:00+00:00",
    likes_count: 3,
    liked_by_user_ids: [7, 12, 19],
  };

  test("displays the post from backend", async () => {
    window.localStorage.setItem("token", "testToken");
    getSinglePost.mockResolvedValue({ post: mockPost, token: "newToken" });

    render(<SinglePostPage />);

    // Check that post text is rendered
    const postText = await screen.findByText(
      /Excited to share my latest update!/i
    );
    expect(postText).toBeInTheDocument();

    // Check author name
    expect(screen.getByText(/Alice Smith/i)).toBeInTheDocument();

    // Check likes count
    expect(screen.getByText(/3 Likes/i)).toBeInTheDocument();
  });

  test("navigates to login if no token is present", () => {
    render(<SinglePostPage />);
    expect(navigateMock).toHaveBeenCalledWith("/login");
  });
  test("calls getSinglePost with postId and token", async () => {
    window.localStorage.setItem("token", "testToken");
    getSinglePost.mockResolvedValue({ post: mockPost, token: "newToken" });

    render(<SinglePostPage />);

    expect(getSinglePost).toHaveBeenCalledWith("1", "testToken");
  });
});
