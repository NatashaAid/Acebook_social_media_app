// docs: https://vitejs.dev/guide/env-and-mode.html
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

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
