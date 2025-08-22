import { useEffect, useState } from "react";
import { getUsers } from "../services/users";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import profileIcon from "../assets/profileIcon.jpg";
import { getSentFriendRequests, sendFriendRequest } from "../services/friends";

const SearchFriend = ({ friendRequestsList }) => {
  const [usersList, setUsersList] = useState([]);
  const [searchedUsers, setSearchedUsers] = useState([]);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { user, initialized, token } = useUser();
  const [sentRequestsList, setSentRequestsList] = useState([]);
  const [error, setError] = useState(false);
  console.log(sentRequestsList, "shshshshSHSHSSH!!!");

  const userFound = (user, search) => {
    return (
      search.length > 0 && user.toLowerCase().startsWith(search.toLowerCase())
    );
  };

  const handleInputChange = (event) => {
    setSearchedUsers(() =>
      usersList.filter((user) => userFound(user.first_name, event.target.value))
    );
  };

  async function handleSendFriendRequest(friendId) {
    try {
      const loggedInUserId = user.id;
      const response = await sendFriendRequest(token, loggedInUserId, friendId);
      console.log("Friend request sent:", response);

      // Optimistically update sentRequestsList with the new friend request
      const newRequest = {
        id: response.friend_request.id, // assuming response has the new request's id
        receiver: {
          id: friendId,
        },
        status: response.friend_request.status || "pending",
        created_at:
          response.friend_request.created_at || new Date().toISOString(),
      };

      setSentRequestsList((prevList) => [...prevList, newRequest]);
    } catch (error) {
      console.error("Failed to send friend request:", error);
    }
  }

  function requestStatus(searchedFriendId) {
    if (!Array.isArray(friendRequestsList) || !Array.isArray(sentRequestsList))
      return null;

    // Prevent sending request to self
    if (searchedFriendId === user.id) return false;

    // Check if incoming friend request exists from searchedFriendId
    const incomingRequest = friendRequestsList.find(
      (request) => request?.requestor?.id === searchedFriendId
    );
    if (incomingRequest) {
      return incomingRequest.status; // e.g. 'pending', 'accepted'
    }

    // Check if user has already sent a friend request to searchedFriendId
    const outgoingRequest = sentRequestsList.find(
      (request) => request?.receiver?.id === searchedFriendId
    );
    if (outgoingRequest) {
      return outgoingRequest.status; // e.g. 'pending', 'accepted'
    }

    // No request found (either sent or received)
    return null;
  }

  useEffect(() => {
    setLoading(true);
    async function fetchAllUsers() {
      try {
        const data = await getUsers(token);

        setUsersList(data.users);
        localStorage.setItem("token", data.token);
      } catch (error) {
        if (error.message.includes("Unauthorized User")) {
          navigate("/");
        }
      } finally {
        setLoading(false);
      }
    }

    // Wait for context to initialize
    if (!initialized) {
      return;
    }

    // Check both user AND token
    if (!user || !token) {
      navigate("/login");
      return;
    }

    fetchAllUsers();
  }, [user, initialized, navigate, token]);

  useEffect(() => {
    setLoading(true);

    async function fetchSentRequests() {
      try {
        const data = await getSentFriendRequests(token, user.id);

        // Assuming token stays same, no need to reset in localStorage, but if it does:
        // localStorage.setItem("token", data.token);

        console.log("Sent Friend Requests:", data);

        setSentRequestsList(data);
      } catch (error) {
        console.log(error.message);
        if (error.message.includes("Unauthorized")) {
          navigate("/");
        } else {
          setError("Failed to fetch Sent Friend Requests. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    }

    if (!initialized) return;
    if (!user || !token) {
      navigate("/");
      return;
    }

    fetchSentRequests();
  }, [initialized, token, user, navigate]);

  //
  //

  return (
    <div className="container mt-6 mb-6">
      <div className="field">
        <label
          className="label has-text-left"
          htmlFor=""
          style={{
            color: "rgba(97, 92, 106, 0.78)",
            fontWeight: "600",
            marginLeft: "5px",
          }}
        >
          Search
        </label>
        <div className="control">
          <input
            className=""
            onChange={handleInputChange}
            type="text"
            placeholder="Search User:"
            style={{
              backgroundColor: "white",

              boxShadow: "0 0 0 0.125em rgba(139, 69, 193, 0.25)",
              color: "grey",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
            onBlur={(e) =>
              (e.target.style.borderColor = "rgba(102, 0, 255, 0.25)")
            }
          />
        </div>
      </div>

      <div
        className="box"
        style={{
          borderRadius: "1rem",
          background: "white",
          padding: "1.5rem",
          height: "300px",
          overflowY: "auto",
          marginTop: "1rem",
          scrollbarWidth: "thin",
          scrollbarColor: "#8b45c1 #f1f1f1",
        }}
      >
        {searchedUsers.length > 0 &&
          searchedUsers.map((searchedUser) => (
            <div
              key={searchedUser.id}
              className="is-flex is-align-items-center mb-3"
              style={{
                justifyContent: "space-between",
                borderBottom: "1px solid #e2e8f0",
                padding: "1rem",
                borderRadius: "0.75rem",
                background: "linear-gradient(135deg, #ffffff 0%, #fafbfc 100%)",
                transition: "all 0.3s ease",
              }}
            >
              <div className="is-flex is-align-items-center">
                <img
                  style={{
                    width: "4rem",
                    height: "4rem",
                    borderRadius: "50%",
                    border: "2px solid #8b45c1",
                    boxShadow: "0 4px 8px rgba(139, 69, 193, 0.2)",
                  }}
                  className="mr-4"
                  src={profileIcon}
                  alt=""
                />
                <p
                  className="mb-0"
                  style={{
                    textAlign: "left",
                    color: "#4a5568",
                    fontWeight: "500",
                    fontSize: "1.1rem",
                  }}
                >
                  {searchedUser.first_name} {searchedUser.last_name}
                </p>
              </div>
              {requestStatus(searchedUser.id) === null && (
                <button
                  className="button is-small custom-add-button"
                  style={{
                    color: "white",
                    borderRadius: "50%",
                    width: "40px",
                    height: "40px",
                    minWidth: "40px",
                    padding: "0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.3s ease",
                  }}
                  onClick={() => handleSendFriendRequest(searchedUser.id)}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <line x1="19" y1="8" x2="19" y2="14" />
                    <line x1="22" y1="11" x2="16" y2="11" />
                  </svg>
                </button>
              )}
            </div>
          ))}
      </div>
    </div>
  );
};

export default SearchFriend;
