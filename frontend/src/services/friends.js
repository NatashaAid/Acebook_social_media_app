const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function getAllFriends(token, user_id) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/users/${user_id}/friends`,
    requestOptions
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status === 404) {
    throw new Error("User not found");
  }

  if (response.status !== 200) {
    throw new Error(`Failed to fetch friends: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function getFriendRequests(token, user_id) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/users/${user_id}/friend-requests`,
    requestOptions
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status === 404) {
    throw new Error(`User with ID ${user_id} not found`);
  }

  if (response.status !== 200) {
    throw new Error(`Failed to fetch friend requests: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function sendFriendRequest(token, user_id, receiver_id) {
  const requestData = {
    receiver_id: receiver_id,
  };

  const requestOptions = {
    method: "POST",
    body: JSON.stringify(requestData),
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/users/${user_id}/friend-requests`,
    requestOptions
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status === 404) {
    throw new Error(`User with ID ${user_id} not found`);
  }

  if (response.status !== 201) {
    throw new Error(`Failed to send friend request: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function updateFriendRequest(token, user_id, request_id, action) {
  const requestData = { action }; // action is either "accept" or "decline"

  const requestOptions = {
    method: "PATCH",
    body: JSON.stringify(requestData),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(
    `${BACKEND_URL}/users/${user_id}/friend-requests/${request_id}`,
    requestOptions
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status === 404) {
    throw new Error(`Friend request with ID ${request_id} not found`);
  }

  if (response.status === 400) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Bad request");
  }

  if (response.status !== 200) {
    throw new Error(`Failed to update friend request: ${response.status}`);
  }

  const data = await response.json();
  return data;
}

export async function removeFriend(token, userId, friendId) {
  const url = `${BACKEND_URL}/users/${userId}/friends/${friendId}`;

  const requestOptions = {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await fetch(url, requestOptions);

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");
  }

  if (response.status === 404) {
    const errData = await response.json();
    throw new Error(errData.error || "Friend not found or already removed.");
  }

  if (!response.ok) {
    throw new Error(`Failed to remove friend: ${response.status}`);
  }

  return await response.json();
}

// services/friends.js

export async function getSentFriendRequests(token, userId) {
  console.log("here");

  try {
    const response = await fetch(
      `${BACKEND_URL}/users/${userId}/sent-friend-requests`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // assuming token is JWT
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(
        errorData.error || "Failed to fetch sent friend requests"
      );
    }

    const data = await response.json();
    console.log(data, "LINE 186");

    return data.sent_friend_requests;
  } catch (error) {
    console.error("getSentFriendRequests error:", error);
    throw error;
  }
}
