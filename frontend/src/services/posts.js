// docs: https://vitejs.dev/guide/env-and-mode.html
import profileIcon from "../../src/assets/profileIcon.jpg";
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function getPosts(token) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(`${BACKEND_URL}/posts`, requestOptions);

  if (response.status !== 200) {
    throw new Error("Unable to fetch posts");
  }

  const data = await response.json();
  return data;
}

export async function getSinglePost(postId, token) {
  //handles invalid err requests
  if (!/^\d+$/.test(postId)) {
    throw new Error(`Invalid post ID: ${postId}`);
  }
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/posts/${postId}`,
    requestOptions
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status === 404) {
    throw new Error(`Post with ID ${postId} not found`);
  }

  const data = await response.json();
  return data;
}
