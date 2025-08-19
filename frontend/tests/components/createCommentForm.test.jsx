import { render, screen } from "@testing-library/react";
import CreateCommentForm from "../../src/components/CreateCommentForm";
import { BrowserRouter } from "react-router-dom";
import userEvent from "@testing-library/user-event";

import { vi } from "vitest";
import * as postService from "../../src/services/posts";

vi.mock("../../src/services/posts");

describe("Create Comment Form Component", () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Added to reset the call counter for all mocks to 0
  });    
  test("should render the comment form with input and submit button", () => {

    render(
        <BrowserRouter>
            <CreateCommentForm /> {}
        </BrowserRouter>
    );

    const textInput = screen.getByRole("textbox");
    expect(textInput).toBeInTheDocument();

    const submitButton = screen.getByRole("button");
    expect(submitButton).toBeInTheDocument();
    
    });

  test("shows error if comment input is empty", async () => {

    render(
        <BrowserRouter>
            <CreateCommentForm /> {}
        </BrowserRouter>
    );

    const user = userEvent.setup();

    // await user.type(screen.getByLabelText("Email:"), "jandoes@mail.com");
    // await user.click(screen.getByRole("submit-button"));

    await user.click(screen.getByRole("button"));

    expect(screen.getByText(/Please enter a comment/i)).toBeInTheDocument();
    });

  test("input field is cleared after user submission", async () => {

    postService.createComment.mockResolvedValue({ comment: {} });

    render(
        <BrowserRouter>
            <CreateCommentForm onCommentSubmitted={vi.fn()}/>
        </BrowserRouter>
    );

    const user = userEvent.setup();

    // await user.type(screen.getByLabelText("Email:"), "jandoes@mail.com");
    // await user.click(screen.getByRole("submit-button"));

    await user.type(screen.getByRole("textbox"), "My first comment");
    await user.click(screen.getByRole("button"));

    const isInputElement = screen.getByRole("textbox");
    expect(isInputElement.value).toBe("");

    });

  test("should call the createComment API on submit with valid data", async () => {

    const user = userEvent.setup();
    const mockPostId = "post123";
    const testCommentText = "This is a test comment!";

    localStorage.setItem("token", "fake_token");

    render(
        <BrowserRouter>
            <CreateCommentForm postId={mockPostId} />
        </BrowserRouter>
    );

    await user.type(screen.getByRole("textbox"), testCommentText);
    await user.click(screen.getByRole("button", { name: /submit/i }));

    expect(postService.createComment).toHaveBeenCalledTimes(1);

    expect(postService.createComment).toHaveBeenCalledWith(
        mockPostId,
        testCommentText,
        "fake_token"
    );
  });

  test("should display an error message if the API fails", async () => {

    const user = userEvent.setup();

    const errorMessage = "Failed to post comment. Please try again.";

    postService.createComment.mockRejectedValue(new Error("API Error"));

    render(
        <BrowserRouter>
            <CreateCommentForm postId="post123" />
        </BrowserRouter>
    );


    await user.type(screen.getByRole("textbox"), "A comment that will fail");
    await user.click(screen.getByRole("button", { name: /submit/i }));

    const errorElement = await screen.findByText(errorMessage);
    expect(errorElement).toBeInTheDocument();
    
    const inputElement = screen.getByRole("textbox");
    expect(inputElement.value).toBe("A comment that will fail");

  });

  test("should disable the submit button while the API call is in progress", async () => {

    const user = userEvent.setup();

    postService.createComment.mockReturnValue(new Promise(() => {}));

    render(
        <BrowserRouter>
            <CreateCommentForm postId="post123" />
        </BrowserRouter>
    );

    const submitButton = screen.getByRole("button", { name: /submit/i });

    await user.type(screen.getByRole("textbox"), "A comment to test loading");
    user.click(submitButton);

    const submittingButton = await screen.findByRole("button", { name: /submitting/i });

    expect(submitButton).toBeDisabled();


  });


});