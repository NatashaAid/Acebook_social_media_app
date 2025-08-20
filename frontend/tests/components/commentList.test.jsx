import { render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";

// Mock fetch
vi.mock("../../src/services/posts", () => ({
   getComments: vi.fn(() => Promise.resolve({ comments: [] })),
}));

import CommentList from "../../src/components/CommentList";
import { getComments } from "../../src/services/posts";

describe("CommentList", () => {
  test("shows loading message while fetching comments", () => {
    render(<CommentList postId={1} currentUser={{ id: 42 }} />);
    const loading = screen.getByText(/loading comments/i);
    expect(loading).toBeInTheDocument();
  });

  test("shows no comments yet when API returns empty list", async () => {
    getComments.mockResolvedValueOnce({ comments: [] });

  render(<CommentList postId={1} currentUser={{ id: 42 }} />);

  const noComments = await screen.findByText(/no comments yet/i);
  expect(noComments).toBeInTheDocument();
});

  test("displays commentter name, text, and like/delete actions", async () => {
    const mockComments = [
      {
        id: 1,
        text: "Nice post!",
        created_at: "2025-08-20T12:34:56.789Z",
        likes_count: 2,
        liked_by_user_ids: [99],
        user: { id: 42, first_name: "John", last_name: "Doe" },
      },
    ];

    getComments.mockResolvedValueOnce({ comments: mockComments });

    render(<CommentList postId={1} currentUser={{ id: 42 }} />);

    // Commenter's name
    const name = await screen.findByText(/john doe/i);
    expect(name).toBeInTheDocument();

    // Comment text
    const commentText = screen.getByText(/nice post!/i);
    expect(commentText).toBeInTheDocument();

    // Like and delete buttons
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(2);
  });
});