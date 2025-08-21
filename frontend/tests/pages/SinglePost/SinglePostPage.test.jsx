import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import { SinglePostPage } from "../../../src/pages/SinglePost/SinglePost";
import * as postService from "../../../src/services/posts";

// Mock the entire posts service
vi.mock("../../../src/services/posts");

// Mock the useNavigate hook
vi.mock("react-router-dom", async (importOriginal) => {
  const actual = await importOriginal();
  const navigateMock = vi.fn(); // Create the mock function once
  return {
    ...actual,
    useNavigate: () => navigateMock, // Always return the SAME mock function
  };
});


describe("SinglePostPage Integration", () => {
  beforeEach(() => {
    // Reset mocks before each test
    vi.clearAllMocks();

    // Mock the initial post data that the page will fetch
    const mockPost = {
      id: "1",
      text: "This is the initial post.",
      user: { first_name: "John", last_name: "Doe" },
      published_date: new Date().toISOString(),
      comments: [
        { id: "c1", 
          text: "First existing comment", 
          user: { first_name: "Alice", last_name: "Smith" }, 
          published_date: new Date().toISOString(), 
          liked_by_user_ids: [], 
          likes_count: 0,
        }
      ],
    };
    postService.getSinglePost.mockResolvedValue({ post: mockPost });

    postService.getComments.mockResolvedValue({ comments: mockPost.comments });
  });

  test("should display a new comment after it is submitted", async () => {
    const user = userEvent.setup();
    const newCommentText = "This is my new test comment!";

    localStorage.setItem("token", "test_token");

    // Mock the response for creating a new comment
    const mockNewComment = {
      id: "c2",
      text: newCommentText,
      user: { first_name: "Test", last_name: "User" },
      published_date: new Date().toISOString(),
      liked_by_user_ids: [], 
      likes_count: 0,
    };
    postService.createComment.mockResolvedValue({ comment: mockNewComment });

    // Render the component within a MemoryRouter to provide routing context
    render(
      <MemoryRouter initialEntries={["/posts/1"]}>
        <Routes>
          <Route path="/posts/:postId" element={<SinglePostPage />} />
        </Routes>
      </MemoryRouter>
    );

    // Wait for the initial data to load and be displayed
    expect(await screen.findByText("First existing comment")).toBeInTheDocument();

    // Find the form, type a new comment, and submit
    const commentInput = screen.getByRole("textbox");
    const submitButton = screen.getByRole("button", { name: /submit/i });

    await user.type(commentInput, newCommentText);
    await user.click(submitButton);

    screen.debug();

    // Assert that the new comment is now on the screen
    expect(await screen.findByText(newCommentText)).toBeInTheDocument();

    // Assert the input is cleared
    expect(commentInput.value).toBe("");
  });
});