import createFetchMock from "vitest-fetch-mock";
import { describe, expect, vi } from "vitest";
import { likePost, unlikePost } from "../../src/services/posts";
import { getPosts } from "../../src/services/posts";
import { deletePost } from "../../src/services/posts";
import { createComment, getComments} from "../../src/services/posts";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

// Mock fetch function
createFetchMock(vi).enableMocks();

describe("posts service", () => {
  describe("getPosts", () => {
    test("includes a token with its request", async () => {
      fetch.mockResponseOnce(JSON.stringify({ posts: [], token: "newToken" }), {
        status: 200,
      });

      await getPosts("testToken");

      // This is an array of the arguments that were last passed to fetch
      const fetchArguments = fetch.mock.lastCall;
      const url = fetchArguments[0];
      const options = fetchArguments[1];

      expect(url).toEqual(`${BACKEND_URL}/posts`);
      expect(options.method).toEqual("GET");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");
    });

    test("rejects with an error if the status is not 200", async () => {
      fetch.mockResponseOnce(
        JSON.stringify({ message: "Something went wrong" }),
        { status: 400 }
      );

      try {
        await getPosts("testToken");
      } catch (err) {
        expect(err.message).toEqual("Unable to fetch posts");
      }
    });
  });

  describe("likePost", () => {
    test("sends post request and returns the like count", async () => {
      fetch.mockResponseOnce(JSON.stringify({ like_count: 5 }), {status: 200,});
      const result = await likePost(1, "testToken");
      const fetchArguments = fetch.mock.lastCall;
      const url = fetchArguments[0];
      const options = fetchArguments[1];

      expect(url).toEqual(`${BACKEND_URL}/posts/1/like`);
      expect(options.method).toEqual("POST");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");

      expect(result).toBe(5);
    });
  });

  describe("unlikePost", () => {
    test("sends delete request and returns the like count", async () => {
      fetch.mockResponseOnce(JSON.stringify({ like_count: 2 }), {status: 200,});
      const result = await unlikePost(1, "testToken");
      const fetchArguments = fetch.mock.lastCall;
      const url = fetchArguments[0];
      const options = fetchArguments[1];

      expect(url).toEqual(`${BACKEND_URL}/posts/1/like`);
      expect(options.method).toEqual("DELETE");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");

      expect(result).toBe(2);
    });
  });
});


describe("deletePost", () => {
  test("sends delete request and returns a success message", async () => {
    fetch.mockResponseOnce(JSON.stringify({ message: "Post deleted successfully" }), { status: 200 });

    const result = await deletePost(1, "testToken");
    const fetchArguments = fetch.mock.lastCall;
    const url = fetchArguments[0];
    const options = fetchArguments[1];

    expect(url).toEqual(`${BACKEND_URL}/posts/1`);
    expect(options.method).toEqual("DELETE");
    expect(options.headers["Authorization"]).toEqual("Bearer testToken");

    expect(result).toEqual({ message: "Post deleted successfully" });
  });
});

describe("deletePost error", () => {
  test("rejects with an error if the status code is not 200", async () => {
    fetch.mockResponseOnce(
      JSON.stringify({ message: "Failed to delete post" }),
      { status: 400 }
    );

    try {
      await deletePost(1, "testToken");
    } catch (err) {
      expect(err.message).toEqual("Failed to delete post");
    }
  });
});



describe("Comments service", () => {
  beforeEach(() => {
    fetch.resetMocks();
  });

  describe("createComment", () => {
    test("sends POST request with JSON body and token", async () => {
      const mockResponse = { id: 1, text: "Nice post!" };
      fetch.mockResponseOnce(JSON.stringify(mockResponse), { status: 201 });

      const result = await createComment(5, "Nice post!", "testToken");

      const [url, options] = fetch.mock.lastCall;

      expect(url).toEqual(`${BACKEND_URL}/posts/5/comments`);
      expect(options.method).toEqual("POST");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");
      expect(options.headers["Content-Type"]).toEqual("application/json");
      expect(options.body).toEqual(JSON.stringify({ text: "Nice post!" }));

      expect(result).toEqual(mockResponse);
    });

    test("throws an error if status is not 201", async () => {
      fetch.mockResponseOnce(JSON.stringify({ message: "Failed" }), { status: 400 });

      try {
        await createComment(5, "Nice post!", "testToken");
      } catch (err) {
        expect(err.message).toEqual("Failed to create comment");
      }
    });
  });

  describe("getComments", () => {
    test("sends GET request with token and returns comments", async () => {
      const mockComments = { comments: [{ id: 1, text: "Great post!" }] };
      fetch.mockResponseOnce(JSON.stringify(mockComments), { status: 200 });

      const result = await getComments(5, "testToken");

      const [url, options] = fetch.mock.lastCall;

      expect(url).toEqual(`${BACKEND_URL}/posts/5/comments`);
      expect(options.method).toEqual("GET");
      expect(options.headers["Authorization"]).toEqual("Bearer testToken");

      expect(result).toEqual(mockComments);
    });

    test("throws an error if status is not 200", async () => {
      fetch.mockResponseOnce(JSON.stringify({ message: "Failed" }), { status: 400 });

      try {
        await getComments(5, "testToken");
      } catch (err) {
        expect(err.message).toEqual("Failed to fetch comments");
      }
    });

    test("throws an error if unauthorized", async () => {
      fetch.mockResponseOnce(JSON.stringify({ message: "Unauthorized" }), { status: 401 });

      try {
        await getComments(5, "testToken");
      } catch (err) {
        expect(err.message).toEqual("Unauthorized — please log in again.");
      }
    });
  });
});
