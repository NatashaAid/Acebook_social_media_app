import { useEffect, useState } from "react";
import FriendCard from "./FriendCard";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { getFriendRequests } from "../services/friends";

const FriendsRequest = () => {
  const [friendRequestsList, setFriendRequestsList] = useState([]);
  const { user, initialized, token } = useUser();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    async function fetchFriendRequests() {
      //

      try {
        const data = await getFriendRequests(token, user.id);
        localStorage.setItem("token", data.token);
        console.log(data);

        setFriendRequestsList(data.friend_requests);
      } catch (error) {
        console.log(error.message);
        if (error.message.includes("Unauthorized — please log in again.")) {
          navigate("/");
        } else {
          setError("Failed to fetch Friend Requests Please try again.");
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
      navigate("/");
      return;
    }

    fetchFriendRequests();
  }, [initialized, token, user, navigate]);

  return (
    <ul
      style={{
        maxHeight: "500px",
        overflowY: "auto",
        paddingRight: "1rem",
        scrollbarWidth: "thin !important",
        scrollbarColor: "#8b45c1 #f1f1f1 !important",
      }}
    >
      {friendRequestsList.map((friend) => (
        <FriendCard key={friend.id} friend={friend.requestor} requests={true} />
      ))}
    </ul>
  );
};

export default FriendsRequest;
