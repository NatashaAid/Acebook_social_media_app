const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;


export async function getAllFriends(token, user_id){
    const requestOptions ={
        method: "GET",
        headers:{
            Authorization: `Bearer ${token}`,
        }
    }

    const response = await fetch(`${BACKEND_URL}/users/${user_id}/friends`, requestOptions)


    if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");}


    if (response.status ===404){
        throw new Error("User not found");
    }

    if (response.status !== 200) {
    throw new Error(`Failed to fetch friends: ${response.status}`);
    }

    const data = await response.json();
    return data;

}


export async function getFriendRequests(token, user_id){
    const requestOptions ={
        method: "GET",
        headers:{
            Authorization: `Bearer ${token}`,
        }
    }

    const response = await fetch(`${BACKEND_URL}/users/${user_id}/friend-requests`, requestOptions)


    if (response.status === 401 || response.status === 403) {
    throw new Error("Unauthorized — please log in again.");}

    if (response.status === 404) {
    throw new Error(`User with ID ${user_id} not found`);}

    if (response.status !== 200) {
    throw new Error(`Failed to fetch friend requests: ${response.status}`);
    }

    const data = await response.json();
    return data;
}

export async function sendFriendRequest(token, user_id, receiver_id){

    const requestData= {
        "receiver_id":receiver_id
    }

    const requestOptions ={
        method: "POST",
        body: JSON.stringify(requestData),
        headers:{
            Authorization: `Bearer ${token}`,
        }
    }

    const response = await fetch(`${BACKEND_URL}/users/${user_id}/friend-requests`, requestOptions)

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
