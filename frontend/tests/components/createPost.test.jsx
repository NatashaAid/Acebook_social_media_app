import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { FeedPage } from "../../src/pages/Feed/FeedPage";
import { createPost } from "../../src/services/posts";
import userEvent from "@testing-library/user-event";
import { UserProvider } from "../../src/context/UserContext";

// Mocking the getPosts service
vi.mock("../../src/services/posts", () => {
  const createPostMock = vi.fn();
  return { createPost: createPostMock };
});

// Mocking React Router's useNavigate function
vi.mock("react-router-dom", () => {
  const navigateMock = vi.fn();
  const useNavigateMock = () => navigateMock; // Create a mock function for useNavigate
  return { useNavigate: useNavigateMock };
});

describe("Create post api request", () => {
  afterEach(() => {
    createPost.mockReset(); // Clears call history and behavior (e.g. resolved values)
  });
  test("should succesfully create a new post and render on the main feed page.", async () => {
    //

    const mockUser = {
      first_name: "john",
      last_name: "doe",
      email: "john@example.com",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));

    window.localStorage.setItem("token", "testToken");

    const mockPost = {
      id: 1,
      user: {
        id: 42,
        first_name: "John",
        last_name: "Doe",
      },
      text: "Hello everyone!",
      image_url: "", // or null
      published_date: "2025-08-17T12:34:56.789Z",
      likes_count: 3,
      liked_by_user_ids: [101, 102, 103],
    };

    createPost.mockResolvedValue({
      post: mockPost,
      token: "newToken",
    });

    render(
      <UserProvider>
        <FeedPage />
      </UserProvider>
    );

    // Find the post input field
    const postInput = screen.getByPlaceholderText(/whats on your mind/i);

    await userEvent.type(postInput, "Hello everyone!");
    const postButton = screen.getByRole("button", { name: /share/i });
    await userEvent.click(postButton);

    const text = await screen.findByText("Hello everyone!");
    expect(text).toBeInTheDocument();
  });

  test("should not allow creating a post with empty input", async () => {
    render(
      <UserProvider>
        <FeedPage />
      </UserProvider>
    );

    const postButton = screen.getByRole("button", { name: /share/i });
    await userEvent.click(postButton);

    expect(createPost).not.toHaveBeenCalled();
    expect(
      screen.getByText(
        /Ooops I think you forgot to type out whats on your mind!/i
      )
    ).toBeInTheDocument(); // if you show an error
  });

  test("should create a post with bog image and text field present", async () => {
    const mockUser = {
      first_name: "john",
      last_name: "doe",
      email: "john@example.com",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));

    window.localStorage.setItem("token", "testToken");

    const mockPost = {
      id: 1,
      user: {
        id: 42,
        first_name: "John",
        last_name: "Doe",
      },
      text: "Hello everyone!",
      image_url: "test-image.jpg",
      published_date: "2025-08-17T12:34:56.789Z",
      likes_count: 3,
      liked_by_user_ids: [101, 102, 103],
    };

    createPost.mockResolvedValue({
      post: mockPost,
      token: "newToken",
    });

    render(
      <UserProvider>
        <FeedPage />
      </UserProvider>
    );
    // Find the post input field
    const postInput = screen.getByPlaceholderText(/whats on your mind/i);

    await userEvent.type(postInput, "Hello everyone!");
    // 2. Simulate selecting an image
    const file = new File(["dummy content"], "test-image.jpg", {
      type: "image/jpeg",
    });

    // Get the hidden input
    const fileInput = screen.getByTestId("image-input");

    // Simulate selecting the file
    fireEvent.change(fileInput, {
      target: { files: [file] },
    });
    const postButton = screen.getByRole("button", { name: /share/i });

    await userEvent.click(postButton);

    const text = await screen.findByText("Hello everyone!");
    const image = await screen.getByRole("img", { name: /post content/i });
    expect(image).toBeInTheDocument();
    expect(text).toBeInTheDocument();
  });

  test("Should render that the post creation has failed if error", async () => {
    const mockUser = {
      first_name: "john",
      last_name: "doe",
      email: "john@example.com",
    };

    window.localStorage.setItem("user", JSON.stringify(mockUser));

    window.localStorage.setItem("token", "testToken");

    createPost.mockRejectedValue(
      new Error("Failed to create post — please try again.")
    );

    render(
      <UserProvider>
        <FeedPage />
      </UserProvider>
    );
    // Find the post input field
    const postInput = screen.getByPlaceholderText(/whats on your mind/i);

    await userEvent.type(postInput, "Hello everyone!");
    // 2. Simulate selecting an image
    const file = new File(["dummy content"], "test-image.jpg", {
      type: "image/jpeg",
    });

    // Get the hidden input
    const fileInput = screen.getByTestId("image-input");

    // Simulate selecting the file
    fireEvent.change(fileInput, {
      target: { files: [file] },
    });
    const postButton = screen.getByRole("button", { name: /share/i });

    await userEvent.click(postButton);

    const text = await screen.findByText(
      "Failed to create post — please try again."
    );
    expect(text).toBeInTheDocument();
  });
});
