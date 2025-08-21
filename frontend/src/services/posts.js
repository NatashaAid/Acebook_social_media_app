// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function getPosts(token, user_id = null) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  let endpoint = `${BACKEND_URL}/posts`;

  if (user_id) {
    endpoint += `?user_id=${user_id}`;
  }
  const response = await fetch(endpoint, requestOptions);

  if (response.status == 401) {
    throw new Error("Unauthorized User");
  }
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

  // Add this to handle other non-200 status codes
  if (response.status !== 200) {
    throw new Error(`Failed to fetch post: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function createPost(token, text, image) {
  const formData = new FormData();
  formData.append("text", text);
  formData.append("image", image);

  const response = await fetch(`${BACKEND_URL}/posts`, {
    method: "POST",
    body: formData,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 201) {
    let data = await response.json();
    return data;
  }
  if (response.status === 401 || response.status === 403) {
    console.log(response);

    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status === 500) {
    throw new Error("Failed to create post — please try again.");
  }
}

export async function likePost(postId, token) {
  const response = await fetch(`${BACKEND_URL}/posts/${postId}/like`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  return data.like_count;
}

export async function unlikePost(postId, token) {
  const response = await fetch(`${BACKEND_URL}/posts/${postId}/like`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  const data = await response.json();
  return data.like_count;
}


export async function deletePost(postId, token) {

  const response = await fetch(`${BACKEND_URL}/posts/${postId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (response.status !== 200) {
    throw new Error("Failed to delete post");
  }
  return await response.json();
}


// COMMENTS
export const createComment = async (postId, text, token) => {
  const response = await fetch(`${BACKEND_URL}/posts/${postId}/comments`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text : text}), 
  });

  if (response.status !== 201) {
    throw new Error("Failed to create comment");
  }

  return await response.json();
};



export const getComments = async (postId, token)=>{
  const response = await fetch(`${BACKEND_URL}/posts/${postId}/comments`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status !== 200) {
    throw new Error("Failed to fetch comments");
  }

  const data= await response.json();

  return data
}

export const deleteComment = async (postId, commentId, token) => {
  const response = await fetch(`${BACKEND_URL}/posts/${postId}/comments/${commentId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status !== 200) {
    throw new Error("Failed to delete comment");
  }

  return await response.json();

};

