
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export async function uploadProfilePicture(userId, imageFile, token) {
  const formData = new FormData();
  formData.append('profile_pic', imageFile);

  const response = await fetch(`${BACKEND_URL}/users/${userId}/profile-pic`, {
    method: 'POST',
    body: formData,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized - please log in again.");
  }

  if (response.status === 400) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Bad request");
  }

  if (response.status === 404) {
    throw new Error("User not found");
  }

  if (response.status !== 200) {
    throw new Error(`Failed to upload profile picture: ${response.status}`);
  }

  const data = await response.json();
  return data;
}



export async function getUsers(token) {
  const requestOptions = {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  let endpoint = `${BACKEND_URL}/users/all`;

  const response = await fetch(endpoint, requestOptions);

  if (response.status == 401) {
    throw new Error("Unauthorized User");
  }
  if (response.status !== 200) {
    throw new Error("Unable to fetch posts");
  }

  const data = await response.json();
  console.log(data);

  return data;
}

