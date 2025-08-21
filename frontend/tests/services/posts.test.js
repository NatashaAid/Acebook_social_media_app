import createFetchMock from "vitest-fetch-mock";
import { describe, expect, vi } from "vitest";
import { likePost, unlikePost } from "../../src/services/posts";
import { getPosts } from "../../src/services/posts";
import { DeletePost } from "../../src/services/posts";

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


describe("DeletePost", () => {
  test("sends delete request and returns a success message", async () => {
    fetch.mockResponseOnce(JSON.stringify({ message: "Post deleted successfully" }), { status: 200 });

    const result = await DeletePost(1, "testToken");
    const fetchArguments = fetch.mock.lastCall;
    const url = fetchArguments[0];
    const options = fetchArguments[1];

    expect(url).toEqual(`${BACKEND_URL}/posts/1`);
    expect(options.method).toEqual("DELETE");
    expect(options.headers["Authorization"]).toEqual("Bearer testToken");

    expect(result).toEqual({ message: "Post deleted successfully" });
  });
});

describe("DeletePost error", () => {
  test("rejects with an error if the status code is not 200", async () => {
    fetch.mockResponseOnce(
      JSON.stringify({ message: "Failed to delete post" }),
      { status: 400 }
    );

    try {
      await DeletePost(1, "testToken");
    } catch (err) {
      expect(err.message).toEqual("Failed to delete post");
    }
  });
});