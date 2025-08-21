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
  const friends = [
    {
      firstName: "Alice",
      lastName: "Johnson",
      image: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      firstName: "Bob",
      lastName: "Smith",
      image: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
      firstName: "Clara",
      lastName: "Davis",
      image: "https://randomuser.me/api/portraits/women/3.jpg",
    },
    {
      firstName: "David",
      lastName: "Nguyen",
      image: "https://randomuser.me/api/portraits/men/4.jpg",
    },
    {
      firstName: "Ella",
      lastName: "Martinez",
      image: "https://randomuser.me/api/portraits/women/5.jpg",
    },
  ];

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

  console.log(friendRequestsList);

  return (
    <ul
      style={{
        maxHeight: "500px",
        overflowY: "auto",
        paddingRight: "1rem",
      }}
    >
      {friendRequestsList.map((friend) => (
        <FriendCard key={friend.id} friend={friend.requestor} requests={true} />
      ))}
    </ul>
  );
};

export default FriendsRequest;
